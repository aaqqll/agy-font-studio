import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const EXT_DIR = join(ROOT, 'gemini-web-extension');
const OUT_FILE = join(ROOT, 'userscript', 'gemini-font-studio.user.js');

const manifest = JSON.parse(readFileSync(join(EXT_DIR, 'manifest.json'), 'utf8'));
const configSrc = readFileSync(join(EXT_DIR, 'src', 'config.js'), 'utf8');
const panelCss = readFileSync(join(EXT_DIR, 'src', 'panel.css'), 'utf8');
const panelJs = readFileSync(join(EXT_DIR, 'src', 'panel.js'), 'utf8');

const RAW_URL = 'https://raw.githubusercontent.com/aaqqll/agy-font-studio/main/userscript/gemini-font-studio.user.js';

const output = `// ==UserScript==
// @name         Gemini 字体与排版 · AGY Font Studio
// @namespace    https://github.com/aaqqll/agy-font-studio
// @version      ${manifest.version}
// @description  纯本地 Gemini Web 字体、Markdown 15 项浅深色配色（含 Claude / GitHub / Notion / Catppuccin / Tokyo Night / Nord / Gruvbox 预设与自定义备份）与宽屏排版美化，支持从 GitHub 云端自动更新
// @author       aaqqll
// @homepageURL  https://github.com/aaqqll/agy-font-studio
// @supportURL   https://github.com/aaqqll/agy-font-studio/issues
// @updateURL    ${RAW_URL}
// @downloadURL  ${RAW_URL}
// @match        https://gemini.google.com/*
// @match        https://business.gemini.google/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

/* Auto-generated from gemini-web-extension/src/{config.js,panel.css,panel.js} via scripts/build-userscript.mjs */
(function () {
  'use strict';

  if (window !== window.top) return;
  if (globalThis.__gfsUserscriptLoaded) return;
  globalThis.__gfsUserscriptLoaded = true;

  // --- Embedded config.js ---
${configSrc.trim()}

  const cfg = globalThis.GeminiFontStudio || window.GeminiFontStudio;
  if (!cfg) return;

  const STYLE_ID = 'gemini-font-studio-style';
  const PANEL_CSS = ${JSON.stringify(panelCss)};
  const STOP_TAGS = new Set([
    'BODY', 'HTML', 'MAIN',
    'MESSAGE-CONTENT', 'MODEL-RESPONSE', 'RESPONSE-CONTAINER',
    'PRESENTED-RESPONSE-CONTAINER', 'STRUCTURED-CONTENT-CONTAINER',
    'USER-QUERY', 'CHAT-WINDOW', 'INFINITE-SCROLLER'
  ]);
  const STOP_CLASSES = [
    'markdown', 'markdown-main-panel', 'conversation-container',
    'response-content', 'response-container-content', 'model-response-text'
  ];
  const SKIP_ANCESTOR_TAGS = new Set(['LI', 'UL', 'OL', 'TABLE', 'TBODY', 'THEAD', 'TR', 'TD', 'TH', 'SPAN', 'A', 'P']);
  const listeners = new Set();
  let currentCss = '';
  let markTimer = 0;
  let rootObserverStarted = false;
  let bodyObserverStarted = false;

  function isStopBoundary(el) {
    if (!el || el.nodeType !== 1) return true;
    if (STOP_TAGS.has(el.tagName)) return true;
    for (const cls of STOP_CLASSES) {
      if (el.classList && el.classList.contains(cls)) return true;
    }
    return false;
  }

  function markCodeBlocks() {
    const pres = document.querySelectorAll('pre:not([data-gfs-code-pre="1"])');
    for (const pre of pres) {
      if (pre.closest('#gfs-userscript-host')) continue;
      pre.setAttribute('data-gfs-code-pre', '1');
      let card = pre;
      const chain = [];
      let cur = pre.parentElement;
      let depth = 0;
      while (cur && depth < 8 && !isStopBoundary(cur)) {
        const insideCodeBlock = Boolean(cur.closest && cur.closest('code-block'));
        if (!insideCodeBlock && cur.querySelector('p,h1,h2,h3,h4,ul,ol,table,blockquote')) break;
        if (cur.querySelectorAll('pre').length !== 1) break;
        chain.push(cur);
        card = cur;
        if (cur.tagName === 'CODE-BLOCK') break;
        cur = cur.parentElement;
        depth++;
      }
      card.setAttribute('data-gfs-code-card', '1');
      for (const node of chain) {
        if (node !== card) node.setAttribute('data-gfs-code-inner', '1');
      }
      for (const box of [card, ...chain]) {
        for (const child of box.children) {
          if (child !== pre && !child.contains(pre)) {
            child.setAttribute('data-gfs-code-header', '1');
          }
        }
      }
      let wrap = card.parentElement;
      let wDepth = 0;
      while (wrap && wDepth < 8 && !isStopBoundary(wrap)) {
        if (!SKIP_ANCESTOR_TAGS.has(wrap.tagName)) {
          const singleCodeOnly = wrap.querySelectorAll('pre').length === 1 && !wrap.querySelector('p,h1,h2,h3,h4,ul,ol,table,blockquote');
          wrap.setAttribute(singleCodeOnly ? 'data-gfs-code-wrap' : 'data-gfs-code-ancestor', '1');
        }
        wrap = wrap.parentElement;
        wDepth++;
      }
    }
    const cards = document.querySelectorAll('[data-gfs-code-card="1"],[data-gfs-code-inner="1"]');
    for (const box of cards) {
      const pre = box.querySelector('pre[data-gfs-code-pre="1"]');
      if (!pre) continue;
      for (const child of box.children) {
        if (child !== pre && !child.contains(pre) && !child.hasAttribute('data-gfs-code-header')) {
          child.setAttribute('data-gfs-code-header', '1');
        }
      }
    }
  }

  function scheduleMark() {
    if (markTimer) return;
    markTimer = setTimeout(() => {
      markTimer = 0;
      markCodeBlocks();
    }, 80);
  }

  // Trusted-Types-safe HTML-to-DOM renderer (zero .innerHTML calls; works under gemini.google.com strict CSP)
  const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const decodeEntities = s => s.replace(/&(#x[0-9a-f]+|#\\d+|amp|lt|gt|quot|#39|nbsp);/gi, (m, code) => {
    const c = code.toLowerCase();
    if (c === 'amp') return '&';
    if (c === 'lt') return '<';
    if (c === 'gt') return '>';
    if (c === 'quot') return '"';
    if (c === '#39') return "'";
    if (c === 'nbsp') return '\\u00a0';
    if (c.startsWith('#x')) return String.fromCodePoint(parseInt(c.slice(2), 16));
    if (c.startsWith('#')) return String.fromCodePoint(parseInt(c.slice(1), 10));
    return m;
  });

  function setSafeHtml(container, html) {
    while (container.firstChild) container.removeChild(container.firstChild);
    const stack = [container];
    const tokenRe = /<!--[\\s\\S]*?-->|<\\/([a-zA-Z][a-zA-Z0-9-]*)\\s*>|<([a-zA-Z][a-zA-Z0-9-]*)((?:\\s+[^<>'"=]+(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'=<>\\x60]+))?)*)\\s*(\\/?)>|([^<]+)/g;
    const attrRe = /([^\\s=/>]+)(?:\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\\x60]+)))?/g;
    let match;
    while ((match = tokenRe.exec(html)) !== null) {
      if (match[1]) {
        const closeTag = match[1].toLowerCase();
        for (let i = stack.length - 1; i > 0; i--) {
          if (stack[i].tagName && stack[i].tagName.toLowerCase() === closeTag) {
            stack.length = i;
            break;
          }
        }
      } else if (match[2]) {
        const tag = match[2].toLowerCase();
        const el = document.createElement(tag);
        const attrs = match[3] || '';
        attrRe.lastIndex = 0;
        let am;
        while ((am = attrRe.exec(attrs)) !== null) {
          const name = am[1];
          const rawVal = am[2] ?? am[3] ?? am[4];
          const val = rawVal === undefined ? '' : decodeEntities(rawVal);
          el.setAttribute(name, val);
          if (name === 'value' && (tag === 'input' || tag === 'textarea' || tag === 'option')) el.value = val;
          if (name === 'checked' && tag === 'input') el.checked = true;
          if (name === 'selected' && tag === 'option') el.selected = true;
          if (name === 'open' && tag === 'details') el.open = true;
        }
        stack[stack.length - 1].appendChild(el);
        if (!match[4] && !VOID_TAGS.has(tag)) stack.push(el);
      } else if (match[5]) {
        const text = decodeEntities(match[5]);
        const parent = stack[stack.length - 1];
        if (parent.tagName && parent.tagName.toLowerCase() === 'textarea') {
          parent.value += text;
          parent.textContent += text;
        } else {
          parent.appendChild(document.createTextNode(text));
        }
      }
    }
    container.querySelectorAll('select').forEach(sel => {
      const opt = sel.querySelector('option[selected]');
      if (opt) sel.value = opt.value;
    });
  }

  function readStored() {
    try {
      if (typeof GM_getValue === 'function') {
        const gmVal = GM_getValue(cfg.STORAGE_KEY, null);
        if (gmVal) return typeof gmVal === 'string' ? JSON.parse(gmVal) : gmVal;
      }
    } catch {}
    try {
      const local = localStorage.getItem(cfg.STORAGE_KEY);
      if (local) return JSON.parse(local);
    } catch {}
    return null;
  }

  function writeStored(value) {
    try {
      if (typeof GM_setValue === 'function') GM_setValue(cfg.STORAGE_KEY, value);
    } catch {}
    try {
      localStorage.setItem(cfg.STORAGE_KEY, JSON.stringify(value));
    } catch {}
  }

  function ensureStyle() {
    let el = document.getElementById(STYLE_ID);
    const parent = document.head || document.documentElement;
    if (!parent) return;
    if (!el) {
      el = document.createElement('style');
      el.id = STYLE_ID;
      parent.appendChild(el);
    } else if (document.head && el.parentNode !== document.head) {
      document.head.appendChild(el);
    }
    if (el.textContent !== currentCss) el.textContent = currentCss;
  }

  function applySettings(raw) {
    currentCss = cfg.buildCss(raw || cfg.DEFAULTS);
    ensureStyle();
    markCodeBlocks();
  }

  applySettings(readStored() || cfg.DEFAULTS);

  let drawerOpen = false;
  let drawerMounted = false;
  let btnEl = null;
  let hostEl = null;

  function mountDrawerUi(shadow, appRoot, scrollBox) {
    const styleEl = document.createElement('style');
    styleEl.textContent = PANEL_CSS + \`
      .gfs-drawer-bar{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--surface-2);font-size:11.5px;color:var(--muted)}
      .gfs-drawer-close{border:1px solid var(--border);background:var(--surface);color:var(--fg);border-radius:6px;padding:3px 9px;cursor:pointer;font-size:12px}
    \`;
    shadow.appendChild(styleEl);

    globalThis.__GFS_HOST__ = {
      root: appRoot,
      toastRoot: shadow,
      setHtml: setSafeHtml,
      getStorage: cb => cb(readStored()),
      setStorage: val => {
        writeStored(val);
        applySettings(val);
        for (const fn of listeners) { try { fn(val); } catch {} }
      },
      onStorageChange: cb => { listeners.add(cb); },
      getScroll: () => scrollBox.scrollTop,
      setScroll: y => { scrollBox.scrollTop = y; }
    };

    // --- Embedded panel.js ---
${panelJs.trim()}
  }

  function toggleDrawer(forceOpen) {
    ensureControls();
    if (!hostEl) return;
    drawerOpen = typeof forceOpen === 'boolean' ? forceOpen : !drawerOpen;
    hostEl.style.display = drawerOpen ? 'block' : 'none';
    if (drawerOpen && !drawerMounted) {
      drawerMounted = true;
      const shadow = hostEl.shadowRoot;
      const scrollBox = shadow.getElementById('gfs-drawer-scroll');
      const appRoot = shadow.getElementById('gfs-drawer-app');
      mountDrawerUi(shadow, appRoot, scrollBox);
    }
  }

  function ensureControls() {
    const rootNode = document.documentElement;
    if (!rootNode) return;
    if (!btnEl) {
      btnEl = document.createElement('button');
      btnEl.type = 'button';
      btnEl.id = 'gfs-userscript-btn';
      btnEl.textContent = 'Aa 排版';
      btnEl.title = 'Gemini 字体与排版 · AGY Font Studio (v${manifest.version})';
      btnEl.style.cssText = 'position:fixed;right:18px;bottom:84px;z-index:2147483645;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:8px 14px;background:#1e1f22;color:#f2efe9;box-shadow:0 8px 24px rgba(0,0,0,.35);font:600 12px/1.2 system-ui,sans-serif;cursor:pointer;opacity:.88;transition:opacity .15s,transform .15s;';
      btnEl.addEventListener('mouseenter', () => { btnEl.style.opacity = '1'; btnEl.style.transform = 'translateY(-1px)'; });
      btnEl.addEventListener('mouseleave', () => { btnEl.style.opacity = '.88'; btnEl.style.transform = ''; });
      btnEl.addEventListener('click', () => toggleDrawer());
    }
    if (!btnEl.isConnected) rootNode.appendChild(btnEl);

    if (!hostEl) {
      hostEl = document.createElement('div');
      hostEl.id = 'gfs-userscript-host';
      hostEl.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:none;';
      const shadow = hostEl.attachShadow({ mode: 'open' });

      const backdrop = document.createElement('div');
      backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.38);display:flex;justify-content:flex-end;';
      backdrop.addEventListener('click', e => { if (e.target === backdrop) toggleDrawer(false); });

      const drawer = document.createElement('div');
      drawer.style.cssText = 'width:min(460px,95vw);height:100vh;background:var(--bg,#121417);color:var(--fg,#e7eaf0);box-shadow:-12px 0 40px rgba(0,0,0,.35);display:flex;flex-direction:column;';

      const bar = document.createElement('div');
      bar.className = 'gfs-drawer-bar';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = 'Gemini 字体与排版 · v${manifest.version}（GitHub 云端版）';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'gfs-drawer-close';
      closeBtn.textContent = '关闭 ×';
      closeBtn.addEventListener('click', () => toggleDrawer(false));
      bar.appendChild(titleSpan);
      bar.appendChild(closeBtn);

      const scrollBox = document.createElement('div');
      scrollBox.id = 'gfs-drawer-scroll';
      scrollBox.style.cssText = 'flex:1;overflow:auto;';
      const appRoot = document.createElement('div');
      appRoot.id = 'gfs-drawer-app';
      scrollBox.appendChild(appRoot);

      drawer.appendChild(bar);
      drawer.appendChild(scrollBox);
      backdrop.appendChild(drawer);
      shadow.appendChild(backdrop);
    }
    if (!hostEl.isConnected) rootNode.appendChild(hostEl);
  }

  function startWatchers() {
    ensureStyle();
    ensureControls();
    markCodeBlocks();
    if (typeof MutationObserver === 'function' && document.documentElement && !rootObserverStarted) {
      rootObserverStarted = true;
      const obs = new MutationObserver(() => {
        ensureStyle();
        ensureControls();
      });
      obs.observe(document.documentElement, { childList: true, subtree: false });
    }
    if (typeof MutationObserver === 'function' && document.body && !bodyObserverStarted) {
      bodyObserverStarted = true;
      const bodyObs = new MutationObserver(scheduleMark);
      bodyObs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (typeof GM_registerMenuCommand === 'function') {
    try { GM_registerMenuCommand('打开 Gemini 字体与排版面板', () => toggleDrawer(true)); } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startWatchers, { once: true });
    setTimeout(startWatchers, 500);
  } else {
    startWatchers();
  }
})();
`;

// Syntax-verify generated userscript
new Function(output);

const checkOnly = process.argv.includes('--check');
if (checkOnly) {
  const existing = readFileSync(OUT_FILE, 'utf8');
  if (existing !== output) {
    console.error('userscript/gemini-font-studio.user.js is out of date. Run: node scripts/build-userscript.mjs');
    process.exit(1);
  }
  console.log(`OK: userscript/gemini-font-studio.user.js matches source (v${manifest.version}, ${output.length} chars)`);
} else {
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(OUT_FILE, output, 'utf8');
  console.log(`Built ${OUT_FILE} (v${manifest.version}, ${output.length} chars)`);
}
