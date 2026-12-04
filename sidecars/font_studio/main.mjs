import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { buildCss, normalize, preset } from './config.mjs';
import { createInjector } from './cdp.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const VERSION = JSON.parse(readFileSync(join(HERE, '../../plugin.json'), 'utf8')).version;
const browserSource = name => readFileSync(join(HERE, name), 'utf8').replace(/^export\s+/gm, '');

export function createSettingsStore(file = join(homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-font-studio', 'settings.json')) {
  let current = normalize({});
  try { if (existsSync(file)) current = normalize(JSON.parse(readFileSync(file, 'utf8'))); } catch {}
  const write = next => {
    current = normalize(next);
    mkdirSync(dirname(file), { recursive: true });
    const temp = join(dirname(file), `.${randomUUID()}.tmp`);
    writeFileSync(temp, JSON.stringify(current, null, 2) + '\n', { mode: 0o600 });
    renameSync(temp, file);
    return current;
  };
  return { get: () => current, set: write, file };
}

export function runtimeSource(settings, origin = '') {
  const modules = ['config.mjs', 'ui.js', 'injected.js'].map(browserSource).join('\n');
  return `(()=>{if(window!==window.top||(${JSON.stringify(Boolean(origin))}&&location.origin!==${JSON.stringify(origin)}))return;if(globalThis.__agyFontStudioBootPending)return;globalThis.__agyFontStudioBootPending=true;const boot=()=>{if(!document.head||!document.body){setTimeout(boot,100);return;}try{${modules}\ninstallAgyFontStudio(${JSON.stringify(normalize(settings))});}catch(error){console.error('[agy-font-studio]',error);}finally{delete globalThis.__agyFontStudioBootPending;}};boot();})();`;
}

function pageHtml() {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>字体与排版</title><script src="/preload.js"></script></head><body style="margin:0"><div id="root">正在加载字体与排版…</div><script src="/config.js"></script><script src="/app.js"></script><script>
  (async()=>{const token=new URLSearchParams(location.search).get('token')||'';const headers=json=>({...(json?{'Content-Type':'application/json'}:{}),...(token?{'x-sidecar-token':token}:{})});const call=async(path,body)=>{const r=await fetch(path,{method:body===undefined?'GET':'POST',headers:headers(body!==undefined),body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok)throw new Error(await r.text());return r.json();};try{const initial=await call('/api/state');let currentSettings=initial.settings;const rootEl=document.getElementById('root');rootEl.textContent='';createFontStudioApp(rootEl,{native:false,getState:()=>currentSettings,save:async next=>{currentSettings=(await call('/api/settings',next)).settings;return currentSettings;},refresh:async()=>{await call('/api/refresh',{});}});}catch(error){document.getElementById('root').textContent='设置服务连接失败：'+error.message;}})();
  </script></body></html>`;
}
function findPreload(env = process.env) {
  for (const path of [env.ANTIGRAVITY_APP_DATA_DIR && join(env.ANTIGRAVITY_APP_DATA_DIR, 'lib', 'node_modules', 'sidecar_sdk', 'preload.js'), join(homedir(), '.gemini', 'antigravity', 'lib', 'node_modules', 'sidecar_sdk', 'preload.js')].filter(Boolean)) {
    try { return readFileSync(path, 'utf8'); } catch {}
  }
  return '';
}
function readJson(req, maxBytes = 131072) {
  return new Promise((resolveBody, reject) => {
    let size = 0; const chunks = [];
    req.on('data', chunk => { size += chunk.length; if (size > maxBytes) { reject(new Error('配置过大')); req.destroy(); } else chunks.push(chunk); });
    req.on('end', () => { try { resolveBody(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch { reject(new Error('JSON 格式无效')); } });
    req.on('error', reject);
  });
}
function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

export async function startSidecar({ store = createSettingsStore(), injector, env = process.env } = {}) {
  if (!injector) {
    injector = createInjector({
      getSettings: store.get,
      sourceForSettings: (settings, origin) => runtimeSource(settings, origin),
      onSettings: settings => { if (Number(settings.updatedAt) > Number(store.get().updatedAt)) store.set(settings); }
    });
  }
  const port = Number(env.ANTIGRAVITY_SIDECAR_WEB_PORT || 0);
  const token = env.ANTIGRAVITY_SIDECAR_UI_TOKEN || '';
  let server = null;
  if (Number.isInteger(port) && port > 0 && port < 65536) {
    const preload = findPreload(env);
    server = createServer(async (req, res) => {
      const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
      const authorized = !token || req.headers['x-sidecar-token'] === token || url.searchParams.get('token') === token;
      try {
        if (req.method === 'GET' && url.pathname === '/preload.js') return send(res, 200, preload, 'application/javascript; charset=utf-8');
        if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/ui.html')) return send(res, 200, pageHtml(), 'text/html; charset=utf-8');
        if (req.method === 'GET' && url.pathname === '/config.js') return send(res, 200, browserSource('config.mjs'), 'application/javascript; charset=utf-8');
        if (req.method === 'GET' && url.pathname === '/app.js') return send(res, 200, browserSource('ui.js'), 'application/javascript; charset=utf-8');
        if (!authorized) return send(res, 401, { error: 'unauthorized' });
        if (req.method === 'GET' && url.pathname === '/api/state') return send(res, 200, { ok: true, version: VERSION, settings: store.get(), ...injector.status() });
        if (req.method === 'GET' && url.pathname === '/api/css') return send(res, 200, buildCss(store.get()), 'text/css; charset=utf-8');
        if (req.method === 'POST' && url.pathname === '/api/settings') {
          const next = normalize({ ...(await readJson(req)), updatedAt: Date.now() });
          store.set(next); const pages = await injector.update(next);
          return send(res, 200, { ok: true, settings: next, pages });
        }
        if (req.method === 'POST' && url.pathname === '/api/reset') {
          const next = preset('reset'); store.set(next); await injector.update(next); return send(res, 200, { ok: true, settings: next });
        }
        if (req.method === 'POST' && url.pathname === '/api/open') return send(res, 200, { ok: true, pages: await injector.open() });
        if (req.method === 'POST' && url.pathname === '/api/refresh') { await injector.refresh(); return send(res, 200, { ok: true, ...injector.status() }); }
        return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      } catch (error) { return send(res, 400, { ok: false, error: error.message }); }
    });
    await new Promise((resolveListen, reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', resolveListen); });
  }
  const close = async () => {
    await injector.stop();
    if (server) await new Promise(done => server.close(done));
  };
  return { close, injector, store, port };
}

const isMain = (() => { try { return process.argv[1] && realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } })();
if (isMain) {
  const app = await startSidecar();
  console.log(`[agy-font-studio] v${VERSION} started${app.port ? `; UI http://127.0.0.1:${app.port}` : ''}`);
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => { await app.close(); process.exit(0); });
}
