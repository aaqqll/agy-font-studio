// ==UserScript==
// @name         Gemini 字体与排版 · AGY Font Studio
// @namespace    https://github.com/aaqqll/agy-font-studio
// @version      1.2.6
// @description  纯本地 Gemini Web 字体、Markdown 15 项浅深色配色（含 Claude / GitHub / Notion / Catppuccin / Tokyo Night / Nord / Gruvbox 预设与自定义备份）与宽屏排版美化，支持从 GitHub 云端自动更新
// @author       aaqqll
// @homepageURL  https://github.com/aaqqll/agy-font-studio
// @supportURL   https://github.com/aaqqll/agy-font-studio/issues
// @updateURL    https://raw.githubusercontent.com/aaqqll/agy-font-studio/main/userscript/gemini-font-studio.user.js
// @downloadURL  https://raw.githubusercontent.com/aaqqll/agy-font-studio/main/userscript/gemini-font-studio.user.js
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
(function (root) {
  'use strict';

  const STORAGE_KEY = 'gemini-font-studio.v1';

  const STACK = {
    userSarasaSans: "'Sarasa Gothic SC','Sarasa UI SC','Source Han Sans SC','Noto Sans SC','Microsoft YaHei',sans-serif",
    userJetBrains: "'JetBrains Mono','Fira Code','Cascadia Code',ui-monospace,'SF Mono',Menlo,Consolas,monospace",
    userFiraNerd: "'FiraCode Nerd Font','JetBrains Mono','Cascadia Code',ui-monospace,'SF Mono',Menlo,Consolas,monospace",
    userSarasaMono: "'Sarasa Mono SC','Sarasa Term SC','Sarasa Fixed SC','Sarasa Gothic SC','Sarasa UI SC','Source Han Sans SC','Noto Sans SC',ui-monospace,monospace",
    anthropicSans: "'Anthropic Sans Web Text','Anthropic Sans Web','Noto Sans SC','Microsoft YaHei',system-ui,sans-serif",
    anthropicSerif: "'Anthropic Serif Web Text','Anthropic Serif Web','Noto Serif SC','Source Han Serif SC','Songti SC',serif",
    anthropicMono: "'Anthropic Mono Variable','Anthropic Mono','Sarasa Mono SC',ui-monospace,monospace",
    system: "system-ui,-apple-system,'Segoe UI','Microsoft YaHei','PingFang SC',sans-serif",
    sansCN: "'Noto Sans SC','Source Han Sans SC','Microsoft YaHei','PingFang SC',sans-serif",
    serifCN: "'Noto Serif SC','Source Han Serif SC','Songti SC',SimSun,serif",
    kai: "'LXGW WenKai','Kaiti SC',KaiTi,STKaiti,serif",
    mono: "ui-monospace,'Cascadia Code','JetBrains Mono',Consolas,monospace",
    monoCN: "'Sarasa Mono SC','Noto Sans Mono CJK SC','Microsoft YaHei',ui-monospace,monospace",
    sarasa: "'Sarasa Mono SC','Sarasa Term SC','Sarasa Fixed SC','Noto Sans SC',ui-monospace,monospace"
  };

  // Preloaded with the user's current agy-font-studio settings + font.json palette
  const DEFAULTS = {
    version: 1,
    enabled: true,
    longSessionOptimize: true,
    updatedAt: 0,
    textFamily: STACK.userSarasaSans,
    codeFamily: STACK.userJetBrains,
    terminalFamily: STACK.userJetBrains,
    textSize: 20,
    codeSize: 0,
    terminalSize: 0,
    uiScale: 1,
    lineHeight: 1.72,
    paragraphSpacing: 0,
    weights: { base: 400, strong: 600, heading: 700 },
    colors: {},
    md: {
      family: '',
      codeFamily: STACK.userFiraNerd,
      commentFamily: STACK.userSarasaMono,
      cjkFamily: STACK.userSarasaMono,
      sizes: {
        h1: 28,
        h2: 26,
        h3: 24,
        h4: 23,
        codeBlock: 18
      },
      lineHeight: 0,
      paragraphSpacing: 0,
      headingLineHeight: 0,
      codeLineHeight: 0,
      syncLightFromDark: true,
      colors: {
        heading: { light: '#7aab69', dark: '#7aab69' },
        strong: { light: '#d2a07f', dark: '#d2a07f' },
        link: { light: '#a7a9e2', dark: '#a7a9e2' },
        codeBanner: { light: '#83bdfb', dark: '#83bdfb' },
        quote: { light: '#b597aa', dark: '#b597aa' },
        rule: { light: '#c0bcb5', dark: '#c0bcb5' }
      },
      customColors: {}
    },
    gemini: {
      chatMaxWidth: 1200,
      responseMaxWidth: 0,
      fullWidth: false,
      inputMaxWidth: 0,
      codeBlockWidth: 0,
      codeBlockFullWidth: false,
      codeBlockWrap: false,
      codeBlockPlainColor: false,
      codeMaxHeight: 0,
      density: 'normal',
      hideDisclaimer: false,
      hideUpgrade: false,
      alignActionsRight: true,
      flatUserBubble: true,
      thinScrollbar: true,
      enhanceTables: true,
      enhanceBlockquote: true,
      colors: {},
      customCss: ''
    }
  };

  const FONT_CHOICES = [
    ['', '跟随 Gemini 原生'],
    [STACK.userSarasaSans, '更纱黑体 Sarasa Gothic SC（当前 AGY）'],
    [STACK.userJetBrains, 'JetBrains Mono（当前 AGY 代码）'],
    [STACK.userFiraNerd, 'FiraCode Nerd Font（当前 AGY MD 代码）'],
    [STACK.userSarasaMono, '更纱等宽 Sarasa Mono SC（注释/中文）'],
    [STACK.anthropicSans, 'Anthropic Sans'],
    [STACK.anthropicSerif, 'Anthropic Serif'],
    [STACK.anthropicMono, 'Anthropic Mono'],
    [STACK.system, '系统无衬线'],
    [STACK.sansCN, '思源黑体 / Noto Sans SC'],
    [STACK.serifCN, '思源宋体 / Noto Serif SC'],
    [STACK.kai, '霞鹜文楷'],
    [STACK.mono, '系统等宽'],
    [STACK.monoCN, '中文等宽'],
    [STACK.sarasa, 'Sarasa Mono SC（标准）']
  ];

  const MONO_VALUES = new Set([
    '',
    STACK.userJetBrains,
    STACK.userFiraNerd,
    STACK.userSarasaMono,
    STACK.anthropicMono,
    STACK.mono,
    STACK.monoCN,
    STACK.sarasa
  ]);

  const MD_SIZES = [
    ['base', '正文', 10, 32],
    ['h1', '一级标题 H1', 14, 44],
    ['h2', '二级标题 H2', 13, 40],
    ['h3', '三级标题 H3', 12, 36],
    ['h4', '四级标题 H4', 11, 32],
    ['small', '辅助文字', 9, 24],
    ['table', '表格文字', 9, 24],
    ['code', '行内代码', 8, 24],
    ['codeBlock', '代码块', 8, 28]
  ];

  const COLOR_FIELDS = [
    ['text', '正文'],
    ['secondary', '次级文字'],
    ['heading', '标题'],
    ['strong', '强调文字'],
    ['link', '链接'],
    ['marker', '列表标记'],
    ['inlineCode', '行内代码文字'],
    ['inlineCodeBg', '行内代码底色'],
    ['codeBanner', '代码块顶栏文字'],
    ['codeBlockBg', '代码块底色'],
    ['codeBlockText', '代码块文字'],
    ['comment', '代码注释'],
    ['tableBorder', '表格边线'],
    ['quote', '引用边线'],
    ['rule', '分隔线']
  ];

  const MD_COLOR_KEYS = COLOR_FIELDS.map(row => row[0]);
  const pair = (light, dark) => ({ light, dark });

  const MD_COLOR_PRESETS = [
    {
      id: 'claude',
      label: 'Claude 暖陶土',
      swatches: ['#d97757', '#eae6df'],
      colors: {
        text: pair('#1f1e1d', '#eae6df'),
        secondary: pair('#6b6860', '#a39e93'),
        heading: pair('#9a4326', '#e8a88a'),
        strong: pair('#141413', '#faf6ee'),
        link: pair('#b85332', '#d97757'),
        marker: pair('#c96442', '#d97757'),
        inlineCode: pair('#b54d2b', '#e89b7b'),
        inlineCodeBg: pair('#f0ece4', '#2b2926'),
        codeBanner: pair('#7a756b', '#c97a5c'),
        codeBlockBg: pair('#f4f1ea', '#1e1d1b'),
        codeBlockText: pair('#2b2a27', '#e5e0d8'),
        comment: pair('#6e695f', '#8c867a'),
        tableBorder: pair('#dfdad0', '#383530'),
        quote: pair('#c96442', '#c97a5c'),
        rule: pair('#e3ded4', '#35322d')
      }
    },
    {
      id: 'github',
      label: 'GitHub 文档',
      swatches: ['#4493f8', '#e6edf3'],
      colors: {
        text: pair('#1f2328', '#e6edf3'),
        secondary: pair('#656d76', '#8d96a0'),
        heading: pair('#1f2328', '#f0f6fc'),
        strong: pair('#1f2328', '#ffffff'),
        link: pair('#0969da', '#4493f8'),
        marker: pair('#656d76', '#8d96a0'),
        inlineCode: pair('#1f2328', '#e6edf3'),
        inlineCodeBg: pair('#eff1f3', '#262c36'),
        codeBanner: pair('#57606a', '#8b949e'),
        codeBlockBg: pair('#f6f8fa', '#161b22'),
        codeBlockText: pair('#1f2328', '#e6edf3'),
        comment: pair('#6e7781', '#8b949e'),
        tableBorder: pair('#d0d7de', '#30363d'),
        quote: pair('#d0d7de', '#3d444d'),
        rule: pair('#d8dee4', '#30363d')
      }
    },
    {
      id: 'notion',
      label: 'Notion 笔记',
      swatches: ['#529cca', '#ff7369'],
      colors: {
        text: pair('#37352f', '#e3e2e0'),
        secondary: pair('#787774', '#9b9a97'),
        heading: pair('#2f2d28', '#f4f3f1'),
        strong: pair('#191919', '#ffffff'),
        link: pair('#2383e2', '#529cca'),
        marker: pair('#787774', '#9b9a97'),
        inlineCode: pair('#eb5757', '#ff7369'),
        inlineCodeBg: pair('#f1f1ef', '#2f2f2f'),
        codeBanner: pair('#787774', '#9b9a97'),
        codeBlockBg: pair('#f7f6f3', '#202020'),
        codeBlockText: pair('#37352f', '#d8d7d5'),
        comment: pair('#9b9a97', '#7f7f7c'),
        tableBorder: pair('#e9e9e7', '#373737'),
        quote: pair('#37352f', '#7f7f7c'),
        rule: pair('#e9e9e7', '#373737')
      }
    },
    {
      id: 'catppuccin',
      label: 'Catppuccin',
      swatches: ['#cba6f7', '#89b4fa'],
      colors: {
        text: pair('#4c4f69', '#cdd6f4'),
        secondary: pair('#6c6f85', '#a6adc8'),
        heading: pair('#8839ef', '#cba6f7'),
        strong: pair('#d20f39', '#f38ba8'),
        link: pair('#1e66f5', '#89b4fa'),
        marker: pair('#fe640b', '#fab387'),
        inlineCode: pair('#df8e1d', '#f9e2af'),
        inlineCodeBg: pair('#e6e9ef', '#313244'),
        codeBanner: pair('#8839ef', '#cba6f7'),
        codeBlockBg: pair('#eff1f5', '#1e1e2e'),
        codeBlockText: pair('#4c4f69', '#cdd6f4'),
        comment: pair('#8c8fa1', '#7f849c'),
        tableBorder: pair('#ccd0da', '#45475a'),
        quote: pair('#8839ef', '#cba6f7'),
        rule: pair('#bcc0cc', '#45475a')
      }
    },
    {
      id: 'tokyoNight',
      label: 'Tokyo Night',
      swatches: ['#7aa2f7', '#bb9af7'],
      colors: {
        text: pair('#343b58', '#c0caf5'),
        secondary: pair('#6172b0', '#9aa5ce'),
        heading: pair('#2e7de9', '#7aa2f7'),
        strong: pair('#9854f1', '#bb9af7'),
        link: pair('#007197', '#7dcfff'),
        marker: pair('#b15c00', '#ff9e64'),
        inlineCode: pair('#587539', '#9ece6a'),
        inlineCodeBg: pair('#d5d6db', '#24283b'),
        codeBanner: pair('#2e7de9', '#7aa2f7'),
        codeBlockBg: pair('#e1e2e7', '#1a1b26'),
        codeBlockText: pair('#343b58', '#c0caf5'),
        comment: pair('#848cb5', '#565f89'),
        tableBorder: pair('#c4c8da', '#2f3549'),
        quote: pair('#2e7de9', '#7aa2f7'),
        rule: pair('#c4c8da', '#2f3549')
      }
    },
    {
      id: 'nord',
      label: 'Nord 极光',
      swatches: ['#88c0d0', '#81a1c1'],
      colors: {
        text: pair('#2e3440', '#d8dee9'),
        secondary: pair('#4c566a', '#a5b1c2'),
        heading: pair('#5e81ac', '#88c0d0'),
        strong: pair('#2e3440', '#eceff4'),
        link: pair('#5e81ac', '#81a1c1'),
        marker: pair('#88c0d0', '#8fbcbb'),
        inlineCode: pair('#bf616a', '#ebcb8b'),
        inlineCodeBg: pair('#e5e9f0', '#3b4252'),
        codeBanner: pair('#5e81ac', '#88c0d0'),
        codeBlockBg: pair('#eceff4', '#2e3440'),
        codeBlockText: pair('#2e3440', '#e5e9f0'),
        comment: pair('#7b88a1', '#616e88'),
        tableBorder: pair('#d8dee9', '#434c5e'),
        quote: pair('#5e81ac', '#88c0d0'),
        rule: pair('#d8dee9', '#434c5e')
      }
    },
    {
      id: 'gruvbox',
      label: 'Gruvbox 复古',
      swatches: ['#fe8019', '#fabd2f'],
      colors: {
        text: pair('#3c3836', '#ebdbb2'),
        secondary: pair('#665c54', '#bdae93'),
        heading: pair('#af3a03', '#fe8019'),
        strong: pair('#9d0006', '#fabd2f'),
        link: pair('#076678', '#83a598'),
        marker: pair('#79740e', '#b8bb26'),
        inlineCode: pair('#8f3f71', '#d3869b'),
        inlineCodeBg: pair('#ebdbb2', '#3c3836'),
        codeBanner: pair('#af3a03', '#fe8019'),
        codeBlockBg: pair('#f2e5bc', '#282828'),
        codeBlockText: pair('#3c3836', '#ebdbb2'),
        comment: pair('#7c6f64', '#928374'),
        tableBorder: pair('#d5c4a1', '#504945'),
        quote: pair('#b57614', '#d79921'),
        rule: pair('#d5c4a1', '#504945')
      }
    }
  ];

  const CODE_BLOCK_PRESETS = [
    {
      id: 'claudeLight',
      label: 'Claude 暖纸',
      swatches: ['#f4f1ea', '#c96442'],
      colors: { codeBlockBg: pair('#f4f1ea', '#f4f1ea'), codeBlockText: pair('#2b2a27', '#2b2a27'), codeBanner: pair('#7a756b', '#7a756b'), comment: pair('#6e695f', '#6e695f') }
    },
    {
      id: 'claudeDark',
      label: 'Claude 深炭',
      swatches: ['#1e1d1b', '#d97757'],
      colors: { codeBlockBg: pair('#1e1d1b', '#1e1d1b'), codeBlockText: pair('#e5e0d8', '#e5e0d8'), codeBanner: pair('#c97a5c', '#c97a5c'), comment: pair('#8c867a', '#8c867a') }
    },
    {
      id: 'githubLight',
      label: 'GitHub 浅色',
      swatches: ['#f6f8fa', '#0969da'],
      colors: { codeBlockBg: pair('#f6f8fa', '#f6f8fa'), codeBlockText: pair('#1f2328', '#1f2328'), codeBanner: pair('#57606a', '#57606a'), comment: pair('#6e7781', '#6e7781') }
    },
    {
      id: 'githubDark',
      label: 'GitHub 深色',
      swatches: ['#161b22', '#4493f8'],
      colors: { codeBlockBg: pair('#161b22', '#161b22'), codeBlockText: pair('#e6edf3', '#e6edf3'), codeBanner: pair('#8b949e', '#8b949e'), comment: pair('#8b949e', '#8b949e') }
    },
    {
      id: 'oneDark',
      label: 'One Dark',
      swatches: ['#282c34', '#61afef'],
      colors: { codeBlockBg: pair('#282c34', '#282c34'), codeBlockText: pair('#abb2bf', '#abb2bf'), codeBanner: pair('#61afef', '#61afef'), comment: pair('#5c6370', '#5c6370') }
    },
    {
      id: 'catppuccin',
      label: 'Catppuccin',
      swatches: ['#1e1e2e', '#cba6f7'],
      colors: { codeBlockBg: pair('#1e1e2e', '#1e1e2e'), codeBlockText: pair('#cdd6f4', '#cdd6f4'), codeBanner: pair('#cba6f7', '#cba6f7'), comment: pair('#7f849c', '#7f849c') }
    }
  ];

  function mdColorPreset(id) {
    const found = MD_COLOR_PRESETS.find(item => item.id === id);
    return found ? normalizeColors(found.colors, MD_COLOR_KEYS) : {};
  }

  function detectMdColorPreset(colors) {
    const current = normalizeColors(colors, MD_COLOR_KEYS);
    if (!Object.keys(current).length) return 'default';
    const currentJson = JSON.stringify(current);
    for (const item of MD_COLOR_PRESETS) {
      if (JSON.stringify(normalizeColors(item.colors, MD_COLOR_KEYS)) === currentJson) return item.id;
    }
    return 'custom';
  }

  const GEMINI_COLOR_FIELDS = [
    ['pageBg', '页面背景色'],
    ['surfaceBg', '输入框 / 卡片底色'],
    ['userBubbleBg', '用户提问气泡底色']
  ];

  const CJK_RANGE = 'U+2E80-2EFF,U+3000-303F,U+3040-30FF,U+3400-4DBF,U+4E00-9FFF,U+F900-FAFF,U+FE30-FE4F,U+FF00-FFEF,U+20000-2FFFF';

  const clone = value => JSON.parse(JSON.stringify(value));
  const isObj = value => value && typeof value === 'object' && !Array.isArray(value);
  const obj = value => (isObj(value) ? value : {});

  function cleanFamily(value) {
    return String(value || '')
      .replace(/[;{}<>\\\u0000-\u001f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 400);
  }

  function cleanCustomCss(value) {
    return String(value || '')
      .replace(/<\/style/gi, '/* blocked */')
      .replace(/@import\b[^;]*;?/gi, '/* @import blocked for zero-network policy */')
      .replace(/url\(\s*['"]?\s*https?:[^)]*\)/gi, '/* remote url blocked */')
      .slice(0, 12000);
  }

  function firstFamily(stack) {
    const match = /'([^']+)'|"([^"]+)"|^\s*([^,]+)/.exec(String(stack || ''));
    return String(match?.[1] || match?.[2] || match?.[3] || '').trim();
  }

  function number(value, min, max, fallback) {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  function integer(value, min, max, fallback) {
    return Math.round(number(value, min, max, fallback));
  }

  function hex(value) {
    const text = String(value || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(text)) return text.toLowerCase();
    if (/^#[0-9a-f]{3}$/i.test(text)) {
      return '#' + text.slice(1).split('').map(c => c + c).join('').toLowerCase();
    }
    return '';
  }

  function normalizeColors(raw, fields) {
    const result = {};
    const src = obj(raw);
    for (const key of fields) {
      const entry = obj(src[key]);
      const light = hex(entry.light);
      const dark = hex(entry.dark);
      if (light || dark) result[key] = { light, dark };
    }
    return result;
  }

  // Convert legacy font.json (v:1, text, sizeText, md-heading, code-block...) into v1 schema
  function upgradeLegacy(raw) {
    const src = obj(raw);
    const isLegacy = !('textFamily' in src) && ('text' in src || 'sizeText' in src || 'v' in src);
    if (!isLegacy) return src;

    const mdSrc = obj(src.md);
    const sizesSrc = obj(mdSrc.sizes);
    const colorsSrc = obj(mdSrc.colors);

    const sizeMap = {
      base: sizesSrc.base,
      h1: sizesSrc.h1,
      h2: sizesSrc.h2,
      h3: sizesSrc.h3,
      h4: sizesSrc.h4,
      small: sizesSrc.small,
      table: sizesSrc.table,
      code: sizesSrc.code,
      codeBlock: sizesSrc.codeBlock ?? sizesSrc['code-block']
    };

    const colorKeyMap = {
      text: ['text', 'md-text'],
      secondary: ['secondary', 'md-secondary'],
      heading: ['heading', 'md-heading'],
      strong: ['strong', 'md-strong'],
      link: ['link', 'md-link'],
      marker: ['marker', 'md-marker'],
      inlineCode: ['inlineCode', 'md-inline-code'],
      inlineCodeBg: ['inlineCodeBg', 'md-inline-code-bg'],
      codeBanner: ['codeBanner', 'md-code-block-banner'],
      codeBlockBg: ['codeBlockBg', 'md-code-block-bg'],
      codeBlockText: ['codeBlockText', 'md-code-block-text'],
      comment: ['comment', 'md-comment'],
      tableBorder: ['tableBorder', 'md-table-border'],
      quote: ['quote', 'md-quote'],
      rule: ['rule', 'md-rule']
    };

    const mappedColors = {};
    for (const [targetKey, aliases] of Object.entries(colorKeyMap)) {
      for (const alias of aliases) {
        if (isObj(colorsSrc[alias])) {
          mappedColors[targetKey] = colorsSrc[alias];
          break;
        }
      }
    }

    return {
      version: 1,
      enabled: src.enabled !== false,
      updatedAt: Date.now(),
      textFamily: typeof src.text === 'string' ? src.text : '',
      codeFamily: typeof src.code === 'string' ? src.code : '',
      terminalFamily: typeof src.terminal === 'string' ? src.terminal : '',
      textSize: src.sizeText ?? 0,
      codeSize: src.sizeCode ?? 0,
      terminalSize: src.sizeTerminal ?? 0,
      uiScale: src.uiScale ?? 1,
      lineHeight: src.lineHeight ?? 0,
      weights: {
        base: src.wBase ?? 400,
        strong: src.wStrong ?? 600,
        heading: src.wHead ?? 700
      },
      colors: obj(src.colors),
      md: {
        family: typeof mdSrc.family === 'string' ? mdSrc.family : '',
        codeFamily: typeof mdSrc.codeFamily === 'string' ? mdSrc.codeFamily : '',
        commentFamily: typeof mdSrc.commentFamily === 'string' ? mdSrc.commentFamily : '',
        cjkFamily: typeof mdSrc.cjkFamily === 'string' ? mdSrc.cjkFamily : '',
        sizes: sizeMap,
        lineHeight: mdSrc.lineHeight ?? 0,
        headingLineHeight: mdSrc.headingLineHeight ?? mdSrc.lhHead ?? 0,
        codeLineHeight: mdSrc.codeLineHeight ?? mdSrc.lhCode ?? 0,
        colors: mappedColors
      }
    };
  }

  function normalize(raw) {
    const src = upgradeLegacy(raw);
    const out = clone(DEFAULTS);
    out.enabled = src.enabled !== false;
    out.longSessionOptimize = src.longSessionOptimize !== false;
    out.updatedAt = integer(src.updatedAt, 0, Number.MAX_SAFE_INTEGER, 0);

    for (const key of ['textFamily', 'codeFamily', 'terminalFamily']) {
      if (typeof src[key] === 'string') out[key] = cleanFamily(src[key]);
    }
    if ('textSize' in src) out.textSize = integer(src.textSize, 0, 32, 0);
    if ('codeSize' in src) out.codeSize = integer(src.codeSize, 0, 24, 0);
    if ('terminalSize' in src) out.terminalSize = integer(src.terminalSize, 0, 28, 0);
    if ('uiScale' in src) out.uiScale = Math.round(number(src.uiScale, 0.85, 1.3, 1) * 100) / 100;
    if ('lineHeight' in src) out.lineHeight = Math.round(number(src.lineHeight, 0, 2.4, 0) * 100) / 100;
    if ('paragraphSpacing' in src) {
      const p = integer(src.paragraphSpacing, 0, 36, 0);
      out.paragraphSpacing = p > 0 ? Math.max(4, p) : 0;
    }

    if (isObj(src.weights)) {
      out.weights = {
        base: integer(src.weights.base, 100, 900, 400),
        strong: integer(src.weights.strong, 100, 900, 600),
        heading: integer(src.weights.heading, 100, 900, 700)
      };
    }

    if (isObj(src.colors)) {
      out.colors = normalizeColors(src.colors, ['text', 'secondary', 'link']);
    }

    if (isObj(src.md)) {
      const md = src.md;
      for (const key of ['family', 'codeFamily', 'commentFamily', 'cjkFamily']) {
        if (typeof md[key] === 'string') out.md[key] = cleanFamily(md[key]);
      }
      for (const key of ['lineHeight', 'headingLineHeight', 'codeLineHeight']) {
        if (key in md) out.md[key] = Math.round(number(md[key], 0, 2.4, 0) * 100) / 100;
      }
      if ('paragraphSpacing' in md) {
        const mp = integer(md.paragraphSpacing, 0, 36, 0);
        out.md.paragraphSpacing = mp > 0 ? Math.max(4, mp) : 0;
      }
      if (isObj(md.sizes)) {
        out.md.sizes = {};
        for (const [suffix, , min, max] of MD_SIZES) {
          const size = integer(md.sizes[suffix], 0, max, 0);
          if (size >= min) out.md.sizes[suffix] = size;
        }
      }
      if (isObj(md.colors)) {
        out.md.colors = normalizeColors(md.colors, MD_COLOR_KEYS);
      }
      if (isObj(md.customColors)) {
        out.md.customColors = normalizeColors(md.customColors, MD_COLOR_KEYS);
      }
      if ('syncLightFromDark' in md) {
        out.md.syncLightFromDark = Boolean(md.syncLightFromDark);
      }
    }

    if (isObj(src.gemini)) {
      const g = src.gemini;
      if ('chatMaxWidth' in g) out.gemini.chatMaxWidth = integer(g.chatMaxWidth, 0, 2400, 1200);
      if ('responseMaxWidth' in g) out.gemini.responseMaxWidth = integer(g.responseMaxWidth, 0, 2400, 0);
      if ('fullWidth' in g) out.gemini.fullWidth = Boolean(g.fullWidth);
      if ('inputMaxWidth' in g) out.gemini.inputMaxWidth = integer(g.inputMaxWidth, 0, 2400, 0);
      if ('codeBlockWidth' in g) out.gemini.codeBlockWidth = integer(g.codeBlockWidth, 0, 2400, 0);
      if ('codeBlockFullWidth' in g) out.gemini.codeBlockFullWidth = Boolean(g.codeBlockFullWidth);
      if ('codeBlockWrap' in g) out.gemini.codeBlockWrap = Boolean(g.codeBlockWrap);
      if ('codeBlockPlainColor' in g) out.gemini.codeBlockPlainColor = Boolean(g.codeBlockPlainColor);
      if ('codeMaxHeight' in g) out.gemini.codeMaxHeight = integer(g.codeMaxHeight, 0, 1400, 0);
      if (['compact', 'normal', 'relaxed'].includes(g.density)) out.gemini.density = g.density;
      for (const flag of [
        'hideDisclaimer',
        'hideUpgrade',
        'alignActionsRight',
        'flatUserBubble',
        'thinScrollbar',
        'enhanceTables',
        'enhanceBlockquote'
      ]) {
        if (flag in g) out.gemini[flag] = Boolean(g[flag]);
      }
      if (isObj(g.colors)) {
        out.gemini.colors = normalizeColors(g.colors, GEMINI_COLOR_FIELDS.map(row => row[0]));
      }
      if (typeof g.customCss === 'string') {
        out.gemini.customCss = cleanCustomCss(g.customCss);
      }
    }

    return out;
  }

  // Import JSON (supports Gemini Font Studio, AGY Font Studio settings.json, and legacy font.json)
  // Preserves current Gemini Web layout settings when importing an AGY-only JSON file.
  function importConfig(raw, currentState) {
    const parsed = obj(raw);
    const hasGemini = isObj(parsed.gemini);
    const upgraded = upgradeLegacy(parsed);
    if (!hasGemini && isObj(currentState?.gemini)) {
      upgraded.gemini = clone(currentState.gemini);
    }
    upgraded.updatedAt = Date.now();
    return normalize(upgraded);
  }

  function colorValue(entry, mode) {
    return entry?.[mode] || '';
  }

  // Strict Light vs Dark theme scoping (fast O(1) class/exact-attr checks on html/body)
  const LIGHT_BODY = 'html:not(.dark):not(.dark-theme):not(.theme-dark):not([data-theme="dark"]) body:not(.dark-theme):not(.theme-dark):not(.dark):not([data-theme="dark"])';
  const DARK_BODIES = [
    'html:is(.dark,.dark-theme,.theme-dark,[data-theme="dark"]) body',
    'html:root body:is(.dark-theme,.theme-dark,.dark,[data-theme="dark"])'
  ];

  function scope(selector, mode) {
    const suffix = selector ? ` ${selector}` : '';
    if (mode === 'light') return `${LIGHT_BODY}${suffix}`;
    if (mode === 'dark') return DARK_BODIES.map(prefix => `${prefix}${suffix}`).join(',');
    return `html:root body${suffix}`;
  }

  // Gemini Web O(1) exact tag & class selectors (zero :has(), zero [class*=], zero universal *)
  const MD_ROOT = ':is(.markdown,.markdown-main-panel,message-content,structured-content-container)';
  const MD_TEXT = `${MD_ROOT} :is(p,li,blockquote,dd,dt)`;
  const USER_TEXT = ':is(.query-text,.query-text-line)';
  const CODE_PRE = ':is([data-gfs-code-pre="1"],[data-gfs-code-pre="1"] code,code-block pre,code-block pre code,.code-block pre,.code-block pre code,.markdown pre,.markdown pre code,.markdown-main-panel pre,.markdown-main-panel pre code,message-content pre,message-content pre code,structured-content-container pre,structured-content-container pre code)';
  const CODE_PRE_TOKENS = ':is([data-gfs-code-pre="1"],[data-gfs-code-pre="1"] code,[data-gfs-code-pre="1"] code span,code-block pre,code-block pre code,code-block pre code span,.code-block pre,.code-block pre code,.code-block pre code span,.markdown pre,.markdown pre code,.markdown pre code span,.markdown-main-panel pre,.markdown-main-panel pre code,.markdown-main-panel pre code span)';
  const INLINE_CODE = ':is(.markdown,.markdown-main-panel,message-content,structured-content-container) :not(pre)>code';
  const CODE_ALL = `:is(${CODE_PRE},${INLINE_CODE})`;
  const CODE_CARD = ':is([data-gfs-code-card="1"],code-block,.code-block)';
  const CODE_INNER = ':is([data-gfs-code-inner="1"],[data-gfs-code-pre="1"]:not([data-gfs-code-card="1"]),[data-gfs-code-pre="1"] code,code-block > div:not([data-gfs-code-card="1"]),.code-block > div:not([data-gfs-code-card="1"]),.code-block-internal-container:not([data-gfs-code-card="1"]),.formatted-code-block-internal-container:not([data-gfs-code-card="1"]),.code-container:not([data-gfs-code-card="1"]),code-block pre:not([data-gfs-code-card="1"]),code-block pre code,.code-block pre:not([data-gfs-code-card="1"]),.code-block pre code,.markdown pre:not([data-gfs-code-card="1"]),.markdown pre code,.markdown-main-panel pre:not([data-gfs-code-card="1"]),.markdown-main-panel pre code)';
  const CODE_BANNER = ':is([data-gfs-code-header="1"],.code-block-decoration,code-block .header-formatted)';
  const CODE_COMMENT = ':is([data-gfs-code-pre="1"],pre) :is(.hljs-comment,.hljs-quote,.token.comment)';
  const INPUT_EDITOR = ':is(rich-textarea .ql-editor,rich-textarea p,textarea,input[type="text"])';
  const CHAT_INPUT = ':is(rich-textarea .ql-editor,rich-textarea p,rich-textarea .ql-editor.ql-blank::before)';

  function mdColorCss(colors, mode, syncLightFromDark, plainCodeColor) {
    const val = key => {
      const direct = colorValue(colors[key], mode);
      if (direct) return direct;
      return mode === 'light' && syncLightFromDark ? colorValue(colors[key], 'dark') : '';
    };
    const rule = (selector, prop, color) => (color ? `${scope(selector, mode)}{${prop}:${color}!important;}` : '');
    const codeBg = val('codeBlockBg');
    const codeBanner = val('codeBanner');
    const codeText = val('codeBlockText');

    return [
      rule(MD_ROOT, 'color', val('text')),
      rule(MD_TEXT, 'color', val('text')),
      rule(`${MD_ROOT} :is(small,.caption,.secondary-text,.subtitle)`, 'color', val('secondary')),
      rule(`${MD_ROOT} :is(h1,h2,h3,h4,h5,h6)`, 'color', val('heading')),
      rule(`${MD_ROOT} :is(strong,b)`, 'color', val('strong')),
      rule(`${MD_ROOT} a`, 'color', val('link')),
      rule(`${MD_ROOT} li::marker`, 'color', val('marker')),
      rule(INLINE_CODE, 'color', val('inlineCode')),
      rule(INLINE_CODE, 'background-color', val('inlineCodeBg')),
      codeBanner ? `${scope(`:is(${CODE_BANNER},${CODE_BANNER} span,${CODE_BANNER} button,${CODE_BANNER} svg)`, mode)}{color:${codeBanner}!important;}` : '',
      codeBg ? `${scope(CODE_CARD, mode)}{background:${codeBg}!important;background-color:${codeBg}!important;border-color:rgba(128,128,128,.22)!important;}` : '',
      codeBg ? `${scope(CODE_INNER, mode)}{background:transparent!important;background-color:transparent!important;}` : '',
      codeBg ? `${scope(CODE_BANNER, mode)}{background:rgba(128,128,128,.08)!important;background-color:rgba(128,128,128,.08)!important;border-bottom:1px solid rgba(128,128,128,.16)!important;}` : '',
      codeText ? `${scope(plainCodeColor ? CODE_PRE_TOKENS : CODE_PRE, mode)}{color:${codeText}!important;}` : '',
      rule(CODE_COMMENT, 'color', val('comment')),
      rule(`${MD_ROOT} :is(table,th,td)`, 'border-color', val('tableBorder')),
      rule(`${MD_ROOT} blockquote`, 'border-left-color', val('quote')),
      rule(`${MD_ROOT} hr`, 'background-color', val('rule')),
      rule(`${MD_ROOT} hr`, 'border-color', val('rule'))
    ].filter(Boolean).join('\n');
  }

  function geminiColorCss(colors, mode) {
    const val = key => colorValue(colors[key], mode);
    const out = [];
    const pageBg = val('pageBg');
    const surfaceBg = val('surfaceBg');
    const userBubbleBg = val('userBubbleBg');

    if (pageBg) {
      const surfaceTokens = `--gem-sys-color--surface:${pageBg}!important;--gem-sys-color--surface-container-lowest:${pageBg}!important;--bard-color-surface:${pageBg}!important;--mat-sys-surface:${pageBg}!important;--mat-app-background-color:${pageBg}!important;--mat-sidenav-content-background-color:${pageBg}!important;background-color:${pageBg}!important;`;
      if (mode === 'dark') {
        out.push(`html:is(.dark,.dark-theme,.theme-dark,[data-theme="dark"]),${scope('', mode)},html:root .dark-theme{${surfaceTokens}}`);
      } else {
        out.push(`html:not(.dark):not(.dark-theme):not(.theme-dark):not([data-theme="dark"]),${scope('', mode)},html:root .light-theme{${surfaceTokens}}`);
      }
      out.push(`${scope(':is(chat-app,bard-sidenav-container,.mat-drawer-container,mat-sidenav-content,.mat-drawer-content,main,chat-window,chat-window-content,.chat-container,infinite-scroller,.bottom-container)', mode)}{background-color:${pageBg}!important;}`);
    }
    if (surfaceBg) {
      const cardTokens = `--gem-sys-color--surface-container:${surfaceBg}!important;--gem-sys-color--surface-container-high:${surfaceBg}!important;--gem-sys-color--surface-container-low:${surfaceBg}!important;--bard-color-surface-container:${surfaceBg}!important;`;
      if (mode === 'dark') {
        out.push(`${scope('', mode)},html:root .dark-theme{${cardTokens}}`);
      } else {
        out.push(`${scope('', mode)},html:root .light-theme{${cardTokens}}`);
      }
      out.push(`${scope(':is(.input-area-container,input-area-v2 .input-area,.text-input-field,.input-box,bard-sidenav,mat-sidenav,.side-nav-container)', mode)}{background-color:${surfaceBg}!important;}`);
    }
    if (userBubbleBg) {
      out.push(`${scope(':is(.user-query-bubble-with-background,.user-query-bubble)', mode)}{background-color:${userBubbleBg}!important;}`);
    }
    return out.join('\n');
  }

  function buildCss(raw) {
    const state = normalize(raw);
    if (!state.enabled) return '';

    const rules = [];
    const md = state.md;
    const g = state.gemini;

    // 1. Global Typography (targets only text tags/containers so Google Symbols & mat-icon stay untouched with zero ancestor-walk cost)
    if (state.textFamily) {
      const fam = `${state.textFamily},system-ui,sans-serif`;
      rules.push(
        `html:root body{--gem-sys-typography--body-large-font:${fam};--gem-sys-typography--body-medium-font:${fam};--mat-sys-body-large-font:${fam};--mat-sys-body-medium-font:${fam};font-family:${fam};}`
      );
      rules.push(
        `html:root body :is(${MD_ROOT},${USER_TEXT},${INPUT_EDITOR},h1,h2,h3,h4,h5,h6,p,li,blockquote,td,th){font-family:${fam}!important;font-variation-settings:normal!important;}`
      );
    }

    if (state.codeFamily) {
      rules.push(`html:root body{--font-mono:${state.codeFamily};}`);
      rules.push(`html:root body ${CODE_ALL}{font-family:${state.codeFamily}!important;font-variation-settings:normal!important;}`);
    }

    if (state.uiScale !== 1) {
      rules.push(`html:root body{zoom:${state.uiScale}!important;}`);
    }

    // 2. Global Light/Dark text colors
    for (const mode of ['light', 'dark']) {
      const t = colorValue(state.colors.text, mode);
      const s = colorValue(state.colors.secondary, mode);
      const l = colorValue(state.colors.link, mode);
      if (t) {
        rules.push(`${scope('', mode)}{--gem-sys-color--on-surface:${t}!important;color:${t}!important;}`);
        rules.push(`${scope(USER_TEXT, mode)}{color:${t}!important;}`);
      }
      if (s) {
        rules.push(`${scope('', mode)}{--gem-sys-color--on-surface-variant:${s}!important;}`);
      }
      if (l) {
        rules.push(`${scope('a', mode)}{color:${l}!important;}`);
      }
    }

    // 3. Global size, weights, line height
    if (state.textSize) {
      rules.push(`html:root body :is(${MD_TEXT},${USER_TEXT}){font-size:${state.textSize}px!important;}`);
    }
    if (state.codeSize) {
      rules.push(`html:root body ${CODE_ALL}{font-size:${state.codeSize}px!important;}`);
    }
    if (state.lineHeight) {
      rules.push(`html:root body :is(${MD_TEXT},${USER_TEXT}){line-height:${state.lineHeight}!important;}`);
    }

    rules.push(`html:root body :is(${MD_ROOT},${MD_TEXT},${USER_TEXT}){font-weight:${state.weights.base}!important;}`);
    rules.push(`html:root body ${MD_ROOT} :is(strong,b){font-weight:${state.weights.strong}!important;}`);
    rules.push(`html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6){font-weight:${state.weights.heading}!important;}`);

    // 4. Markdown independent fonts, sizes, line heights
    if (md.family) {
      rules.push(`html:root body :is(${MD_ROOT},${MD_TEXT},${MD_ROOT} :is(h1,h2,h3,h4,h5,h6,td,th)){font-family:${md.family}!important;font-variation-settings:normal!important;}`);
    }

    const sizes = md.sizes;
    const applySize = (sel, px) => {
      if (px) rules.push(`html:root body ${sel}{font-size:${px}px!important;}`);
    };
    applySize(MD_TEXT, sizes.base);
    const chatBodySize = sizes.base || state.textSize;
    const chatBodyLh = md.lineHeight || state.lineHeight;
    if (chatBodySize) {
      rules.push(`html:root body :is(${USER_TEXT},${CHAT_INPUT}){font-size:${chatBodySize}px!important;line-height:${chatBodyLh || 1.55}!important;}`);
    } else if (chatBodyLh) {
      rules.push(`html:root body :is(${USER_TEXT},${CHAT_INPUT}){line-height:${chatBodyLh}!important;}`);
    }
    for (const h of ['h1', 'h2', 'h3', 'h4']) applySize(`${MD_ROOT} ${h}`, sizes[h]);
    applySize(`${MD_ROOT} :is(small,.caption,.footnote)`, sizes.small);
    applySize(`${MD_ROOT} :is(table,th,td)`, sizes.table);
    applySize(INLINE_CODE, sizes.code);
    applySize(CODE_PRE_TOKENS, sizes.codeBlock);

    if (md.lineHeight) rules.push(`html:root body ${MD_TEXT}{line-height:${md.lineHeight}!important;}`);
    if (md.headingLineHeight) rules.push(`html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6){line-height:${md.headingLineHeight}!important;}`);
    if (md.codeLineHeight) rules.push(`html:root body ${CODE_PRE_TOKENS}{line-height:${md.codeLineHeight}!important;}`);

    // Code font + CJK unicode-range override (same technique as agy-font-studio)
    const baseCodeFamily = md.codeFamily || state.codeFamily || 'ui-monospace,monospace';
    if (md.cjkFamily) {
      const cjkPrimary = firstFamily(md.cjkFamily) || 'Sarasa Mono SC';
      rules.push(`@font-face{font-family:'gfs-code-cjk';src:local('${cjkPrimary.replace(/'/g, '')}');unicode-range:${CJK_RANGE};font-display:swap;}`);
      rules.push(`html:root body ${CODE_ALL}{font-family:'gfs-code-cjk',${baseCodeFamily}!important;font-variation-settings:normal!important;}`);
    } else if (md.codeFamily) {
      rules.push(`html:root body ${CODE_ALL}{font-family:${md.codeFamily}!important;font-variation-settings:normal!important;}`);
    }

    if (md.commentFamily) {
      rules.push(`html:root body ${CODE_COMMENT}{font-family:${md.commentFamily}!important;font-variation-settings:normal!important;}`);
    }

    // 5. Markdown 15-item Light/Dark colors
    const lightMd = mdColorCss(md.colors, 'light', md.syncLightFromDark, g.codeBlockPlainColor);
    const darkMd = mdColorCss(md.colors, 'dark', false, g.codeBlockPlainColor);
    if (lightMd) rules.push(lightMd);
    if (darkMd) rules.push(darkMd);

    // 6. Gemini Web Layout & UI Ergonomics
    const toClamped = px => `min(${px}px, calc(100% - 32px))`;
    const fullExpr = 'calc(100% - 32px)';
    const chatPx = g.chatMaxWidth || 0;
    const respPx = g.responseMaxWidth || 0;
    const turnPx = Math.max(chatPx, respPx);

    const turnW = g.fullWidth ? fullExpr : (turnPx ? toClamped(turnPx) : '');
    const respW = g.fullWidth ? fullExpr : (respPx ? toClamped(respPx) : (chatPx ? toClamped(chatPx) : ''));
    const codeW = g.codeBlockFullWidth
      ? '100%'
      : (g.codeBlockWidth ? `min(${g.codeBlockWidth}px, 100%)` : (respW ? '100%' : ''));
    const inputW = g.inputMaxWidth
      ? toClamped(g.inputMaxWidth)
      : (g.fullWidth ? fullExpr : (chatPx ? toClamped(chatPx) : ''));

    const widthVars = [
      turnW ? `--gfs-turn-w:${turnW};` : '',
      respW ? `--gfs-resp-w:${respW};` : '',
      codeW ? `--gfs-code-w:${codeW};` : '',
      inputW ? `--gfs-input-w:${inputW};` : ''
    ].join('');
    if (widthVars) {
      rules.push(`html:root body{${widthVars}}`);
    }

    if (turnW || respW) {
      // Unclamp outer scrolling/feed containers (O(1) tag & class lookup)
      rules.push(
        'html:root body :is(chat-window,chat-window-content,infinite-scroller,.infinite-scroller,.chat-history){max-width:100%!important;}'
      );
    }

    if (turnW) {
      rules.push(
        'html:root body :is(.conversation-container,user-query,.user-query-container){max-width:var(--gfs-turn-w)!important;width:100%!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}'
      );
    }

    if (respW) {
      // Widen model response containers & direct wrapper divs (zero :has(), zero [class*=])
      rules.push(
        'html:root body :is(model-response,.model-response,response-container,.response-container,presented-response-container,.presented-response-container,.response-content,.response-container-content,structured-content-container,.structured-content-container,model-response-text,.model-response-text,message-content,.message-content,.markdown-main-panel,.markdown){max-width:var(--gfs-resp-w)!important;width:100%!important;min-width:0!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}'
      );
      rules.push(
        'html:root body :is(model-response,response-container,.response-container,presented-response-container,.response-container-content,structured-content-container) > div:not(.avatar):not(.avatar-container):not(.response-avatar){max-width:var(--gfs-resp-w)!important;width:100%!important;min-width:0!important;box-sizing:border-box!important;}'
      );
      // Unify width across ALL block elements inside Markdown (headings, paragraphs, lists, quotes, hr, code blocks, tables, iframes)
      rules.push(
        'html:root body :is(.markdown,.markdown-main-panel) > :is(h1,h2,h3,h4,h5,h6,p,ul,ol,dl,blockquote,hr,pre,figure,details,div,section,article,code-block,.code-block,iframe,math-block){max-width:100%!important;width:100%!important;box-sizing:border-box!important;}'
      );
      rules.push(
        `html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6,p,ul,ol,dl,blockquote,hr,pre,figure,details,code-block,.code-block,.code-block-internal-container,iframe,table,.table-block,.table-container,table-block){max-width:100%!important;box-sizing:border-box!important;}`
      );
      rules.push(
        `html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6,hr,code-block,.code-block,.code-block-internal-container,iframe){width:100%!important;}`
      );
      rules.push(
        'html:root body :is(model-response,response-container,.response-container,structured-content-container,message-content) :is([data-gfs-code-card="1"],code-block,.code-block,.code-block-internal-container,.formatted-code-block-internal-container,iframe){max-width:var(--gfs-code-w,var(--gfs-resp-w))!important;width:100%!important;min-width:0!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}'
      );
    }

    if (codeW) {
      rules.push(
        'html:root:root:root body [data-gfs-code-wrap="1"]{max-width:100%!important;max-inline-size:100%!important;width:100%!important;inline-size:100%!important;min-width:0!important;flex-basis:auto!important;box-sizing:border-box!important;}'
      );
      rules.push(
        'html:root:root:root body [data-gfs-code-ancestor="1"]{max-width:100%!important;max-inline-size:100%!important;min-width:0!important;box-sizing:border-box!important;}'
      );
      rules.push(
        'html:root:root:root body :is([data-gfs-code-card="1"],code-block,.code-block){max-width:min(100%,var(--gfs-code-w))!important;max-inline-size:min(100%,var(--gfs-code-w))!important;width:min(100%,var(--gfs-code-w))!important;inline-size:min(100%,var(--gfs-code-w))!important;min-width:0!important;flex-basis:auto!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}'
      );
      rules.push(
        'html:root:root:root body :is([data-gfs-code-inner="1"],[data-gfs-code-pre="1"],[data-gfs-code-header="1"],code-block > div,.code-block > div,.code-block-internal-container,.formatted-code-block-internal-container,.code-container,code-block pre,.code-block pre){max-width:100%!important;max-inline-size:100%!important;width:100%!important;inline-size:100%!important;min-width:0!important;box-sizing:border-box!important;}'
      );
      rules.push(
        'html:root:root:root body :is([data-gfs-code-pre="1"] > code,code-block pre > code,.code-block pre > code){max-width:none!important;max-inline-size:none!important;box-sizing:border-box!important;}'
      );
    }

    if (g.codeBlockWrap) {
      rules.push(
        `html:root body ${CODE_PRE}{white-space:pre-wrap!important;word-break:break-word!important;overflow-wrap:anywhere!important;}`
      );
    }

    if (inputW) {
      // Widen bottom input bar + capsule wrappers (O(1) exact tags/classes + direct child > div)
      rules.push(
        'html:root body :is(input-container,.input-area-container,input-area-v2,.input-area,.bottom-container .input-area-container,.text-input-field,.input-box,fieldset.input-area-fieldset){max-width:var(--gfs-input-w)!important;width:100%!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}'
      );
      rules.push(
        'html:root body :is(input-container,.input-area-container,input-area-v2,.bottom-container) > div{max-width:var(--gfs-input-w)!important;box-sizing:border-box!important;}'
      );
    }

    if (g.codeMaxHeight) {
      rules.push(
        `html:root body :is([data-gfs-code-pre="1"],code-block pre,.code-block pre,.markdown pre,.markdown-main-panel pre){max-height:${g.codeMaxHeight}px!important;overflow-y:auto!important;}`
      );
    }

    if (g.density === 'compact') {
      rules.push(`html:root body ${MD_ROOT} :is(p,ul,ol,blockquote,pre){margin-top:0.45em!important;margin-bottom:0.45em!important;}`);
      rules.push(`html:root body :is(user-query,model-response){margin-bottom:10px!important;}`);
    } else if (g.density === 'relaxed') {
      rules.push(`html:root body ${MD_ROOT} :is(p,ul,ol,blockquote,pre){margin-top:0.95em!important;margin-bottom:0.95em!important;}`);
      rules.push(`html:root body :is(user-query,model-response){margin-bottom:24px!important;}`);
    }

    if (g.flatUserBubble) {
      rules.push(
        'html:root body :is(.user-query-bubble-with-background,.user-query-bubble){border-radius:14px!important;padding:12px 16px!important;box-shadow:none!important;border:1px solid rgba(128,128,128,.16)!important;}'
      );
    }

    if (g.enhanceBlockquote) {
      rules.push(
        `html:root body ${MD_ROOT} blockquote{border-left-width:3px!important;border-left-style:solid!important;padding:8px 14px!important;border-radius:0 8px 8px 0!important;background:rgba(128,128,128,.07)!important;margin:10px 0!important;}`
      );
    }

    const paraGap = md.paragraphSpacing || state.paragraphSpacing;
    if (paraGap) {
      const liGap = Math.max(2, Math.round(paraGap * 0.45));
      rules.push(`html:root:root body ${MD_ROOT} :is(p,ul,ol,blockquote){margin-top:0!important;margin-bottom:${paraGap}px!important;}`);
      rules.push(`html:root:root body ${MD_ROOT} :is(p,ul,ol,blockquote):last-child{margin-bottom:0!important;}`);
      rules.push(`html:root:root body ${MD_ROOT} li + li{margin-top:${liGap}px!important;}`);
    }

    if (g.enhanceTables) {
      rules.push(
        `html:root body ${MD_ROOT} table{border-collapse:collapse!important;border-radius:8px!important;overflow:hidden!important;margin:12px 0!important;}`
      );
      rules.push(
        `html:root body ${MD_ROOT} :is(th,td){padding:8px 12px!important;border-bottom:1px solid rgba(128,128,128,.22)!important;}`
      );
      rules.push(
        `html:root body ${MD_ROOT} tbody tr:nth-child(even){background:rgba(128,128,128,.05)!important;}`
      );
    }

    if (g.thinScrollbar) {
      rules.push(
        'html,body,infinite-scroller,.infinite-scroller,.chat-history,bard-sidenav,mat-sidenav,pre,code-block,.code-container{scrollbar-width:thin;scrollbar-color:rgba(128,128,128,.35) transparent;}'
      );
    }

    if (g.hideDisclaimer) {
      rules.push('html:root body :is(hallucination-disclaimer,.disclaimer-container,.hallucination-disclaimer){display:none!important;}');
    }

    if (g.hideUpgrade) {
      rules.push('html:root body :is(upsell-button,[data-test-id="bard-g1-dynamic-upsell-button"]){display:none!important;}');
    }

    if (g.alignActionsRight) {
      // Pure O(1) exact tags, exact classes, and adjacent-sibling (+) rules — zero :has(), zero universal *
      const barAlign = 'max-width:var(--gfs-resp-w,100%)!important;width:100%!important;margin-left:auto!important;margin-right:auto!important;display:flex!important;flex-direction:row!important;justify-content:flex-end!important;align-items:center!important;box-sizing:border-box!important;';
      const actionBar = ':is(response-container-footer,.response-container-footer,.response-footer,message-actions,.message-actions,action-bar,.action-bar,.buttons-container-v2,.actions-container-v2,.response-actions,.feedback-buttons,.feedback,model-response .buttons-container,response-container .buttons-container,.response-container .buttons-container,.response-container-content + footer,.response-container-content + div)';
      rules.push(`html:root body ${actionBar}{${barAlign}}`);
      rules.push(
        'html:root body :is(response-container-footer,.response-container-footer,.response-footer,message-actions,.message-actions,action-bar,.action-bar,.buttons-container-v2,.actions-container-v2,.response-actions,.feedback-buttons) > div:only-child{display:flex!important;flex-direction:row!important;justify-content:flex-end!important;align-items:center!important;width:100%!important;margin-left:auto!important;margin-right:0!important;}'
      );
      rules.push(
        'html:root body :is(response-container-footer,.response-container-footer,.response-footer,message-actions,.message-actions,action-bar,.action-bar,.buttons-container-v2,.actions-container-v2,.response-actions) > div:empty{display:none!important;}'
      );
      rules.push(
        'html:root body :is(response-container-footer,.response-container-footer,.response-footer,message-actions,.message-actions,action-bar,.action-bar,.buttons-container-v2,.actions-container-v2,.response-actions) > :is(div,span,message-actions,thumb-up-button,thumb-down-button,copy-button,more-menu-button,button){flex-grow:0!important;margin-right:0!important;}'
      );
    }

    // 7. Gemini Web background / surface / bubble Light & Dark colors
    const lightGem = geminiColorCss(g.colors, 'light');
    const darkGem = geminiColorCss(g.colors, 'dark');
    if (lightGem) rules.push(lightGem);
    if (darkGem) rules.push(darkGem);

    if (state.longSessionOptimize) {
      rules.push('html:root body :is(infinite-scroller,.chat-history) > .conversation-container:not(:nth-last-child(-n+3)){content-visibility:auto;contain-intrinsic-size:auto 480px;}');
    }

    // 8. User custom CSS (local-only, sanitized)
    if (g.customCss && g.customCss.trim()) {
      rules.push(`/* Custom CSS */\n${cleanCustomCss(g.customCss)}`);
    }

    return rules.filter(Boolean).join('\n');
  }

  function preset(id, currentState) {
    const keepGemini = isObj(currentState?.gemini) ? clone(currentState.gemini) : clone(DEFAULTS.gemini);

    if (id === 'agyMine' || id === 'reset') {
      const out = clone(DEFAULTS);
      if (id === 'agyMine') out.gemini = keepGemini;
      out.updatedAt = Date.now();
      return out;
    }

    const out = clone(DEFAULTS);
    out.gemini = keepGemini;
    out.textSize = 0;
    out.codeSize = 0;
    out.lineHeight = 0;
    out.md.sizes = {};
    out.md.colors = {};
    out.colors = {};

    if (id === 'native') {
      out.textFamily = '';
      out.codeFamily = '';
      out.terminalFamily = '';
      out.md.family = '';
      out.md.codeFamily = '';
      out.md.commentFamily = '';
      out.md.cjkFamily = '';
      out.gemini.chatMaxWidth = 0;
      out.gemini.responseMaxWidth = 0;
      out.gemini.fullWidth = false;
      out.gemini.inputMaxWidth = 0;
      out.gemini.codeMaxHeight = 0;
      out.gemini.density = 'normal';
      out.gemini.alignActionsRight = false;
      out.gemini.flatUserBubble = false;
      out.gemini.enhanceTables = false;
      out.gemini.enhanceBlockquote = false;
      out.gemini.colors = {};
    } else if (id === 'anthropic') {
      out.textFamily = STACK.anthropicSans;
      out.codeFamily = STACK.anthropicMono;
      out.md.family = STACK.anthropicSerif;
      out.md.codeFamily = STACK.anthropicMono;
      out.md.commentFamily = STACK.sarasa;
      out.md.cjkFamily = STACK.sarasa;
      out.lineHeight = 1.75;
    } else if (id === 'sans') {
      out.textFamily = STACK.system;
      out.md.family = STACK.system;
      out.codeFamily = STACK.mono;
      out.md.codeFamily = STACK.mono;
    } else if (id === 'serif') {
      out.textFamily = STACK.serifCN;
      out.md.family = STACK.serifCN;
      out.lineHeight = 1.78;
    } else if (id === 'kai') {
      out.textFamily = STACK.kai;
      out.md.family = STACK.kai;
      out.lineHeight = 1.82;
    } else if (id === 'mono') {
      out.textFamily = STACK.monoCN;
      out.codeFamily = STACK.monoCN;
      out.md.family = STACK.monoCN;
      out.md.codeFamily = STACK.monoCN;
    }

    out.updatedAt = Date.now();
    return out;
  }

  const api = {
    STORAGE_KEY,
    STACK,
    DEFAULTS,
    FONT_CHOICES,
    MONO_VALUES,
    MD_SIZES,
    COLOR_FIELDS,
    MD_COLOR_PRESETS,
    CODE_BLOCK_PRESETS,
    GEMINI_COLOR_FIELDS,
    cleanFamily,
    cleanCustomCss,
    firstFamily,
    normalize,
    importConfig,
    buildCss,
    mdColorPreset,
    detectMdColorPreset,
    preset
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.GeminiFontStudio = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

  const cfg = globalThis.GeminiFontStudio || window.GeminiFontStudio;
  if (!cfg) return;

  const STYLE_ID = 'gemini-font-studio-style';
  const PANEL_CSS = ":root, :host {\n  color-scheme: light dark;\n  --bg: #f6f7f9;\n  --surface: #ffffff;\n  --surface-2: #eef0f4;\n  --fg: #181a1f;\n  --muted: #5d6472;\n  --border: rgba(24, 26, 31, 0.12);\n  --accent: #4c6ef5;\n  --accent-fg: #ffffff;\n  --sage: #3f8a4b;\n  --radius: 12px;\n}\n\n@media (prefers-color-scheme: dark) {\n  :root, :host {\n    --bg: #121417;\n    --surface: #1a1d22;\n    --surface-2: #242830;\n    --fg: #e7eaf0;\n    --muted: #96a0b0;\n    --border: rgba(255, 255, 255, 0.11);\n    --accent: #7aab69;\n    --accent-fg: #0e140d;\n    --sage: #7aab69;\n  }\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml, body {\n  margin: 0;\n  padding: 0;\n  background: var(--bg);\n  color: var(--fg);\n  font: 13px/1.55 system-ui, -apple-system, 'Segoe UI', 'Sarasa Gothic SC', 'Microsoft YaHei', sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n\nbutton, input, select, textarea {\n  font: inherit;\n  color: inherit;\n}\n\nbutton {\n  cursor: pointer;\n}\n\n.gfs-shell {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: 0 14px 36px;\n}\n\n/* Sticky Top Bar */\n.gfs-topbar {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  background: color-mix(in srgb, var(--bg) 92%, transparent);\n  backdrop-filter: blur(10px);\n  padding: 12px 0 10px;\n  border-bottom: 1px solid var(--border);\n  margin-bottom: 12px;\n}\n\n.gfs-head-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.gfs-brand {\n  min-width: 0;\n}\n\n.gfs-brand h1 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n}\n\n.gfs-badge {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--sage) 18%, transparent);\n  color: var(--sage);\n  border: 1px solid color-mix(in srgb, var(--sage) 32%, transparent);\n}\n\n.gfs-subtitle {\n  margin: 2px 0 0;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n/* Toggle Switch */\n.gfs-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n  user-select: none;\n  cursor: pointer;\n}\n\n.gfs-switch input {\n  appearance: none;\n  width: 38px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n  position: relative;\n  transition: background 0.18s;\n  cursor: pointer;\n  margin: 0;\n}\n\n.gfs-switch input::after {\n  content: '';\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: var(--muted);\n  transition: transform 0.18s, background 0.18s;\n}\n\n.gfs-switch input:checked {\n  background: var(--accent);\n  border-color: transparent;\n}\n\n.gfs-switch input:checked::after {\n  transform: translateX(16px);\n  background: var(--accent-fg);\n}\n\n/* Tabs */\n.gfs-tabs {\n  display: flex;\n  gap: 6px;\n  margin-top: 10px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n\n.gfs-tabs::-webkit-scrollbar {\n  display: none;\n}\n\n.gfs-tab {\n  border: 1px solid var(--border);\n  background: var(--surface);\n  border-radius: 999px;\n  padding: 4px 11px;\n  font-size: 11.5px;\n  white-space: nowrap;\n  transition: background 0.15s, border-color 0.15s;\n}\n\n.gfs-tab.active {\n  background: var(--accent);\n  color: var(--accent-fg);\n  border-color: transparent;\n  font-weight: 600;\n}\n\n/* Presets */\n.gfs-presets,\n.gfs-width-pills {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n\n.gfs-width-pills {\n  margin-bottom: 8px;\n}\n\n.gfs-btn, .gfs-chip, .gfs-reset {\n  border: 1px solid var(--border);\n  background: var(--surface);\n  border-radius: 8px;\n  padding: 6px 10px;\n  font-size: 11.5px;\n  transition: filter 0.15s, border-color 0.15s;\n}\n\n.gfs-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.gfs-swatch {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n}\n\n.gfs-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  border: 1px solid rgba(128, 128, 128, 0.35);\n}\n\n.gfs-color-presets {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin: 0 0 12px;\n}\n\n.gfs-btn:hover, .gfs-chip:hover, .gfs-reset:hover {\n  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));\n}\n\n.gfs-btn-primary {\n  background: var(--accent);\n  color: var(--accent-fg);\n  border-color: transparent;\n  font-weight: 600;\n}\n\n.gfs-reset {\n  padding: 4px 8px;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n/* Preview Card */\n.gfs-preview-wrap {\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  overflow: hidden;\n  margin-bottom: 14px;\n  background: var(--surface);\n}\n\n.gfs-preview-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 7px 12px;\n  border-bottom: 1px solid var(--border);\n  font-size: 11px;\n  color: var(--muted);\n  background: var(--surface-2);\n}\n\n.gfs-preview-modes {\n  display: flex;\n  gap: 4px;\n}\n\n.gfs-preview-modes button {\n  border: 1px solid var(--border);\n  background: transparent;\n  border-radius: 6px;\n  padding: 2px 8px;\n  font-size: 11px;\n}\n\n.gfs-preview-modes button.active {\n  background: var(--accent);\n  color: var(--accent-fg);\n  border-color: transparent;\n  font-weight: 600;\n}\n\n.gfs-preview-box {\n  padding: 14px 16px;\n  overflow: auto;\n  transition: background 0.15s, color 0.15s;\n}\n\n.gfs-preview-box.is-dark {\n  background: #131314;\n  color: #e3e3e3;\n}\n\n.gfs-preview-box.is-light {\n  background: #ffffff;\n  color: #1f1f1f;\n}\n\n.gfs-preview-box h2 {\n  margin: 0 0 6px;\n}\n\n.gfs-preview-box p {\n  margin: 6px 0;\n}\n\n.gfs-preview-box :not(pre) > code {\n  padding: 1px 5px;\n  border-radius: 4px;\n}\n\n.gfs-preview-box pre code {\n  padding: 0;\n  border-radius: 0;\n  background: transparent;\n}\n\n.gfs-preview-box blockquote {\n  margin: 8px 0;\n  padding: 6px 12px;\n  border-left: 3px solid #888;\n  border-radius: 0 6px 6px 0;\n  background: rgba(128, 128, 128, 0.08);\n}\n\n.gfs-preview-code {\n  border-radius: 8px;\n  overflow: hidden;\n  border: 1px solid rgba(128, 128, 128, 0.22);\n  margin: 8px 0 6px;\n}\n\n.gfs-preview-banner {\n  padding: 4px 10px;\n  font-size: 11px;\n  font-weight: 600;\n  background: rgba(128, 128, 128, 0.14);\n}\n\n.gfs-preview-box pre {\n  margin: 0;\n  padding: 10px 12px;\n  overflow: auto;\n}\n\n.gfs-preview-box hr {\n  border: 0;\n  height: 1px;\n  margin: 10px 0 4px;\n  background: rgba(128, 128, 128, 0.35);\n}\n\n/* Cards / Sections */\n.gfs-card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 14px;\n  margin-bottom: 12px;\n}\n\n.gfs-card h2 {\n  margin: 0 0 4px;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n.gfs-intro {\n  margin: 0 0 10px;\n  font-size: 11.5px;\n  color: var(--muted);\n}\n\n.gfs-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 9px 0;\n  border-top: 1px solid color-mix(in srgb, var(--border) 65%, transparent);\n}\n\n.gfs-row:first-of-type {\n  border-top: 0;\n}\n\n.gfs-label {\n  flex: 1;\n  min-width: 110px;\n}\n\n.gfs-label strong {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.gfs-label small {\n  display: block;\n  margin-top: 2px;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.gfs-control {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 6px;\n  flex-wrap: wrap;\n  max-width: 64%;\n}\n\n.gfs-control input[type=\"text\"],\n.gfs-control select {\n  width: 210px;\n  max-width: 100%;\n  border: 1px solid var(--border);\n  border-radius: 7px;\n  background: var(--bg);\n  padding: 5px 8px;\n  font-size: 12px;\n}\n\n.gfs-control input[type=\"range\"] {\n  width: 120px;\n  accent-color: var(--accent);\n}\n\n.gfs-val {\n  min-width: 48px;\n  text-align: right;\n  font-size: 11.5px;\n  font-variant-numeric: tabular-nums;\n  color: var(--muted);\n}\n\n/* Checkboxes Grid */\n.gfs-checks {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));\n  gap: 8px;\n  padding: 8px 0 4px;\n}\n\n.gfs-check {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 9px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.gfs-check input {\n  margin: 0;\n  accent-color: var(--accent);\n}\n\n/* Color Grid */\n.gfs-color-head,\n.gfs-color-row {\n  display: grid;\n  grid-template-columns: minmax(90px, 1fr) 1fr 1fr;\n  gap: 8px;\n  align-items: center;\n  padding: 7px 0;\n  border-top: 1px solid color-mix(in srgb, var(--border) 60%, transparent);\n}\n\n.gfs-color-head {\n  border-top: 0;\n  font-size: 11px;\n  color: var(--muted);\n  padding-bottom: 4px;\n}\n\n.gfs-color-row label {\n  font-size: 12px;\n}\n\n.gfs-color-cell {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n}\n\n.gfs-mode-tag {\n  display: none;\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--muted);\n  flex-shrink: 0;\n}\n\n.gfs-color-cell input[type=\"color\"] {\n  width: 24px;\n  height: 24px;\n  padding: 1px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  background: transparent;\n  flex-shrink: 0;\n}\n\n.gfs-color-cell input[type=\"text\"] {\n  width: 68px;\n  min-width: 0;\n  flex: 1 1 56px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  background: var(--bg);\n  padding: 4px 5px;\n  font: 11px ui-monospace, monospace;\n}\n\n.gfs-color-cell .gfs-reset {\n  flex-shrink: 0;\n  padding: 4px 6px;\n}\n\n/* Actions, Textarea, CSS output */\n.gfs-actions {\n  display: flex;\n  gap: 7px;\n  flex-wrap: wrap;\n}\n\n.gfs-textarea {\n  width: 100%;\n  min-height: 110px;\n  margin-top: 8px;\n  padding: 9px 10px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--bg);\n  font: 11.5px/1.5 ui-monospace, Consolas, monospace;\n  resize: vertical;\n}\n\n.gfs-css-pre {\n  white-space: pre-wrap;\n  word-break: break-all;\n  max-height: 260px;\n  overflow: auto;\n  padding: 10px;\n  border-radius: 8px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  font: 11px/1.5 ui-monospace, Consolas, monospace;\n}\n\n.gfs-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 14px;\n  transform: translateX(-50%);\n  padding: 7px 14px;\n  border-radius: 999px;\n  background: var(--fg);\n  color: var(--bg);\n  font-size: 12px;\n  font-weight: 600;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.18s;\n  z-index: 50;\n}\n\n.gfs-toast.show {\n  opacity: 1;\n}\n\n.gfs-note {\n  font-size: 11px;\n  color: var(--muted);\n  margin: 8px 0 0;\n  line-height: 1.55;\n}\n\n/* Narrow Side Panel layout adaptation */\n@media (max-width: 520px) {\n  .gfs-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .gfs-control {\n    max-width: 100%;\n    justify-content: flex-start;\n  }\n  .gfs-control input[type=\"text\"],\n  .gfs-control select {\n    width: 100%;\n  }\n  .gfs-color-head {\n    display: none;\n  }\n  .gfs-color-row {\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n    gap: 6px;\n  }\n  .gfs-color-row label {\n    grid-column: 1 / -1;\n    font-weight: 600;\n  }\n  .gfs-mode-tag {\n    display: inline-block;\n  }\n}\n";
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
  const decodeEntities = s => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|#39|nbsp);/gi, (m, code) => {
    const c = code.toLowerCase();
    if (c === 'amp') return '&';
    if (c === 'lt') return '<';
    if (c === 'gt') return '>';
    if (c === 'quot') return '"';
    if (c === '#39') return "'";
    if (c === 'nbsp') return '\u00a0';
    if (c.startsWith('#x')) return String.fromCodePoint(parseInt(c.slice(2), 16));
    if (c.startsWith('#')) return String.fromCodePoint(parseInt(c.slice(1), 10));
    return m;
  });

  function setSafeHtml(container, html) {
    while (container.firstChild) container.removeChild(container.firstChild);
    const stack = [container];
    const tokenRe = /<!--[\s\S]*?-->|<\/([a-zA-Z][a-zA-Z0-9-]*)\s*>|<([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^<>'"=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>\x60]+))?)*)\s*(\/?)>|([^<]+)/g;
    const attrRe = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g;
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
    styleEl.textContent = PANEL_CSS + `
      .gfs-drawer-bar{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--surface-2);font-size:11.5px;color:var(--muted)}
      .gfs-drawer-close{border:1px solid var(--border);background:var(--surface);color:var(--fg);border-radius:6px;padding:3px 9px;cursor:pointer;font-size:12px}
    `;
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
(function () {
  'use strict';

  const cfg = globalThis.GeminiFontStudio;
  const hostAdapter = globalThis.__GFS_HOST__ || null;
  const root = hostAdapter?.root || document.getElementById('app');
  if (!cfg || !root) return;

  const storageApi = {
    get: cb => {
      if (hostAdapter?.getStorage) return hostAdapter.getStorage(cb);
      chrome.storage.local.get([cfg.STORAGE_KEY], res => cb(res?.[cfg.STORAGE_KEY]));
    },
    set: value => {
      if (hostAdapter?.setStorage) return hostAdapter.setStorage(value);
      chrome.storage.local.set({ [cfg.STORAGE_KEY]: value });
    },
    onChange: cb => {
      if (hostAdapter?.onStorageChange) return hostAdapter.onStorageChange(cb);
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' || !changes[cfg.STORAGE_KEY]) return;
        cb(changes[cfg.STORAGE_KEY].newValue);
      });
    }
  };

  let state = cfg.normalize(cfg.DEFAULTS);
  let activeTab = 'all';
  let previewMode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  let saveTimer = 0;
  let toastTimer = 0;

  const clone = v => JSON.parse(JSON.stringify(v));
  const setHtml = (el, html) => {
    if (hostAdapter?.setHtml) hostAdapter.setHtml(el, html);
    else el.innerHTML = html;
  };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  function showToast(msg) {
    const container = hostAdapter?.toastRoot || document.body;
    let el = container.querySelector('#gfs-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'gfs-toast';
      el.className = 'gfs-toast';
      container.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function persistNow(nextState) {
    state = cfg.normalize({ ...nextState, updatedAt: Date.now() });
    storageApi.set(state);
  }

  function persistDebounced(nextState) {
    state = cfg.normalize({ ...nextState, updatedAt: Date.now() });
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      storageApi.set(state);
    }, 60);
    updatePreviewAndCss();
  }

  function saveAndRender(nextState) {
    persistNow(nextState);
    render();
  }

  function setPath(path, value, debounced) {
    const next = clone(state);
    const parts = path.split('.');
    let cursor = next;
    while (parts.length > 1) {
      const k = parts.shift();
      if (!cursor[k] || typeof cursor[k] !== 'object') cursor[k] = {};
      cursor = cursor[k];
    }
    cursor[parts[0]] = value;
    if (debounced) persistDebounced(next);
    else saveAndRender(next);
  }

  function selected(a, b) {
    return a === b ? ' selected' : '';
  }

  function familyRow(label, desc, value, path, mono) {
    const choices = mono
      ? cfg.FONT_CHOICES.filter(row => cfg.MONO_VALUES.has(row[0]))
      : cfg.FONT_CHOICES;
    const isCustom = value && !choices.some(row => row[0] === value);
    return `
      <div class="gfs-row">
        <div class="gfs-label"><strong>${label}</strong><small>${desc}</small></div>
        <div class="gfs-control">
          <select data-family-select="${path}">
            ${choices.map(r => `<option value="${esc(r[0])}"${selected(value, r[0])}>${esc(r[1])}</option>`).join('')}
            ${isCustom ? `<option value="${esc(value)}" selected>自定义字体栈</option>` : ''}
          </select>
          <input type="text" data-family-input="${path}" value="${esc(value)}" placeholder="留空 = 跟随；可填完整字体栈">
        </div>
      </div>`;
  }

  function rangeRow(label, desc, value, min, max, path, unit, step, zeroLabel) {
    const u = unit ?? 'px';
    const s = step ?? 1;
    const zLabel = zeroLabel || '跟随';
    const display = path === 'uiScale'
      ? `${value}%`
      : (value ? `${value}${u}` : zLabel);
    const rangeMin = path === 'uiScale' ? min : 0;
    return `
      <div class="gfs-row">
        <div class="gfs-label"><strong>${label}</strong>${desc ? `<small>${desc}</small>` : ''}</div>
        <div class="gfs-control">
          <input type="range" min="${rangeMin}" max="${max}" step="${s}" value="${value}" data-range="${path}" data-min="${min}" data-unit="${esc(u)}" data-zero="${esc(zLabel)}">
          <span class="gfs-val" data-val-for="${path}">${esc(display)}</span>
          <button type="button" class="gfs-reset" data-reset-range="${path}">重置</button>
        </div>
      </div>`;
  }

  function weightRow(label, key) {
    return `
      <div class="gfs-row">
        <div class="gfs-label"><strong>${label}</strong></div>
        <div class="gfs-control">
          <select data-weight="${key}">
            ${[100, 200, 300, 400, 500, 600, 700, 800, 900].map(w =>
              `<option value="${w}"${selected(state.weights[key], w)}>${w}</option>`
            ).join('')}
          </select>
        </div>
      </div>`;
  }

  const BG_COLOR_KEYS = new Set(['pageBg', 'surfaceBg', 'userBubbleBg', 'inlineCodeBg', 'codeBlockBg']);

  function colorRows(colors, scope, fields) {
    const head = '<div class="gfs-color-head"><span>项目</span><span>浅色模式</span><span>深色模式</span></div>';
    return head + fields.map(([key, label]) => {
      const entry = colors[key] || {};
      const isBg = BG_COLOR_KEYS.has(key);
      const cells = ['light', 'dark'].map(mode => {
        const current = entry[mode] || '';
        const defaultSwatch = isBg
          ? (mode === 'light' ? '#ffffff' : '#131314')
          : (mode === 'light' ? '#333333' : '#e3e3e3');
        const pickerVal = current || defaultSwatch;
        const modeTag = mode === 'light' ? '浅' : '深';
        return `
          <div class="gfs-color-cell" title="${mode === 'light' ? '浅色模式' : '深色模式'}">
            <span class="gfs-mode-tag">${modeTag}</span>
            <input type="color" value="${pickerVal}" data-color="${scope}:${key}:${mode}">
            <input type="text" value="${esc(current)}" placeholder="默认" data-hex="${scope}:${key}:${mode}">
            <button type="button" class="gfs-reset" data-reset-color="${scope}:${key}:${mode}" title="恢复默认">↺</button>
          </div>`;
      }).join('');
      return `<div class="gfs-color-row"><label>${label}</label>${cells}</div>`;
    }).join('');
  }

  function mdColorPresetChips() {
    const active = cfg.detectMdColorPreset(state.md.colors);
    const hasSavedCustom = Object.keys(state.md.customColors || {}).length > 0;
    const presetBtns = cfg.MD_COLOR_PRESETS.map(item =>
      `<button type="button" class="gfs-chip${active === item.id ? ' gfs-btn-primary' : ''}" data-md-color-preset="${item.id}"><span class="gfs-swatch">${item.swatches.map(c => `<span class="gfs-dot" style="background:${c}"></span>`).join('')}</span>${esc(item.label)}</button>`
    ).join('');
    const defaultBtn = `<button type="button" class="gfs-chip${active === 'default' ? ' gfs-btn-primary' : ''}" data-md-color-preset="default">跟随默认</button>`;
    const customTitle = hasSavedCustom ? '恢复并继续编辑我的自定义配色' : '手动微调下方颜色即进入自定义模式';
    const customBtn = `<button type="button" class="gfs-chip${active === 'custom' ? ' gfs-btn-primary' : ''}" data-md-color-preset="custom" title="${customTitle}">自定义</button>`;
    return `<div class="gfs-color-presets">${presetBtns}${defaultBtn}${customBtn}</div>`;
  }

  function codeBlockPresetChips() {
    const curBg = state.md.colors?.codeBlockBg?.dark || state.md.colors?.codeBlockBg?.light || '';
    const btns = (cfg.CODE_BLOCK_PRESETS || []).map(item => {
      const targetBg = item.colors.codeBlockBg.light;
      const act = curBg && curBg === targetBg;
      return `<button type="button" class="gfs-chip${act ? ' gfs-btn-primary' : ''}" data-code-preset="${item.id}"><span class="gfs-swatch">${item.swatches.map(c => `<span class="gfs-dot" style="background:${c}"></span>`).join('')}</span>${esc(item.label)}</button>`;
    }).join('');
    const resetBtn = `<button type="button" class="gfs-chip" data-code-preset="reset">恢复默认</button>`;
    return `<div class="gfs-color-presets">${btns}${resetBtn}</div>`;
  }

  function buildPreviewInner() {
    const m = previewMode;
    const md = state.md;
    const g = state.gemini;
    const textFam = md.family || state.textFamily || 'system-ui,sans-serif';
    const codeFam = md.codeFamily || state.codeFamily || 'ui-monospace,monospace';
    const commentFam = md.commentFamily || codeFam;
    const cjkFam = md.cjkFamily || codeFam;

    const getColor = (bucket, key, fallback) => bucket?.[key]?.[m] || fallback;
    const getMdColor = (key, fallback) => {
      const direct = md.colors?.[key]?.[m];
      if (direct) return direct;
      if (m === 'light' && md.syncLightFromDark && md.colors?.[key]?.dark) return md.colors[key].dark;
      return fallback;
    };
    const baseSize = md.sizes.base || state.textSize || 15;
    const h2Size = md.sizes.h2 || Math.round(baseSize * 1.25);
    const codeSize = md.sizes.code || state.codeSize || Math.max(12, baseSize - 2);
    const blockSize = md.sizes.codeBlock || state.codeSize || Math.max(12, baseSize - 2);
    const lh = md.lineHeight || state.lineHeight || 1.7;
    const pGap = md.paragraphSpacing || state.paragraphSpacing;
    const pStyle = pGap ? `margin:0 0 ${pGap}px 0` : 'margin:0 0 8px 0';

    const bg = getColor(g.colors, 'pageBg', m === 'dark' ? '#131314' : '#ffffff');
    const fg = getMdColor('text', getColor(state.colors, 'text', m === 'dark' ? '#e3e3e3' : '#1f1f1f'));
    const heading = getMdColor('heading', fg);
    const strong = getMdColor('strong', fg);
    const link = getMdColor('link', m === 'dark' ? '#8ab4f8' : '#1a73e8');
    const inlineCode = getMdColor('inlineCode', fg);
    const inlineBg = getMdColor('inlineCodeBg', m === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)');
    const banner = getMdColor('codeBanner', m === 'dark' ? '#9aa0a6' : '#5f6368');
    const blockBg = getMdColor('codeBlockBg', m === 'dark' ? '#1e1f20' : '#f4f6f8');
    const blockFg = getMdColor('codeBlockText', m === 'dark' ? '#e3e3e3' : '#1f1f1f');
    const comment = getMdColor('comment', m === 'dark' ? '#8b949e' : '#6a737d');
    const quote = getMdColor('quote', m === 'dark' ? '#888' : '#999');
    const rule = getMdColor('rule', m === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.16)');

    return `
      <div class="gfs-preview-box is-${m}" style="background:${bg};color:${fg};font-family:${esc(textFam)};font-size:${Math.min(baseSize, 22)}px;line-height:${lh};font-weight:${state.weights.base}">
        <h2 style="font-size:${Math.min(h2Size, 26)}px;font-weight:${state.weights.heading};color:${heading}">Gemini 排版实时预览</h2>
        <p style="${pStyle}">这是正文效果，包含 <strong style="font-weight:${state.weights.strong};color:${strong}">重点强调</strong>、<span style="color:${link};text-decoration:underline;text-underline-offset:2px">参考链接</span> 和 <code style="font-family:${esc(codeFam)};font-size:${Math.min(codeSize, 18)}px;color:${inlineCode};background:${inlineBg}">renderStyle()</code>。</p>
        <p style="${pStyle}">第二段正文用于实时预览行间距与段间距的阅读节奏。</p>
        <blockquote style="border-left-color:${quote}">引用块与中英文混排视觉参考。</blockquote>
        <div class="gfs-preview-code">
          <div class="gfs-preview-banner" style="color:${banner}">typescript · 代码块顶栏</div>
          <pre style="font-family:${esc(codeFam)};font-size:${Math.min(blockSize, 18)}px;line-height:${md.codeLineHeight || 1.55};background:${blockBg};color:${blockFg}"><code>const msg = "<span style="font-family:${esc(cjkFam)}">更纱黑体中文</span>"; <span style="font-family:${esc(commentFam)};color:${comment}">// 代码注释字体</span></code></pre>
        </div>
        <hr style="background:${rule}">
      </div>`;
  }

  function updatePreviewAndCss() {
    const slot = root.querySelector('#gfs-preview-slot');
    if (slot) setHtml(slot, buildPreviewInner());
    const pre = root.querySelector('#gfs-css-output');
    if (pre) pre.textContent = cfg.buildCss(state) || '/* 当前样式已暂停 */';
  }

  function show(sectionKey) {
    return activeTab === 'all' || activeTab === sectionKey;
  }

  function render(opts) {
    const resetScroll = Boolean(opts && opts.resetScroll);
    const scrollY = resetScroll ? 0 : (hostAdapter?.getScroll ? hostAdapter.getScroll() : window.scrollY);
    const prevDetailsOpen = Boolean(root.querySelector('#gfs-css-details')?.open);
    const g = state.gemini;
    const md = state.md;

    const tabs = [
      ['all', '全部'],
      ['gemini', 'Gemini 布局'],
      ['global', '全局设置'],
      ['markdown', 'Markdown 设置'],
      ['colors', '配色'],
      ['sync', '性能与高级']
    ];

    const presets = [
      ['agyMine', '我的 AGY 配置', true],
      ['anthropic', 'Anthropic 衬线'],
      ['sans', '系统无衬线'],
      ['serif', '中文宋体'],
      ['kai', '霞鹜文楷'],
      ['mono', '全等宽'],
      ['native', 'Gemini 原生']
    ];

    setHtml(root, `
      <div class="gfs-shell">
        <header class="gfs-topbar">
          <div class="gfs-head-row">
            <div class="gfs-brand">
              <h1>Gemini 字体与排版 <span class="gfs-badge">纯本地 · 零风控</span></h1>
              <p class="gfs-subtitle">兼容 AGY Font Studio 配置 · 仅注入 CSS，不联网、不读取对话与账号</p>
            </div>
            <label class="gfs-switch" title="一键开启或暂停样式注入">
              <span>${state.enabled ? '已启用' : '已暂停'}</span>
              <input type="checkbox" id="gfs-enabled" ${state.enabled ? 'checked' : ''}>
            </label>
          </div>
          <nav class="gfs-tabs">
            ${tabs.map(([id, label]) =>
              `<button type="button" class="gfs-tab${activeTab === id ? ' active' : ''}" data-tab="${id}">${label}</button>`
            ).join('')}
          </nav>
        </header>

        <div class="gfs-presets">
          ${presets.map(([id, label, primary]) =>
            `<button type="button" class="gfs-chip${primary ? ' gfs-btn-primary' : ''}" data-preset="${id}">${label}</button>`
          ).join('')}
        </div>

        <div class="gfs-preview-wrap">
          <div class="gfs-preview-bar">
            <span>实时排版预览（修改会立刻同步到已打开的 Gemini 网页）</span>
            <div class="gfs-preview-modes">
              <button type="button" class="${previewMode === 'light' ? 'active' : ''}" data-preview-mode="light">浅色</button>
              <button type="button" class="${previewMode === 'dark' ? 'active' : ''}" data-preview-mode="dark">深色</button>
            </div>
          </div>
          <div id="gfs-preview-slot">${buildPreviewInner()}</div>
        </div>

        ${show('gemini') ? `
        <section class="gfs-card">
          <h2>Gemini Web 布局与外观</h2>
          <p class="gfs-intro">自由放大 Gemini 回复内容宽度与输入框宽度，支持一键快捷档位或手动滑块微调。</p>
          <div class="gfs-width-pills">
            ${[
              [900, '900px 适中'],
              [1080, '1080px 宽松'],
              [1280, '1280px 宽屏'],
              [1560, '1560px 超宽'],
              ['full', '铺满全宽']
            ].map(([val, label]) => {
              const isAct = val === 'full' ? g.fullWidth : (!g.fullWidth && g.chatMaxWidth === val && !g.responseMaxWidth);
              return `<button type="button" class="gfs-chip${isAct ? ' gfs-btn-primary' : ''}" data-width-preset="${val}">${label}</button>`;
            }).join('')}
          </div>
          ${rangeRow('对话与回复总宽度', '同时加宽整条对话与 AI 回复；0 = 跟随原生', g.chatMaxWidth, 640, 2200, 'gemini.chatMaxWidth', 'px', 20, '原生')}
          ${rangeRow('AI 回复区独立宽度', '单独微调 Gemini 回复文字区宽度；0 = 跟随上方总宽度', g.responseMaxWidth, 640, 2200, 'gemini.responseMaxWidth', 'px', 20, '跟随总宽度')}
          ${rangeRow('底部输入框宽度', '0 = 自动跟随上方总宽度', g.inputMaxWidth, 560, 2000, 'gemini.inputMaxWidth', 'px', 20, '跟随总宽度')}
          <div style="margin:12px 0 6px"><strong style="font-size:12.5px">代码块专属调节（宽度 · 字号 · 配色）</strong></div>
          <div class="gfs-width-pills">
            ${[
              [0, '跟随回复区'],
              [760, '760px'],
              [960, '960px'],
              [1200, '1200px'],
              ['full', '铺满全宽']
            ].map(([val, label]) => {
              const isAct = val === 'full' ? g.codeBlockFullWidth : (!g.codeBlockFullWidth && g.codeBlockWidth === val);
              return `<button type="button" class="gfs-chip${isAct ? ' gfs-btn-primary' : ''}" data-code-width-preset="${val}">${label}</button>`;
            }).join('')}
          </div>
          ${rangeRow('代码块独立宽度', '单独拉宽或收窄代码块；0 = 跟随回复区宽度', g.codeBlockWidth, 480, 2200, 'gemini.codeBlockWidth', 'px', 20, '跟随回复区')}
          ${rangeRow('代码块字号', '直接调整代码块文字大小；0 = 跟随代码字号', md.sizes.codeBlock || 0, 8, 28, 'md.sizes.codeBlock', 'px', 1, '跟随')}
          ${rangeRow('代码块最大高度', '超长代码块内部滚动；0 = 不限高', g.codeMaxHeight, 240, 960, 'gemini.codeMaxHeight', 'px', 20, '不限高')}
          <div style="margin:8px 0 4px;font-size:11.5px;color:var(--muted)">代码块一键配色（仅改代码块底色/文字/顶栏/注释，不影响正文）：</div>
          ${codeBlockPresetChips()}
          <div class="gfs-row">
            <div class="gfs-label"><strong>排版间距密度</strong><small>调整段落与消息块之间的留白</small></div>
            <div class="gfs-control">
              <select data-select="gemini.density">
                <option value="compact"${selected(g.density, 'compact')}>紧凑（同屏信息更多）</option>
                <option value="normal"${selected(g.density, 'normal')}>默认</option>
                <option value="relaxed"${selected(g.density, 'relaxed')}>宽松（阅读更舒展）</option>
              </select>
            </div>
          </div>
          <div class="gfs-checks">
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.fullWidth" ${g.fullWidth ? 'checked' : ''}> 对话区铺满全宽</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.codeBlockFullWidth" ${g.codeBlockFullWidth ? 'checked' : ''}> 代码块铺满全宽</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.codeBlockWrap" ${g.codeBlockWrap ? 'checked' : ''}> 代码块自动换行（防右侧裁切）</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.codeBlockPlainColor" ${g.codeBlockPlainColor ? 'checked' : ''}> 代码块统一文字色（浅底高可读）</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.alignActionsRight" ${g.alignActionsRight ? 'checked' : ''}> 回复操作栏放右下角</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.flatUserBubble" ${g.flatUserBubble ? 'checked' : ''}> 柔和用户提问气泡</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.enhanceBlockquote" ${g.enhanceBlockquote ? 'checked' : ''}> 美化引用块底色</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.enhanceTables" ${g.enhanceTables ? 'checked' : ''}> 美化 Markdown 表格</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.thinScrollbar" ${g.thinScrollbar ? 'checked' : ''}> 极简细滚动条</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.hideDisclaimer" ${g.hideDisclaimer ? 'checked' : ''}> 隐藏底部免责声明</label>
            <label class="gfs-check"><input type="checkbox" data-flag="gemini.hideUpgrade" ${g.hideUpgrade ? 'checked' : ''}> 隐藏升级推广按钮</label>
          </div>
          ${activeTab === 'all' ? `<div style="margin-top:10px">${colorRows(g.colors, 'gemini', cfg.GEMINI_COLOR_FIELDS)}</div>` : ''}
        </section>` : ''}

        ${show('global') ? `
        <section class="gfs-card">
          <h2>全局字体、字号与字重</h2>
          <p class="gfs-intro">作用于 Gemini 界面文字与回复内容，已自动保护 Google 图标字体不被覆盖。</p>
          ${familyRow('正文字体', '界面与普通对话文字', state.textFamily, 'textFamily', false)}
          ${familyRow('代码字体', '行内代码与默认代码块字体', state.codeFamily, 'codeFamily', true)}
          ${rangeRow('正文字号', '0 = 跟随 Gemini 原生', state.textSize, 10, 32, 'textSize', 'px', 1)}
          ${rangeRow('代码字号', '行内代码与默认代码块；0 = 跟随 Gemini 原生', state.codeSize, 8, 24, 'codeSize', 'px', 1)}
          ${rangeRow('代码块字号', '独立控制代码块字体大小（8–28px）；0 = 跟随代码字号', md.sizes.codeBlock || 0, 8, 28, 'md.sizes.codeBlock', 'px', 1)}
          ${rangeRow('界面缩放', '整体页面比例，100% = 原始大小', Math.round(state.uiScale * 100), 85, 130, 'uiScale', '%', 1)}
          ${rangeRow('正文行高（行间距）', '行内多行间距倍数；0 = 跟随原生', state.lineHeight, 1, 2.4, 'lineHeight', '', 0.04)}
          ${rangeRow('正文段间距', '相邻段落与列表块间距（px）；0 = 跟随原生', state.paragraphSpacing, 4, 36, 'paragraphSpacing', 'px', 1)}
          ${weightRow('常规字重', 'base')}
          ${weightRow('强调字重', 'strong')}
          ${weightRow('标题字重', 'heading')}
          ${activeTab === 'all' ? `<div style="margin-top:8px">${colorRows(state.colors, 'global', cfg.COLOR_FIELDS.filter(r => ['text', 'secondary', 'link'].includes(r[0])))}</div>` : ''}
        </section>` : ''}

        ${show('markdown') ? `
        <section class="gfs-card">
          <h2>Markdown 独立字体与字号</h2>
          <p class="gfs-intro">与 AGY Font Studio 保持完全一致：支持代码注释独立字体、代码中文字体通过 unicode-range 仅替换汉字。</p>
          ${familyRow('Markdown 正文字体', '留空 = 跟随全局正文字体', md.family, 'md.family', false)}
          ${familyRow('Markdown 代码字体', '留空 = 跟随全局代码字体', md.codeFamily, 'md.codeFamily', true)}
          ${familyRow('代码注释字体', '仅作用于代码注释 token，默认更纱黑体', md.commentFamily, 'md.commentFamily', true)}
          ${familyRow('代码中文字体', '仅替换代码内汉字，保留拉丁等宽字体', md.cjkFamily, 'md.cjkFamily', true)}
          ${cfg.MD_SIZES.map(([key, label, min, max]) =>
            rangeRow(label, '0 = 跟随全局或原生', md.sizes[key] || 0, min, max, `md.sizes.${key}`, 'px', 1)
          ).join('')}
          ${rangeRow('Markdown 正文行高（行间距）', '覆盖全局行间距；0 = 跟随', md.lineHeight, 1, 2.4, 'md.lineHeight', '', 0.04)}
          ${rangeRow('Markdown 段间距', '覆盖全局段间距（px）；0 = 跟随全局或原生', md.paragraphSpacing, 4, 36, 'md.paragraphSpacing', 'px', 1)}
          ${rangeRow('Markdown 标题行高', '0 = 跟随原生', md.headingLineHeight, 1, 2.4, 'md.headingLineHeight', '', 0.04)}
          ${rangeRow('代码块行高', '0 = 跟随原生', md.codeLineHeight, 1, 2.4, 'md.codeLineHeight', '', 0.04)}
        </section>` : ''}

        ${show('colors') ? `
        <section class="gfs-card">
          <h2>Markdown 15 项浅深色配色</h2>
          <p class="gfs-intro">一键套用主流风格配色，或在下方自定义微调（切换预设时自动备份你的自定义配色）。</p>
          ${mdColorPresetChips()}
          <div class="gfs-actions" style="margin-bottom:10px;align-items:center">
            <label class="gfs-check" style="margin:0"><input type="checkbox" data-flag="md.syncLightFromDark" ${md.syncLightFromDark ? 'checked' : ''}> 浅色未填项自动跟随深色</label>
            <button type="button" class="gfs-btn" data-copy-dark-to-light>深色 → 浅色一键覆盖</button>
          </div>
          ${colorRows(md.colors, 'md', cfg.COLOR_FIELDS)}
        </section>
        ${activeTab === 'colors' ? `
        <section class="gfs-card">
          <h2>全局文字与页面底色</h2>
          <p class="gfs-intro">浅色与深色独立；留空跟随 Gemini 原生主题。</p>
          ${colorRows(state.colors, 'global', cfg.COLOR_FIELDS.filter(r => ['text', 'secondary', 'link'].includes(r[0])))}
          <div style="margin-top:10px">${colorRows(g.colors, 'gemini', cfg.GEMINI_COLOR_FIELDS)}</div>
        </section>` : ''}` : ''}

        ${show('sync') ? `
        <section class="gfs-card">
          <h2>性能与高级</h2>
          <div class="gfs-row" style="border-top:0;padding-top:2px;margin-bottom:8px">
            <div class="gfs-label"><strong>长会话渲染优化</strong><small>对视口外历史轮次启用 content-visibility: auto（保护末尾 3 轮），改善多轮长会话滚动流畅度。</small></div>
            <div class="gfs-control"><label class="gfs-check" style="margin:0"><input type="checkbox" data-flag="longSessionOptimize" ${state.longSessionOptimize ? 'checked' : ''}> ${state.longSessionOptimize ? '已开启' : '已关闭'}</label></div>
          </div>
          <p class="gfs-intro">可直接导入 <code>agy-font-studio</code> 的 <code>settings.json</code> 或你的 <code>font.json</code>；导出的 JSON 也可直接导回 Antigravity。</p>
          <div class="gfs-actions">
            <button type="button" class="gfs-btn gfs-btn-primary" data-import>导入 AGY / 备份 JSON</button>
            <input type="file" accept="application/json,.json" id="gfs-file-input" hidden>
            <button type="button" class="gfs-btn" data-export>导出配置 JSON</button>
            <button type="button" class="gfs-btn" data-copy-css>复制生成的 CSS</button>
            <button type="button" class="gfs-btn" data-reset-all>恢复默认配置</button>
          </div>
          <p class="gfs-note">提示：你的 AGY 配置文件路径通常位于 <code>~/.gemini/antigravity/plugin_data/agy-font-studio/settings.json</code>。导入纯 AGY 配置时会自动保留当前 Gemini 布局宽度与开关。</p>

          <div style="margin-top:14px">
            <strong style="font-size:12.5px">额外自定义 CSS（可选）</strong>
            <textarea class="gfs-textarea" id="gfs-custom-css" placeholder="/* 在这里补充针对 gemini.google.com 的额外本地 CSS；自动拦截 @import 与远程 url() */">${esc(g.customCss)}</textarea>
          </div>

          <details id="gfs-css-details" style="margin-top:12px" ${prevDetailsOpen ? 'open' : ''}>
            <summary style="cursor:pointer;font-size:12px;font-weight:600">查看当前注入到 gemini.google.com 的完整 CSS</summary>
            <pre class="gfs-css-pre" id="gfs-css-output">${esc(cfg.buildCss(state) || '/* 当前样式已暂停 */')}</pre>
          </details>
        </section>` : ''}
      </div>`);

    bindEvents();
    if (hostAdapter?.setScroll) hostAdapter.setScroll(scrollY);
    else window.scrollTo(0, scrollY);
  }

  function bindEvents() {
    root.querySelector('#gfs-enabled')?.addEventListener('change', e => {
      saveAndRender({ ...state, enabled: e.target.checked });
      showToast(e.target.checked ? '已启用 Gemini 样式' : '已暂停样式（恢复原生）');
    });

    root.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (activeTab === btn.dataset.tab) return;
        activeTab = btn.dataset.tab;
        render({ resetScroll: true });
      });
    });

    root.querySelectorAll('[data-preview-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        previewMode = btn.dataset.previewMode;
        render();
      });
    });

    root.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.preset;
        saveAndRender(cfg.preset(id, state));
        showToast(`已切换预设：${btn.textContent}`);
      });
    });

    root.querySelectorAll('[data-md-color-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mdColorPreset;
        const next = clone(state);
        const currentKind = cfg.detectMdColorPreset(next.md.colors);
        if (id === 'custom') {
          if (currentKind !== 'custom' && Object.keys(next.md.customColors || {}).length) {
            next.md.colors = clone(next.md.customColors);
            saveAndRender(next);
            showToast('已恢复自定义 Markdown 配色');
          }
          return;
        }
        if (currentKind === 'custom') next.md.customColors = clone(next.md.colors);
        next.md.colors = id === 'default' ? {} : cfg.mdColorPreset(id);
        saveAndRender(next);
        showToast(`已切换 Markdown 配色：${btn.textContent.trim()}`);
      });
    });

    root.querySelectorAll('[data-width-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.widthPreset;
        const next = clone(state);
        if (val === 'full') {
          next.gemini.fullWidth = true;
          next.gemini.responseMaxWidth = 0;
        } else {
          next.gemini.fullWidth = false;
          next.gemini.chatMaxWidth = Number(val);
          next.gemini.responseMaxWidth = 0;
        }
        saveAndRender(next);
        showToast(`已切换宽度：${btn.textContent}`);
      });
    });

    root.querySelectorAll('[data-code-width-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.codeWidthPreset;
        const next = clone(state);
        if (val === 'full') {
          next.gemini.codeBlockFullWidth = true;
        } else {
          next.gemini.codeBlockFullWidth = false;
          next.gemini.codeBlockWidth = Number(val);
        }
        saveAndRender(next);
        showToast(`已切换代码块宽度：${btn.textContent}`);
      });
    });

    root.querySelectorAll('[data-code-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.codePreset;
        const next = clone(state);
        const keys = ['codeBlockBg', 'codeBlockText', 'codeBanner', 'comment'];
        if (id === 'reset') {
          for (const k of keys) delete next.md.colors[k];
          saveAndRender(next);
          showToast('已恢复代码块默认配色');
          return;
        }
        const found = (cfg.CODE_BLOCK_PRESETS || []).find(item => item.id === id);
        if (!found) return;
        for (const k of keys) {
          if (found.colors[k]) next.md.colors[k] = clone(found.colors[k]);
        }
        if (cfg.detectMdColorPreset(next.md.colors) === 'custom') {
          next.md.customColors = clone(next.md.colors);
        }
        saveAndRender(next);
        showToast(`已应用代码块配色：${found.label}`);
      });
    });

    root.querySelectorAll('[data-family-select]').forEach(sel => {
      sel.addEventListener('change', () => setPath(sel.dataset.familySelect, sel.value, false));
    });

    root.querySelectorAll('[data-family-input]').forEach(inp => {
      inp.addEventListener('change', () => setPath(inp.dataset.familyInput, cfg.cleanFamily(inp.value), false));
    });

    root.querySelectorAll('[data-select]').forEach(sel => {
      sel.addEventListener('change', () => setPath(sel.dataset.select, sel.value, false));
    });

    root.querySelectorAll('[data-flag]').forEach(chk => {
      chk.addEventListener('change', () => setPath(chk.dataset.flag, chk.checked, false));
    });

    root.querySelectorAll('[data-weight]').forEach(sel => {
      sel.addEventListener('change', () => {
        saveAndRender({ ...state, weights: { ...state.weights, [sel.dataset.weight]: Number(sel.value) } });
      });
    });

    root.querySelectorAll('[data-range]').forEach(rng => {
      const handle = debounced => {
        const path = rng.dataset.range;
        const min = Number(rng.dataset.min);
        const unit = rng.dataset.unit || '';
        const zeroLabel = rng.dataset.zero || '跟随';
        let rawVal = Number(rng.value);
        if (path !== 'uiScale' && rawVal > 0 && rawVal < min) {
          rawVal = min;
          rng.value = String(min);
        }
        const badge = root.querySelector(`[data-val-for="${CSS.escape(path)}"]`);
        if (badge) {
          badge.textContent = path === 'uiScale' ? `${rawVal}%` : (rawVal ? `${rawVal}${unit}` : zeroLabel);
        }
        const storedVal = path === 'uiScale' ? rawVal / 100 : rawVal;
        if ((path === 'gemini.chatMaxWidth' || path === 'gemini.responseMaxWidth') && state.gemini.fullWidth) {
          const next = clone(state);
          next.gemini.fullWidth = false;
          next.gemini[path.split('.')[1]] = storedVal;
          if (debounced) persistDebounced(next);
          else saveAndRender(next);
        } else if (path === 'gemini.codeBlockWidth' && state.gemini.codeBlockFullWidth) {
          const next = clone(state);
          next.gemini.codeBlockFullWidth = false;
          next.gemini.codeBlockWidth = storedVal;
          if (debounced) persistDebounced(next);
          else saveAndRender(next);
        } else {
          setPath(path, storedVal, debounced);
        }
      };
      rng.addEventListener('input', () => handle(true));
      rng.addEventListener('change', () => handle(false));
    });

    root.querySelectorAll('[data-reset-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        const path = btn.dataset.resetRange;
        setPath(path, path === 'uiScale' ? 1 : 0, false);
      });
    });

    const updateColor = (spec, value, debounced) => {
      const [scope, key, mode] = spec.split(':');
      const next = clone(state);
      const bucket = scope === 'global' ? next.colors : scope === 'gemini' ? next.gemini.colors : next.md.colors;
      bucket[key] ||= {};
      bucket[key][mode] = value;
      if (scope === 'md' && cfg.detectMdColorPreset(next.md.colors) === 'custom') {
        next.md.customColors = clone(next.md.colors);
      }
      if (debounced) persistDebounced(next);
      else saveAndRender(next);
    };

    root.querySelectorAll('[data-color]').forEach(inp => {
      inp.addEventListener('input', () => {
        const hexInput = root.querySelector(`[data-hex="${CSS.escape(inp.dataset.color)}"]`);
        if (hexInput) hexInput.value = inp.value;
        updateColor(inp.dataset.color, inp.value, true);
      });
      inp.addEventListener('change', () => updateColor(inp.dataset.color, inp.value, false));
    });

    root.querySelectorAll('[data-hex]').forEach(inp => {
      inp.addEventListener('change', () => updateColor(inp.dataset.hex, inp.value.trim(), false));
    });

    root.querySelectorAll('[data-reset-color]').forEach(btn => {
      btn.addEventListener('click', () => updateColor(btn.dataset.resetColor, '', false));
    });

    root.querySelector('[data-copy-dark-to-light]')?.addEventListener('click', () => {
      const next = clone(state);
      for (const [key] of cfg.COLOR_FIELDS) {
        const darkVal = next.md.colors?.[key]?.dark || '';
        if (darkVal) {
          next.md.colors[key] ||= {};
          next.md.colors[key].light = darkVal;
        }
      }
      next.md.syncLightFromDark = true;
      saveAndRender(next);
      showToast('已将深色 Markdown 配色同步至浅色');
    });

    root.querySelector('#gfs-custom-css')?.addEventListener('input', e => {
      setPath('gemini.customCss', e.target.value, true);
    });

    const fileInput = root.querySelector('#gfs-file-input');
    root.querySelector('[data-import]')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        saveAndRender(cfg.importConfig(parsed, state));
        showToast('配置已导入并即时生效');
      } catch {
        showToast('导入失败：JSON 格式无效');
      }
      fileInput.value = '';
    });

    root.querySelector('[data-export]')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'gemini-font-studio-settings.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      showToast('已导出 JSON（兼容 AGY Font Studio）');
    });

    root.querySelector('[data-copy-css]')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(cfg.buildCss(state));
        showToast('已复制生成的 CSS');
      } catch {
        showToast('复制失败，请手动展开下方 CSS 复制');
      }
    });

    root.querySelector('[data-reset-all]')?.addEventListener('click', () => {
      saveAndRender(cfg.preset('reset', state));
      showToast('已恢复默认配置');
    });
  }

  storageApi.get(stored => {
    if (stored) {
      state = cfg.normalize(stored);
    } else {
      state = cfg.normalize(cfg.DEFAULTS);
      storageApi.set(state);
    }
    render();
  });

  storageApi.onChange(newValue => {
    const incoming = cfg.normalize(newValue);
    if (incoming.updatedAt > state.updatedAt) {
      state = incoming;
      render();
    }
  });
})();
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
      btnEl.title = 'Gemini 字体与排版 · AGY Font Studio (v1.2.6)';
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
      titleSpan.textContent = 'Gemini 字体与排版 · v1.2.6（GitHub 云端版）';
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
