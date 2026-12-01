import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { randomUUID } from 'node:crypto';
const args = process.argv.slice(2), homeIndex = args.indexOf('--home');
const home = resolve(homeIndex >= 0 ? args[homeIndex + 1] : homedir());
const root = join(home, '.gemini'), target = join(root, 'config', 'plugins', 'agy-font-studio');
if (existsSync(target)) {
  const manifest = JSON.parse(readFileSync(join(target, 'plugin.json'), 'utf8'));
  if (manifest.name !== 'agy-font-studio') throw new Error('目标目录不属于 agy-font-studio');
  rmSync(target, { recursive: true, force: true });
}
const configPath = join(root, 'config', 'config.json');
if (existsSync(configPath)) {
  const config = JSON.parse(readFileSync(configPath, 'utf8'));
  if (config.plugins) delete config.plugins['agy-font-studio'];
  const temp = configPath + '.' + randomUUID() + '.tmp'; writeFileSync(temp, JSON.stringify(config, null, 2) + '\n'); renameSync(temp, configPath);
}
if (!args.includes('--keep-settings')) rmSync(join(root, 'antigravity', 'plugin_data', 'agy-font-studio'), { recursive: true, force: true });
console.log('已卸载 agy-font-studio。没有关闭 Antigravity。');
