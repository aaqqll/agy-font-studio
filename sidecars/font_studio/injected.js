const RUNTIME_REV = '0.2.3-1';

const settingsKey = value => {
  const copy = normalize(value);
  copy.updatedAt = 0;
  return JSON.stringify(copy);
};

export function installAgyFontStudio(initialSettings) {
  if (globalThis.__agyFontStudio?.version === '0.2.3' && globalThis.__agyFontStudio?.rev === RUNTIME_REV) {
    globalThis.__agyFontStudio.update(initialSettings);
    return true;
  }
  const wasOpen = Boolean(globalThis.__agyFontStudio?.getStatus?.()?.panelOpen);
  globalThis.__agyFontStudio?.dispose?.();
  let state = normalize(initialSettings);
  try {
    const local = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (local && Number(local.updatedAt) > state.updatedAt) state = normalize(local);
  } catch {}
  let disposed = false;
  let panelOpen = false;
  let refreshPanel = null;
  const style = document.createElement('style');
  style.id = 'agy-font-studio-runtime';
  (document.head || document.documentElement).appendChild(style);
  const apply = () => { style.textContent = buildCss(state); };
  const persist = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  };
  apply(); persist();

  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'agy-font-studio-button';
  button.textContent = 'Aa 字体';
  button.title = '字体与排版';
  button.setAttribute('aria-label', '打开字体与排版');
  button.style.cssText = 'position:fixed;right:16px;bottom:76px;z-index:2147483645;border:1px solid var(--border,rgba(128,128,128,.3));border-radius:999px;padding:8px 13px;background:var(--card,#242424);color:var(--foreground,#eee);box-shadow:0 8px 28px rgba(0,0,0,.22);font:600 12px/1.2 system-ui,sans-serif;cursor:pointer;opacity:.72;transition:opacity .15s,transform .15s;';
  button.onmouseenter = () => { button.style.opacity = '1'; button.style.transform = 'translateY(-1px)'; };
  button.onmouseleave = () => { button.style.opacity = '.72'; button.style.transform = ''; };
  document.documentElement.appendChild(button);

  const host = document.createElement('div');
  host.id = 'agy-font-studio-panel';
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:none;';
  const shadow = host.attachShadow({ mode: 'open' });
  document.documentElement.appendChild(host);
  const close = () => { panelOpen = false; host.style.display = 'none'; };
  button.onclick = () => {
    panelOpen = !panelOpen;
    host.style.display = panelOpen ? 'block' : 'none';
    if (panelOpen) {
      if (!refreshPanel) {
        refreshPanel = createFontStudioApp(shadow, {
          native: true,
          getState: () => state,
          save: next => {
            state = normalize({ ...next, updatedAt: Date.now() });
            apply(); persist();
            return state;
          },
          onClose: close
        });
      } else {
        refreshPanel(state);
      }
    }
  };

  const observer = new MutationObserver(() => {
    if (!style.isConnected) (document.head || document.documentElement).appendChild(style);
    if (!button.isConnected) document.documentElement.appendChild(button);
    if (!host.isConnected) document.documentElement.appendChild(host);
  });
  observer.observe(document.documentElement, { childList: true, subtree: false });

  const api = {
    version: '0.2.3',
    rev: RUNTIME_REV,
    getSettings: () => state,
    getStatus: () => ({ healthy: true, version: api.version, rev: api.rev, mounted: true, panelOpen }),
    update(next) {
      const incoming = normalize(next);
      if (incoming.updatedAt < state.updatedAt) return false;
      const changed = settingsKey(incoming) !== settingsKey(state);
      if (!changed && incoming.updatedAt === state.updatedAt) return false;
      state = incoming;
      if (changed) {
        apply(); persist();
        if (panelOpen) refreshPanel?.(state);
      } else {
        persist();
      }
      return changed;
    },
    open() { if (!panelOpen) button.click(); },
    dispose() {
      if (disposed) return;
      disposed = true; observer.disconnect(); style.remove(); button.remove(); host.remove();
      if (globalThis.__agyFontStudio === api) delete globalThis.__agyFontStudio;
    }
  };
  globalThis.__agyFontStudio = api;
  if (wasOpen) api.open();
  return true;
}
