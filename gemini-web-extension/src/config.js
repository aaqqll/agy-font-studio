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
