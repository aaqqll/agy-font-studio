import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

export function devToolsPortFile(env = process.env, platform = process.platform) {
  if (env.ANTIGRAVITY_CDP_PORT_FILE || env.AGY_BROWSER_ACTIVE_PORT_FILE) return env.ANTIGRAVITY_CDP_PORT_FILE || env.AGY_BROWSER_ACTIVE_PORT_FILE;
  if (platform === 'darwin') return join(homedir(), 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort');
  if (platform === 'win32') return join(env.APPDATA || join(homedir(), 'AppData', 'Roaming'), 'Antigravity', 'DevToolsActivePort');
  return join(env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'Antigravity', 'DevToolsActivePort');
}

const HUB_TITLE_RE = /(?:(?:^| - |\(\d+\) )Antigravity(?:\s*(?:\([^)]+\)|\[[^\]]+\]))?|(?:\s|^)(?:\((?:SSH|WSL):\s*[^)]+\)|\[(?:SSH|WSL):\s*[^\]]+\]))$/;
const HUB_PATH_RE = /^\/(?:c\/[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}|powertools|customizations|automations)(?:\/|$)/;
export function isHubTarget(target, previousOrigin = '') {
  try {
    const url = new URL(target.url);
    return target.type === 'page' && Boolean(target.webSocketDebuggerUrl) && url.protocol === 'https:' &&
      ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname) &&
      (HUB_TITLE_RE.test(target.title || '') || HUB_PATH_RE.test(url.pathname) || previousOrigin === url.origin);
  } catch { return false; }
}

export function connectCdp(url) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url);
    const pending = new Map();
    let sequence = 0;
    const timeout = setTimeout(() => { socket.close(); reject(new Error('CDP 连接超时')); }, 4000);
    const close = () => {
      for (const request of pending.values()) { clearTimeout(request.timer); request.reject(new Error('CDP 已断开')); }
      pending.clear();
    };
    socket.addEventListener('error', () => { clearTimeout(timeout); reject(new Error('CDP 不可用')); });
    socket.addEventListener('close', close);
    socket.addEventListener('message', event => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      const request = pending.get(message.id);
      if (!request) return;
      clearTimeout(request.timer); pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message)); else request.resolve(message.result);
    });
    socket.addEventListener('open', () => {
      clearTimeout(timeout);
      resolve({
        socket,
        send(method, params = {}) {
          if (socket.readyState !== WebSocket.OPEN) return Promise.reject(new Error('CDP 已断开'));
          return new Promise((resolveSend, rejectSend) => {
            const id = ++sequence;
            const timer = setTimeout(() => { pending.delete(id); rejectSend(new Error(`${method} 超时`)); }, method === 'Runtime.evaluate' ? 15000 : 5000);
            pending.set(id, { resolve: resolveSend, reject: rejectSend, timer });
            socket.send(JSON.stringify({ id, method, params }));
          });
        }
      });
    });
  });
}

export function createInjector({ sourceForSettings, getSettings, onSettings, portFile = devToolsPortFile(), intervalMs = 3000 } = {}) {
  const clients = new Map();
  let stopped = false, polling = false, lastError = '', pageTargets = [];
  const sourceHash = source => createHash('sha256').update(source).digest('hex').slice(0, 16);
  const evaluate = async (client, expression) => {
    const result = await client.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result?.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result?.result?.value;
  };
  const attach = async target => {
    const client = await connectCdp(target.webSocketDebuggerUrl);
    client.origin = new URL(target.url).origin;
    client.endpoint = target.webSocketDebuggerUrl;
    client.sourceHash = '';
    clients.set(target.id, client);
    client.socket.addEventListener('close', () => { if (clients.get(target.id) === client) clients.delete(target.id); });
    await client.send('Runtime.enable');
    await client.send('Page.enable');
    const source = sourceForSettings(getSettings(), client.origin);
    const installed = await client.send('Page.addScriptToEvaluateOnNewDocument', { source });
    client.scriptId = installed?.identifier || '';
    client.sourceHash = sourceHash(source);
    await evaluate(client, source);
  };
  const drop = id => {
    const client = clients.get(id);
    if (client) client.socket.close();
    clients.delete(id);
  };
  const tick = async () => {
    if (stopped || polling) return;
    polling = true;
    try {
      const port = Number(readFileSync(portFile, 'utf8').split(/\r?\n/)[0]);
      if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('DevToolsActivePort 中的端口无效');
      const response = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(4000), redirect: 'error' });
      if (!response.ok) throw new Error(`CDP HTTP ${response.status}`);
      const targets = await response.json();
      if (!Array.isArray(targets)) throw new Error('CDP target 列表格式无效');
      const hubs = targets.filter(target => isHubTarget(target, clients.get(target.id)?.origin));
      pageTargets = targets.filter(target => {
        try { return target.type === 'page' && new URL(target.url).protocol === 'https:' && ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(target.url).hostname); } catch { return false; }
      }).map(target => ({ title: String(target.title || ''), url: String(target.url || '') }));
      for (const target of hubs) {
        let client = clients.get(target.id);
        try {
          if (client && (client.origin !== new URL(target.url).origin || client.endpoint !== target.webSocketDebuggerUrl)) { drop(target.id); client = null; }
          if (!client) await attach(target);
          else {
            const health = await evaluate(client, `({origin:location.origin,ready:document.readyState,installed:Boolean(globalThis.__agyFontStudio),healthy:globalThis.__agyFontStudio?.getStatus?.().healthy===true,settings:globalThis.__agyFontStudio?.getSettings?.()||null})`);
            if (health?.settings && Number(health.settings.updatedAt) > Number(getSettings().updatedAt || 0)) onSettings?.(health.settings);
            const storeSettings = getSettings();
            const currentSource = sourceForSettings(storeSettings, client.origin);
            if (health?.origin !== client.origin || (health?.ready !== 'loading' && (!health?.installed || !health?.healthy))) {
              await evaluate(client, currentSource); client.sourceHash = sourceHash(currentSource);
            } else if (client.sourceHash !== sourceHash(currentSource)) {
              await evaluate(client, currentSource); client.sourceHash = sourceHash(currentSource);
            } else if (JSON.stringify(health?.settings || null) !== JSON.stringify(storeSettings)) {
              await evaluate(client, `globalThis.__agyFontStudio?.update(${JSON.stringify(storeSettings)})`);
            }
          }
        } catch (error) { drop(target.id); lastError = error.message; }
      }
      const ids = new Set(hubs.map(target => target.id));
      for (const id of clients.keys()) if (!ids.has(id)) drop(id);
      if (hubs.length) lastError = '';
      else lastError = '未找到 Antigravity 主窗口';
    } catch (error) { lastError = error.message; }
    finally { polling = false; }
  };
  const timer = setInterval(tick, intervalMs);
  const ready = tick();
  const broadcast = async expression => {
    let count = 0;
    for (const client of clients.values()) { try { await evaluate(client, expression); count++; } catch {} }
    return count;
  };
  const stop = async () => {
    if (stopped) return;
    stopped = true; clearInterval(timer); await ready;
    for (const [id, client] of clients) {
      try {
        if (client.scriptId) await client.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: client.scriptId });
        await evaluate(client, 'globalThis.__agyFontStudio?.dispose()');
      } catch {}
      drop(id);
    }
  };
  return {
    tick, stop, ready,
    status: () => ({ connected: clients.size > 0, healthy: clients.size > 0 && !lastError, pages: clients.size, error: lastError, pageTargets }),
    open: () => broadcast('globalThis.__agyFontStudio?.open()'),
    update: settings => broadcast(`globalThis.__agyFontStudio?.update(${JSON.stringify(settings)})`),
    refresh: async () => { for (const id of clients.keys()) drop(id); await tick(); }
  };
}
