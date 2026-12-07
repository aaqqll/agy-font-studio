(function () {
  'use strict';

  // Pure local CSS injector for gemini.google.com.
  // Reads ONLY chrome.storage.local, manages ONE <style> element,
  // and tags code-block wrappers around <pre> with data-gfs-code-* attributes
  // so width, font size, and colors work reliably even if Gemini renames classes.
  // Never reads chat text, cookies, tokens, or automates any user action.
  const cfg = globalThis.GeminiFontStudio;
  if (!cfg) return;

  const STYLE_ID = 'gemini-font-studio-style';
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
  let currentCss = '';
  let markTimer = 0;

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
      // Unclamp any outer wrapper containers above `card` (e.g. Gemini's 720px code-block wrapper) up to the reply boundary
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

    if (el.textContent !== currentCss) {
      el.textContent = currentCss;
    }
  }

  function applySettings(raw) {
    currentCss = cfg.buildCss(raw || cfg.DEFAULTS);
    ensureStyle();
    markCodeBlocks();
  }

  chrome.storage.local.get([cfg.STORAGE_KEY], result => {
    if (chrome.runtime.lastError) return;
    applySettings(result ? result[cfg.STORAGE_KEY] : cfg.DEFAULTS);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes[cfg.STORAGE_KEY]) return;
    applySettings(changes[cfg.STORAGE_KEY].newValue);
  });

  function startObserver() {
    ensureStyle();
    markCodeBlocks();
    if (typeof MutationObserver === 'function' && document.body) {
      const obs = new MutationObserver(scheduleMark);
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }
})();
