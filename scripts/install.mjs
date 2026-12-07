import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { randomUUID } from 'node:crypto';

const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 13)) throw new Error('需要 Node.js 22.13 或更高版本');
const args = process.argv.slice(2);
const homeIndex = args.indexOf('--home');
const home = resolve(homeIndex >= 0 ? args[homeIndex + 1] : homedir());
const source = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(source, 'plugin.json'), 'utf8'));
if (manifest.name !== 'agy-font-studio') throw new Error('plugin.json 名称不正确');
const root = join(home, '.gemini');
const target = join(root, 'config', 'plugins', 'agy-font-studio');
const data = join(root, 'antigravity', 'plugin_data', 'agy-font-studio');
mkdirSync(data, { recursive: true });
const stage = join(data, 'staging', randomUUID());
mkdirSync(dirname(stage), { recursive: true });
cpSync(source, stage, {
  recursive: true,
  filter: path => !/(^|[\\/])(?:\.git|\.github|release|node_modules|staging|gemini-web-extension|userscript|AGENTS\.md)(?:[\\/]|$)/.test(relative(source, path))
});
if (existsSync(target) && JSON.parse(readFileSync(join(target, 'plugin.json'), 'utf8')).name !== 'agy-font-studio') throw new Error('目标目录属于其他插件');
const backup = join(data, 'backups', randomUUID());
let inPlace = false;
if (existsSync(target)) {
  mkdirSync(dirname(backup), { recursive: true });
  try {
    renameSync(target, backup);
  } catch (error) {
    if (error?.code !== 'EPERM' && error?.code !== 'EBUSY') throw error;
    cpSync(target, backup, { recursive: true });
    cpSync(stage, target, { recursive: true, force: true });
    rmSync(stage, { recursive: true, force: true });
    inPlace = true;
  }
}
if (!inPlace) {
  mkdirSync(dirname(target), { recursive: true });
  renameSync(stage, target);
}
writeFileSync(join(target, '.agy-install.json'), JSON.stringify({ name: manifest.name, version: manifest.version, source, installedAt: new Date().toISOString() }, null, 2) + '\n');
const configPath = join(root, 'config', 'config.json');
let config = {};
if (existsSync(configPath)) config = JSON.parse(readFileSync(configPath, 'utf8'));
config.plugins ||= {};
config.plugins['agy-font-studio'] = { ...(config.plugins['agy-font-studio'] || {}), enabled: true };
const temp = configPath + '.' + randomUUID() + '.tmp';
writeFileSync(temp, JSON.stringify(config, null, 2) + '\n');
renameSync(temp, configPath);
console.log(JSON.stringify({ ok: true, name: manifest.name, version: manifest.version, target, configPath, settings: join(data, 'settings.json'), backup: existsSync(backup) ? backup : null }, null, 2));
