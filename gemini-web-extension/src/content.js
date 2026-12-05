(function () {
  'use strict';

  // Pure local CSS injector for gemini.google.com.
  // Reads ONLY chrome.storage.local and manages ONE <style> element.
  // Never reads page text, cookies, tokens, or automates any user action.
  const cfg = globalThis.GeminiFontStudio;
  if (!cfg) return;

  const STYLE_ID = 'gemini-font-studio-style';
  let currentCss = '';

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
  }

  chrome.storage.local.get([cfg.STORAGE_KEY], result => {
    if (chrome.runtime.lastError) return;
    applySettings(result ? result[cfg.STORAGE_KEY] : cfg.DEFAULTS);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes[cfg.STORAGE_KEY]) return;
    applySettings(changes[cfg.STORAGE_KEY].newValue);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureStyle, { once: true });
  }
})();
