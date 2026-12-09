export const STORAGE_KEY = 'agy-font-studio.v1';

export const STACK = {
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

export const DEFAULTS = {
  version: 1,
  enabled: true,
  longSessionOptimize: true,
  updatedAt: 0,
  textFamily: STACK.anthropicSans,
  codeFamily: STACK.anthropicMono,
  terminalFamily: STACK.anthropicMono,
  textSize: 0,
  codeSize: 0,
  terminalSize: 0,
  uiScale: 1,
  lineHeight: 0,
  paragraphSpacing: 0,
  contentMaxWidth: 0,
  contentFullWidth: false,
  weights: { base: 400, strong: 600, heading: 700 },
  colors: {},
  md: {
    family: STACK.anthropicSerif,
    codeFamily: STACK.anthropicMono,
    commentFamily: STACK.sarasa,
    cjkFamily: STACK.sarasa,
    sizes: {},
    lineHeight: 0,
    paragraphSpacing: 0,
    headingLineHeight: 0,
    codeLineHeight: 0,
    colors: {},
    customColors: {}
  },
  ui: {
    enabled: true,
    fontSize: 13,
    lineHeight: 18,
    itemHeight: 30,
    fontWeight: 500,
    sectionHeaderSize: 11.5,
    tightSpacing: true,
    compactSync: true
  }
};

export const FONT_CHOICES = [
  ['', '跟随 Antigravity'],
  [STACK.anthropicSans, 'Anthropic Sans'],
  [STACK.anthropicSerif, 'Anthropic Serif'],
  [STACK.system, '系统无衬线'],
  [STACK.sansCN, '思源黑体 / Noto Sans SC'],
  [STACK.serifCN, '思源宋体 / Noto Serif SC'],
  [STACK.kai, '霞鹜文楷'],
  [STACK.mono, '系统等宽'],
  [STACK.monoCN, '中文等宽'],
  [STACK.sarasa, '更纱黑体 Sarasa Mono SC']
];

export const MD_SIZES = [
  ['base', '正文', 10, 32], ['h1', '一级标题', 14, 44], ['h2', '二级标题', 13, 40],
  ['h3', '三级标题', 12, 36], ['h4', '四级标题', 11, 32], ['small', '辅助文字', 9, 24],
  ['table', '表格', 9, 24], ['code', '行内代码', 8, 24], ['codeBlock', '代码块', 8, 28]
];

export const COLOR_FIELDS = [
  ['text', '正文'], ['secondary', '次级文字'], ['heading', '标题'], ['strong', '强调文字'],
  ['link', '链接'], ['marker', '列表标记'], ['inlineCode', '行内代码文字'], ['inlineCodeBg', '行内代码底色'],
  ['codeBlockBg', '代码块底色'], ['codeBlockText', '代码块文字'], ['comment', '代码注释'],
  ['tableBorder', '表格边线'], ['quote', '引用边线'], ['rule', '分隔线']
];

const MD_COLOR_KEYS = COLOR_FIELDS.map(row => row[0]);
const pair = (light, dark) => ({ light, dark });

export const MD_COLOR_PRESETS = [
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
      codeBlockBg: pair('#f2e5bc', '#282828'),
      codeBlockText: pair('#3c3836', '#ebdbb2'),
      comment: pair('#7c6f64', '#928374'),
      tableBorder: pair('#d5c4a1', '#504945'),
      quote: pair('#b57614', '#d79921'),
      rule: pair('#d5c4a1', '#504945')
    }
  }
];

export function mdColorPreset(id) {
  const found = MD_COLOR_PRESETS.find(item => item.id === id);
  return found ? normalizeColors(found.colors, MD_COLOR_KEYS) : {};
}

export function detectMdColorPreset(colors) {
  const current = normalizeColors(colors, MD_COLOR_KEYS);
  if (!Object.keys(current).length) return 'default';
  const currentJson = JSON.stringify(current);
  for (const item of MD_COLOR_PRESETS) {
    if (JSON.stringify(normalizeColors(item.colors, MD_COLOR_KEYS)) === currentJson) return item.id;
  }
  return 'custom';
}

const CJK_RANGE = 'U+2E80-2EFF,U+3000-303F,U+3040-30FF,U+3400-4DBF,U+4E00-9FFF,U+F900-FAFF,U+FE30-FE4F,U+FF00-FFEF,U+20000-2FFFF';
const clone = value => JSON.parse(JSON.stringify(value));
const object = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};

export function cleanFamily(value) {
  return String(value || '').replace(/[;{}<>\\\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 400);
}
export function firstFamily(stack) {
  const match = /'([^']+)'|"([^"]+)"|^\s*([^,]+)/.exec(String(stack || ''));
  return String(match?.[1] || match?.[2] || match?.[3] || '').trim();
}
function number(value, min, max, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}
function integer(value, min, max, fallback) { return Math.round(number(value, min, max, fallback)); }
function halfStep(value, min, max, fallback) { return Math.round(number(value, min, max, fallback) * 2) / 2; }
function uiWeight(value, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  if (n <= 450) return 400;
  if (n <= 550) return 500;
  return 600;
}
function hex(value) {
  const text = String(value || '').trim();
  if (/^#[0-9a-f]{6}$/i.test(text)) return text.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(text)) return '#' + text.slice(1).split('').map(c => c + c).join('').toLowerCase();
  return '';
}
function normalizeColors(raw, fields) {
  const result = {};
  for (const key of fields) {
    const entry = object(object(raw)[key]);
    const light = hex(entry.light), dark = hex(entry.dark);
    if (light || dark) result[key] = { light, dark };
  }
  return result;
}

export function normalize(raw) {
  raw = object(raw);
  const out = clone(DEFAULTS);
  out.enabled = raw.enabled !== false;
  out.longSessionOptimize = raw.longSessionOptimize !== false;
  out.updatedAt = integer(raw.updatedAt, 0, Number.MAX_SAFE_INTEGER, 0);
  for (const key of ['textFamily', 'codeFamily', 'terminalFamily']) if (typeof raw[key] === 'string') out[key] = cleanFamily(raw[key]);
  out.textSize = integer(raw.textSize, 0, 32, 0);
  out.codeSize = integer(raw.codeSize, 0, 24, 0);
  out.terminalSize = integer(raw.terminalSize, 0, 28, 0);
  out.uiScale = Math.round(number(raw.uiScale, 0.85, 1.3, 1) * 100) / 100;
  out.lineHeight = Math.round(number(raw.lineHeight, 0, 2.4, 0) * 100) / 100;
  const rawPara = integer(raw.paragraphSpacing, 0, 36, 0);
  out.paragraphSpacing = rawPara > 0 ? Math.max(4, rawPara) : 0;
  const rawWidth = integer(raw.contentMaxWidth, 0, 2400, 0);
  out.contentMaxWidth = rawWidth > 0 ? Math.max(480, rawWidth) : 0;
  out.contentFullWidth = Boolean(raw.contentFullWidth);
  const weights = object(raw.weights);
  out.weights = {
    base: integer(weights.base, 100, 900, 400),
    strong: integer(weights.strong, 100, 900, 600),
    heading: integer(weights.heading, 100, 900, 700)
  };
  out.colors = normalizeColors(raw.colors, ['text', 'secondary', 'link']);
  const md = object(raw.md);
  for (const key of ['family', 'codeFamily', 'commentFamily', 'cjkFamily']) {
    out.md[key] = typeof md[key] === 'string' ? cleanFamily(md[key]) : DEFAULTS.md[key];
  }
  for (const key of ['lineHeight', 'headingLineHeight', 'codeLineHeight']) {
    out.md[key] = Math.round(number(md[key], 0, 2.4, 0) * 100) / 100;
  }
  const mdPara = integer(md.paragraphSpacing, 0, 36, 0);
  out.md.paragraphSpacing = mdPara > 0 ? Math.max(4, mdPara) : 0;
  const sizes = object(md.sizes);
  for (const [suffix, , min, max] of MD_SIZES) {
    const size = integer(sizes[suffix], 0, max, 0);
    if (size >= min) out.md.sizes[suffix] = size;
  }
  out.md.colors = normalizeColors(md.colors, MD_COLOR_KEYS);
  out.md.customColors = normalizeColors(md.customColors, MD_COLOR_KEYS);
  const ui = object(raw.ui);
  out.ui = {
    enabled: ui.enabled !== false,
    fontSize: halfStep(ui.fontSize, 11, 18, DEFAULTS.ui.fontSize),
    lineHeight: halfStep(ui.lineHeight, 14, 28, DEFAULTS.ui.lineHeight),
    itemHeight: integer(ui.itemHeight, 22, 40, DEFAULTS.ui.itemHeight),
    fontWeight: uiWeight(ui.fontWeight, DEFAULTS.ui.fontWeight),
    sectionHeaderSize: halfStep(ui.sectionHeaderSize, 10, 16, DEFAULTS.ui.sectionHeaderSize),
    tightSpacing: ui.tightSpacing !== false,
    compactSync: ui.compactSync !== false
  };
  return out;
}

function declaration(name, value) { return value ? `${name}:${value}!important;` : ''; }
function size(value) { return value ? `${value}px` : ''; }
function colorValue(entry, mode) { return entry?.[mode] || ''; }
function colorDeclarations(colors, mode) {
  const text = colorValue(colors.text, mode);
  const secondary = colorValue(colors.secondary, mode);
  const link = colorValue(colors.link, mode);
  return declaration('--foreground', text) + declaration('--agy-fs-secondary', secondary) + declaration('--primary', link);
}

const MD_ROOT = ':is([data-markdown-root],[data-testid="agent-response"] .markdown-body,[data-testid="agent-response"] .prose)';
const USER_AND_INPUT = ':is([data-testid="user-message-content"],[data-testid="user-message-content"] > div,[data-chat-mention-drop-target] [data-lexical-editor="true"],[data-chat-mention-drop-target] [data-lexical-editor="true"] :is(p,span,li),[data-lexical-editor="true"],[data-lexical-editor="true"] :is(p,span,li),[data-lexical-placeholder="true"],[data-lexical-placeholder="true"]::before)';
const CODE_ROOT = `:is(${MD_ROOT} pre,${MD_ROOT} code,.md-code-block,.md-code-surface .code-block,.md-code-surface .code-block .code-line,${MD_ROOT} .code-block,${MD_ROOT} .code-block .code-line,[data-testid="agent-response"] pre,[data-testid="agent-response"] code,[data-testid="agent-response"] .code-block,[data-testid="agent-response"] .code-block .code-line)`;
const CODE_BLOCK_TEXT = `:is(.md-code-block pre,.md-code-block code,.md-code-block code span,.md-code-surface .code-block,.md-code-surface .code-block .code-line,.md-code-surface .code-block .code-line span,${MD_ROOT} .code-block,${MD_ROOT} .code-block .code-line,${MD_ROOT} .code-block .code-line span,[data-testid="agent-response"] .code-block,[data-testid="agent-response"] .code-block .code-line,[data-testid="agent-response"] .code-block .code-line span,[data-testid="agent-response"] pre,[data-testid="agent-response"] pre code,[data-testid="agent-response"] pre code span,${MD_ROOT} pre,${MD_ROOT} pre code,${MD_ROOT} pre code span,.shiki,.shiki code,.shiki code span)`;
const CODE_BLOCK_LINES = `:is(.md-code-block,.md-code-surface .code-block,.md-code-surface .code-block .code-line,${MD_ROOT} .code-block,${MD_ROOT} .code-block .code-line,[data-testid="agent-response"] .code-block,[data-testid="agent-response"] .code-block .code-line,[data-testid="agent-response"] pre,${MD_ROOT} pre)`;
const INLINE_CODE = `:is(${MD_ROOT} :not(pre)>code,[data-testid="agent-response"] :not(pre)>code)`;
const ICON_EXCLUDE = ':not(.codicon,.codicon *,.google-symbols,.google-symbols *,.material-symbols-outlined,.material-symbols-outlined *,.material-symbols-rounded,.material-symbols-rounded *,.material-symbols-sharp,.material-symbols-sharp *,.xterm,.xterm *)';

const UI_HOST = 'html:root:root:root';
const UI_EXPANDED = `${UI_HOST}:not([data-ag-cs-sidebar-collapsed="1"])`;
const UI_COMPACT = `${UI_HOST}[data-ag-cs-sidebar-compact="on"]`;
const UI_COMPACT_EXPANDED = `${UI_COMPACT}:not([data-ag-cs-sidebar-collapsed="1"])`;
const UI_SIDEBAR_ITEMS = [
  '[data-testid="new-conversation-button"]',
  '[data-testid="automations-button"]',
  '[data-testid="sidebar-split"] > div:first-child a[href="/customizations"]',
  '[data-testid="sidebar-split"] > div:first-child a[href="/plugins"]',
  '[data-testid="sidebar-navigation-items"] > a',
  '[data-testid="sidebar-navigation-items"] > button',
  '[data-testid="sidebar-navigation-items"] > div > a',
  '[data-testid="sidebar-navigation-items"] > div > button',
  '[data-testid="sidebar-navigation-items"] > span > a',
  '[data-testid="sidebar-navigation-items"] > span > button',
  '[data-testid="agy-management-trigger"]',
  '[data-testid="sidebar-navigation-items"] .ag-cs-sb-more-btn',
  '[data-testid="plugin-sidebar-sortable-item"] > a',
  '[data-testid="plugin-sidebar-sortable-item"] > button',
  '[data-testid="plugin-sidebar-mcp-app-item"]',
  '[data-testid="plugins-section"] > a',
  '[data-testid="plugins-section"] > button',
  '[data-testid="plugins-section"] > div > a',
  '[data-testid="plugins-section"] > div > button',
  '[data-testid="settings-button"]'
].join(',');
const UI_SIDEBAR_TEXT_HOSTS = [
  '[data-testid="new-conversation-button"]',
  '[data-testid="automations-button"]',
  '[data-testid="sidebar-split"] > div:first-child a[href="/customizations"]',
  '[data-testid="sidebar-split"] > div:first-child a[href="/plugins"]',
  '[data-testid="sidebar-navigation-items"] > a',
  '[data-testid="sidebar-navigation-items"] > button',
  '[data-testid="sidebar-navigation-items"] > div > a',
  '[data-testid="sidebar-navigation-items"] > div > button',
  '[data-testid="sidebar-navigation-items"] > span > a',
  '[data-testid="sidebar-navigation-items"] > span > button',
  '[data-testid="agy-management-trigger"]',
  '[data-testid="sidebar-navigation-items"] .ag-cs-sb-more-btn',
  '[data-testid="plugin-sidebar-sortable-item"]',
  '[data-testid="plugin-sidebar-mcp-app-item"]',
  '[data-testid="plugins-section"] > a',
  '[data-testid="plugins-section"] > button',
  '[data-testid="plugins-section"] > div > a',
  '[data-testid="plugins-section"] > div > button',
  '[data-testid="settings-button"]'
].join(',');

function uiChromeCss(ui) {
  if (!ui?.enabled) return '';
  const padY = Math.max(1, Math.min(4, Math.floor((ui.itemHeight - ui.lineHeight) / 2)));
  const headerLh = Math.round((ui.sectionHeaderSize * 4 / 3) * 100) / 100;
  const out = [
    `${UI_HOST} body [data-testid="title-menu-bar-item"]{--font-weight-normal:${ui.fontWeight}!important;font-family:var(--font-sans)!important;font-size:${ui.fontSize}px!important;line-height:${ui.lineHeight}px!important;font-weight:${ui.fontWeight}!important;}`
  ];
  if (ui.tightSpacing) {
    out.push(
      `${UI_EXPANDED} body :is([data-testid="sidebar-navigation-items"],[data-testid="plugins-section"],[data-testid="sidebar-navigation-items"] .ag-cs-sb-more-wrap){gap:1px!important;}`,
      `${UI_EXPANDED} body [data-testid="sidebar-navigation-items"] .ag-cs-sb-more-wrap{margin-top:0!important;}`
    );
  }
  out.push(
    `${UI_EXPANDED} body :is(${UI_SIDEBAR_ITEMS}){height:${ui.itemHeight}px!important;min-height:${ui.itemHeight}px!important;padding-top:${padY}px!important;padding-bottom:${padY}px!important;padding-right:8px!important;font-family:var(--font-sans)!important;font-size:${ui.fontSize}px!important;line-height:${ui.lineHeight}px!important;font-weight:${ui.fontWeight}!important;border-radius:var(--ag-cs-r-md,6px)!important;}`,
    `${UI_EXPANDED} body :is(${UI_SIDEBAR_TEXT_HOSTS}) :is(span,p,div):not(kbd):not(kbd *):not([data-testid="agy-sidebar-update-badge"]){font-family:var(--font-sans)!important;font-size:${ui.fontSize}px!important;line-height:${ui.lineHeight}px!important;font-weight:${ui.fontWeight}!important;}`,
    `${UI_HOST} body :is([data-testid="conversation-row-sidebar"],[data-testid="conversation-row-sidebar"] .truncate){font-family:var(--font-sans)!important;font-size:${ui.fontSize}px!important;line-height:${ui.lineHeight}px!important;font-weight:${ui.fontWeight}!important;}`,
    `${UI_HOST} body :is(button[data-testid="project-header"],button[data-testid="project-header"] :is(span,.truncate)){font-family:var(--font-sans)!important;font-size:${ui.fontSize}px!important;line-height:${ui.lineHeight}px!important;font-weight:${ui.fontWeight}!important;}`,
    `${UI_EXPANDED} body :is(${UI_SIDEBAR_ITEMS}):not([data-ag-sb-more-item="1"]){padding-left:8px!important;}`,
    `${UI_EXPANDED} body [data-testid="sidebar-navigation-items"] > span[data-ag-sb-more-item="1"] > :is(a,button,[data-testid="agy-management-trigger"]):not(#_){padding-left:0!important;}`,
    `${UI_HOST} body [data-testid="plugins-section-header"]{opacity:1!important;color:color-mix(in srgb,var(--foreground) 72%,#0000)!important;}`,
    `${UI_HOST} body [data-testid="plugins-section-header"] :is(h2,h2 button){font-family:var(--font-sans)!important;font-size:${ui.sectionHeaderSize}px!important;line-height:${headerLh}px!important;font-weight:600!important;letter-spacing:0.02em!important;text-transform:none!important;color:color-mix(in srgb,var(--foreground) 74%,#0000)!important;opacity:1!important;transition:color 0.14s ease!important;}`,
    `${UI_HOST} body [data-testid="plugins-section-header"] h2 button:hover{color:var(--foreground)!important;}`
  );
  if (ui.tightSpacing) {
    out.push(
      `${UI_EXPANDED} body [data-testid="sidebar-split"] > div:first-child .bg-sidebar > div.mt-3.h-px{margin-top:6px!important;}`,
      `${UI_EXPANDED} body [data-testid="sidebar-split"] > div:first-child .bg-sidebar > div.overflow-y-auto.py-3{padding-top:8px!important;padding-bottom:8px!important;gap:12px!important;}`
    );
  }
  if (ui.compactSync) {
    const compactSize = Math.round(Math.max(11, ui.fontSize - 0.5) * 2) / 2;
    const compactLh = Math.round(Math.max(14, Math.min(ui.lineHeight - 2, Math.max(16, Math.ceil(compactSize + 3.5)))) * 2) / 2;
    const compactItemH = Math.max(22, Math.min(ui.itemHeight - 6, Math.max(24, Math.round(compactLh + 8))));
    out.push(
      `${UI_COMPACT} body [data-testid="title-menu-bar-item"]{font-size:${compactSize}px!important;line-height:${compactLh}px!important;}`,
      `${UI_COMPACT_EXPANDED} body :is(${UI_SIDEBAR_ITEMS}){height:${compactItemH}px!important;min-height:${compactItemH}px!important;padding-top:1.5px!important;padding-bottom:1.5px!important;font-size:${compactSize}px!important;line-height:${compactLh}px!important;}`,
      `${UI_COMPACT_EXPANDED} body :is(${UI_SIDEBAR_TEXT_HOSTS},button[data-testid="project-header"]) :is(span,p,div,.truncate):not(kbd):not(kbd *):not([data-testid="agy-sidebar-update-badge"]),${UI_COMPACT} body :is([data-testid="conversation-row-sidebar"],[data-testid="conversation-row-sidebar"] .truncate,button[data-testid="project-header"]){font-size:${compactSize}px!important;line-height:${compactLh}px!important;}`,
      `${UI_COMPACT} body [data-testid="plugins-section-header"]{min-height:20px!important;padding-top:2px!important;padding-bottom:1px!important;}`
    );
    if (ui.tightSpacing) {
      out.push(
        `${UI_COMPACT_EXPANDED} body [data-testid="sidebar-split"] > div:first-child .bg-sidebar > div.mt-3.h-px{margin-top:4px!important;}`,
        `${UI_COMPACT_EXPANDED} body [data-testid="sidebar-split"] > div:first-child .bg-sidebar > div.overflow-y-auto.py-3{padding-top:6px!important;padding-bottom:6px!important;gap:8px!important;}`
      );
    }
  }
  return out.join('\n');
}

function mdColorCss(colors, dark = false) {
  const prefix = dark ? 'html:root body:is(.dark,.dark-theme,.theme-dark) ' : 'html:root body ';
  const value = key => colorValue(colors[key], dark ? 'dark' : 'light');
  const scoped = (selector, prop, color) => color ? `${prefix}${selector}{${prop}:${color}!important;}` : '';
  const vars = declaration('--shiki-background', value('codeBlockBg')) + declaration('--shiki-foreground', value('codeBlockText')) + declaration('--shiki-token-comment', value('comment'));
  return (vars ? `${prefix.trim()}{${vars}}` : '') + [
    scoped(MD_ROOT, 'color', value('text')),
    scoped(`${MD_ROOT} :is(h1,h2,h3,h4,h5,h6)`, 'color', value('heading')),
    scoped(`${MD_ROOT} :is(strong,b)`, 'color', value('strong')),
    scoped(`${MD_ROOT} a`, 'color', value('link')),
    scoped(`${MD_ROOT} li::marker`, 'color', value('marker')),
    scoped(INLINE_CODE, 'color', value('inlineCode')),
    scoped(INLINE_CODE, 'background-color', value('inlineCodeBg')),
    scoped(`:is(.md-code-block,.md-code-surface,[data-testid="agent-response"] pre,${MD_ROOT} pre)`, 'background-color', value('codeBlockBg')),
    scoped(`:is(.md-code-block,.md-code-surface .code-block,.md-code-surface .code-block .code-line,[data-testid="agent-response"] pre,${MD_ROOT} pre)`, 'color', value('codeBlockText')),
    scoped(`:is(.md-code-block,.md-code-surface,.code-block,[data-testid="agent-response"] pre,${MD_ROOT} pre) :is(.hljs-comment,.token.comment,span[style*="--shiki-token-comment"])`, 'color', value('comment')),
    scoped(`${MD_ROOT} :is(th,td)`, 'border-bottom-color', value('tableBorder')),
    scoped(`${MD_ROOT} blockquote`, 'border-left-color', value('quote')),
    scoped(`${MD_ROOT} hr`, 'background-color', value('rule'))
  ].join('');
}

export function buildCss(raw) {
  const state = normalize(raw);
  if (!state.enabled) return '';
  const rules = [];
  const body = [];
  if (state.textFamily) {
    body.push(declaration('--font-sans', `${state.textFamily},system-ui,sans-serif`), declaration('font-family', `${state.textFamily},system-ui,sans-serif`));
    rules.push(`html:root body :is(button,input,textarea,select,[contenteditable=true])${ICON_EXCLUDE}{font-family:${state.textFamily},system-ui,sans-serif!important;font-variation-settings:normal!important;}`);
  }
  if (state.codeFamily) body.push(declaration('--font-mono', state.codeFamily), declaration('--editor-font-family', state.codeFamily), declaration('--vscode-editor-font-family', state.codeFamily));
  if (state.terminalFamily) rules.push(`html:root body :is(.xterm,.xterm *){font-family:${state.terminalFamily},ui-monospace,monospace!important;}`);
  if (state.terminalSize) rules.push(`html:root body :is(.xterm,.xterm *){font-size:${state.terminalSize}px!important;}`);
  if (state.uiScale !== 1) body.push(declaration('zoom', String(state.uiScale)));
  body.push(declaration('--agy-fw-normal', String(state.weights.base)), declaration('--agy-fw-semibold', String(state.weights.strong)), declaration('--agy-fw-bold', String(state.weights.heading)));
  body.push(colorDeclarations(state.colors, 'light'));
  if (body.length) rules.push(`html:root body{${body.join('')}}`);
  const darkBody = colorDeclarations(state.colors, 'dark');
  if (darkBody) rules.push(`html:root body:is(.dark,.dark-theme,.theme-dark){${darkBody}}`);
  if (state.colors.secondary?.light) rules.push(`html:root body .text-muted-foreground{color:${state.colors.secondary.light}!important;}`);
  if (state.colors.secondary?.dark) rules.push(`html:root body:is(.dark,.dark-theme,.theme-dark) .text-muted-foreground{color:${state.colors.secondary.dark}!important;}`);

  if (state.textSize) rules.push(`html:root body ${MD_ROOT} :is(p,li,blockquote){font-size:${state.textSize}px!important;}`);
  if (state.codeSize) {
    rules.push(`html:root:root:root body ${CODE_ROOT}{font-size:${state.codeSize}px!important;}`);
    rules.push(`html:root:root:root body ${CODE_BLOCK_TEXT}{font-size:${state.codeSize}px!important;}`);
    if (!state.md.codeLineHeight) rules.push(`html:root:root:root body ${CODE_BLOCK_LINES}{line-height:1.55!important;}`);
  }
  if (state.lineHeight) rules.push(`html:root:root:root body ${MD_ROOT} :is(p,li,blockquote,dd,dt){line-height:${state.lineHeight}!important;}`);
  rules.push(`html:root body ${MD_ROOT}{--agy-fs-weight-base:${state.weights.base};--agy-fs-weight-strong:${state.weights.strong};--agy-fs-weight-heading:${state.weights.heading};font-weight:${state.weights.base}!important;}`);
  rules.push(`html:root body ${MD_ROOT} :is(strong,b){font-weight:${state.weights.strong}!important;}`);
  rules.push(`html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6){font-weight:${state.weights.heading}!important;}`);

  const md = state.md;
  if (md.family) rules.push(`html:root body ${MD_ROOT}{font-family:${md.family}!important;font-variation-settings:normal!important;}`);
  const sizes = md.sizes;
  const chatBodySize = sizes.base || state.textSize;
  const chatBodyLh = md.lineHeight || state.lineHeight;
  if (chatBodySize) {
    rules.push(`html:root:root:root body ${USER_AND_INPUT}{font-size:${chatBodySize}px!important;line-height:${chatBodyLh || 1.55}!important;}`);
  } else if (chatBodyLh) {
    rules.push(`html:root:root:root body ${USER_AND_INPUT}{line-height:${chatBodyLh}!important;}`);
  }
  const applySize = (selector, value) => { if (value) rules.push(`html:root body ${selector}{font-size:${value}px!important;}`); };
  applySize(`${MD_ROOT} :is(p,li,blockquote)`, sizes.base);
  for (const h of ['h1', 'h2', 'h3', 'h4']) applySize(`${MD_ROOT} ${h}`, sizes[h]);
  applySize(`${MD_ROOT} :is(small,.text-sm,.text-xs)`, sizes.small);
  applySize(`${MD_ROOT} :is(table,th,td)`, sizes.table);
  applySize(INLINE_CODE, sizes.code);
  if (sizes.codeBlock) {
    rules.push(`html:root:root:root body ${CODE_BLOCK_TEXT}{font-size:${sizes.codeBlock}px!important;}`);
    if (!md.codeLineHeight) rules.push(`html:root:root:root body ${CODE_BLOCK_LINES}{line-height:1.55!important;}`);
  }
  if (md.lineHeight) rules.push(`html:root:root:root body ${MD_ROOT} :is(p,li,blockquote,dd,dt){line-height:${md.lineHeight}!important;}`);
  const paraGap = md.paragraphSpacing || state.paragraphSpacing;
  if (paraGap) {
    const liGap = Math.max(2, Math.round(paraGap * 0.45));
    rules.push(`html:root:root:root body ${MD_ROOT} :is(p,ul,ol,blockquote){margin-top:0!important;margin-bottom:${paraGap}px!important;}`);
    rules.push(`html:root:root:root body ${MD_ROOT} :is(p,ul,ol,blockquote):last-child{margin-bottom:0!important;}`);
    rules.push(`html:root:root:root body ${MD_ROOT} li + li{margin-top:${liGap}px!important;}`);
  }
  if (md.headingLineHeight) rules.push(`html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6){line-height:${md.headingLineHeight}!important;}`);
  if (md.codeLineHeight) rules.push(`html:root:root:root body ${CODE_BLOCK_LINES}{line-height:${md.codeLineHeight}!important;}`);
  if (md.codeFamily) rules.push(`html:root:root:root body ${CODE_ROOT}{font-family:${md.codeFamily}!important;font-variation-settings:normal!important;}`);
  if (md.commentFamily) rules.push(`html:root body :is([data-testid="agent-response"],${MD_ROOT},.md-code-block,.md-code-surface,.code-block) :is(.hljs-comment,.token.comment,span[style*="--shiki-token-comment"]){font-family:${md.commentFamily}!important;font-variation-settings:normal!important;}`);
  if (md.cjkFamily) {
    const family = firstFamily(md.cjkFamily) || 'Sarasa Mono SC';
    rules.push(`@font-face{font-family:'agy-font-studio-cjk';src:local('${family.replace(/'/g, '')}');unicode-range:${CJK_RANGE};font-display:swap;}`);
    rules.push(`html:root:root:root body ${CODE_ROOT}{font-family:'agy-font-studio-cjk',${md.codeFamily || state.codeFamily || 'var(--font-mono,ui-monospace,monospace)'}!important;}`);
  }
  rules.push(mdColorCss(md.colors, false), mdColorCss(md.colors, true));
  const chrome = uiChromeCss(state.ui);
  if (chrome) rules.push(chrome);
  const chatWidthExpr = state.contentFullWidth
    ? '100%'
    : (state.contentMaxWidth ? `min(${state.contentMaxWidth}px, 100%)` : '');
  if (chatWidthExpr) {
    rules.push(`html:root:root:root body{--max-conversation-width:${chatWidthExpr}!important;}`);
    rules.push(`html:root:root:root body :is([data-testid="autoscroll-viewport"] > div.mx-auto.w-full,[data-testid="conversation-view"] > div.flex-shrink-0 > div.w-full){max-width:${chatWidthExpr}!important;}`);
  }
  if (state.longSessionOptimize) {
    rules.push('[data-testid="autoscroll-viewport"] .relative.flex.flex-col>div.flex.items-start:not(:nth-last-child(-n+3)):not([data-ag-cs-bleed="1"]){content-visibility:auto;contain-intrinsic-size:auto 420px;}');
  }
  return rules.filter(Boolean).join('\n');
}

export function preset(id) {
  const out = normalize({});
  if (id === 'native') {
    out.textFamily = ''; out.codeFamily = ''; out.terminalFamily = ''; out.md.family = ''; out.md.codeFamily = '';
  } else if (id === 'anthropic') {
    out.textFamily = STACK.anthropicSans; out.codeFamily = STACK.anthropicMono; out.terminalFamily = STACK.anthropicMono;
    out.md.family = STACK.anthropicSerif; out.md.codeFamily = STACK.anthropicMono; out.lineHeight = 1.75;
  } else if (id === 'sans') {
    out.textFamily = STACK.system; out.md.family = STACK.system;
  } else if (id === 'serif') {
    out.textFamily = STACK.serifCN; out.md.family = STACK.serifCN; out.lineHeight = 1.75;
  } else if (id === 'kai') {
    out.textFamily = STACK.kai; out.md.family = STACK.kai; out.lineHeight = 1.8;
  } else if (id === 'mono') {
    out.textFamily = STACK.monoCN; out.codeFamily = STACK.monoCN; out.md.family = STACK.monoCN; out.md.codeFamily = STACK.monoCN;
  }
  out.updatedAt = Date.now();
  return out;
}
