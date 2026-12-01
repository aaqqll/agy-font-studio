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
  updatedAt: 0,
  textFamily: STACK.anthropicSans,
  codeFamily: STACK.anthropicMono,
  terminalFamily: STACK.anthropicMono,
  textSize: 0,
  codeSize: 0,
  terminalSize: 0,
  uiScale: 1,
  lineHeight: 0,
  weights: { base: 400, strong: 600, heading: 700 },
  colors: {},
  md: {
    family: STACK.anthropicSerif,
    codeFamily: STACK.anthropicMono,
    commentFamily: STACK.sarasa,
    cjkFamily: STACK.sarasa,
    sizes: {},
    lineHeight: 0,
    headingLineHeight: 0,
    codeLineHeight: 0,
    colors: {}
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
  ['table', '表格', 9, 24], ['code', '行内代码', 8, 24], ['codeBlock', '代码块', 8, 24]
];

export const COLOR_FIELDS = [
  ['text', '正文'], ['secondary', '次级文字'], ['heading', '标题'], ['strong', '强调文字'],
  ['link', '链接'], ['marker', '列表标记'], ['inlineCode', '行内代码文字'], ['inlineCodeBg', '行内代码底色'],
  ['codeBlockBg', '代码块底色'], ['codeBlockText', '代码块文字'], ['comment', '代码注释'],
  ['tableBorder', '表格边线'], ['quote', '引用边线'], ['rule', '分隔线']
];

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
  out.updatedAt = integer(raw.updatedAt, 0, Number.MAX_SAFE_INTEGER, 0);
  for (const key of ['textFamily', 'codeFamily', 'terminalFamily']) if (typeof raw[key] === 'string') out[key] = cleanFamily(raw[key]);
  out.textSize = integer(raw.textSize, 0, 32, 0);
  out.codeSize = integer(raw.codeSize, 0, 24, 0);
  out.terminalSize = integer(raw.terminalSize, 0, 28, 0);
  out.uiScale = Math.round(number(raw.uiScale, 0.85, 1.3, 1) * 100) / 100;
  out.lineHeight = Math.round(number(raw.lineHeight, 0, 2.4, 0) * 100) / 100;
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
  const sizes = object(md.sizes);
  for (const [suffix, , min, max] of MD_SIZES) {
    const size = integer(sizes[suffix], 0, max, 0);
    if (size >= min) out.md.sizes[suffix] = size;
  }
  out.md.colors = normalizeColors(md.colors, COLOR_FIELDS.map(row => row[0]));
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
const CODE_ROOT = `:is(${MD_ROOT} pre,${MD_ROOT} code,.md-code-block,[data-testid="agent-response"] pre,[data-testid="agent-response"] code)`;
const INLINE_CODE = `:is(${MD_ROOT} :not(pre)>code,[data-testid="agent-response"] :not(pre)>code)`;
const ICON_EXCLUDE = ':not(.codicon,.codicon *,.google-symbols,.google-symbols *,[class*="material-symbols"],[class*="material-symbols"] *,.xterm,.xterm *)';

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
    scoped(`:is(.md-code-block,[data-testid="agent-response"] pre,${MD_ROOT} pre)`, 'background-color', value('codeBlockBg')),
    scoped(`:is(.md-code-block,[data-testid="agent-response"] pre,${MD_ROOT} pre)`, 'color', value('codeBlockText')),
    scoped(`:is(.md-code-block,[data-testid="agent-response"] pre,${MD_ROOT} pre) :is(.hljs-comment,.token.comment,span[style*="--shiki-token-comment"])`, 'color', value('comment')),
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
  if (state.terminalFamily) rules.push(`html:root body :is(.xterm,.xterm *,[class*="terminal"],[class*="terminal"] *){font-family:${state.terminalFamily},ui-monospace,monospace!important;}`);
  if (state.terminalSize) rules.push(`html:root body :is(.xterm,.xterm *){font-size:${state.terminalSize}px!important;}`);
  if (state.uiScale !== 1) body.push(declaration('zoom', String(state.uiScale)));
  body.push(declaration('--agy-fw-normal', String(state.weights.base)), declaration('--agy-fw-semibold', String(state.weights.strong)), declaration('--agy-fw-bold', String(state.weights.heading)));
  body.push(colorDeclarations(state.colors, 'light'));
  if (body.length) rules.push(`html:root body{${body.join('')}}`);
  const darkBody = colorDeclarations(state.colors, 'dark');
  if (darkBody) rules.push(`html:root body:is(.dark,.dark-theme,.theme-dark){${darkBody}}`);
  if (state.colors.secondary?.light) rules.push(`html:root body :is(.text-muted-foreground,[class*="muted-foreground"]){color:${state.colors.secondary.light}!important;}`);
  if (state.colors.secondary?.dark) rules.push(`html:root body:is(.dark,.dark-theme,.theme-dark) :is(.text-muted-foreground,[class*="muted-foreground"]){color:${state.colors.secondary.dark}!important;}`);

  if (state.textSize) rules.push(`html:root body ${MD_ROOT} :is(p,li,blockquote){font-size:${state.textSize}px!important;}`);
  if (state.codeSize) rules.push(`html:root body ${CODE_ROOT}{font-size:${state.codeSize}px!important;}`);
  if (state.lineHeight) rules.push(`html:root body ${MD_ROOT} :is(p,li,blockquote){line-height:${state.lineHeight}!important;}`);
  rules.push(`html:root body ${MD_ROOT}{--agy-fs-weight-base:${state.weights.base};--agy-fs-weight-strong:${state.weights.strong};--agy-fs-weight-heading:${state.weights.heading};font-weight:${state.weights.base}!important;}`);
  rules.push(`html:root body ${MD_ROOT} :is(strong,b){font-weight:${state.weights.strong}!important;}`);
  rules.push(`html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6){font-weight:${state.weights.heading}!important;}`);

  const md = state.md;
  if (md.family) rules.push(`html:root body ${MD_ROOT}{font-family:${md.family}!important;font-variation-settings:normal!important;}`);
  const sizes = md.sizes;
  const applySize = (selector, value) => { if (value) rules.push(`html:root body ${selector}{font-size:${value}px!important;}`); };
  applySize(`${MD_ROOT} :is(p,li,blockquote)`, sizes.base);
  for (const h of ['h1', 'h2', 'h3', 'h4']) applySize(`${MD_ROOT} ${h}`, sizes[h]);
  applySize(`${MD_ROOT} :is(small,.text-sm,.text-xs)`, sizes.small);
  applySize(`${MD_ROOT} :is(table,th,td)`, sizes.table);
  applySize(INLINE_CODE, sizes.code);
  applySize(`:is(.md-code-block,[data-testid="agent-response"] pre,${MD_ROOT} pre,${MD_ROOT} pre code)`, sizes.codeBlock);
  if (md.lineHeight) rules.push(`html:root body ${MD_ROOT} :is(p,li,blockquote){line-height:${md.lineHeight}!important;}`);
  if (md.headingLineHeight) rules.push(`html:root body ${MD_ROOT} :is(h1,h2,h3,h4,h5,h6){line-height:${md.headingLineHeight}!important;}`);
  if (md.codeLineHeight) rules.push(`html:root body :is(.md-code-block,[data-testid="agent-response"] pre,${MD_ROOT} pre){line-height:${md.codeLineHeight}!important;}`);
  if (md.codeFamily) rules.push(`html:root body ${CODE_ROOT}{font-family:${md.codeFamily}!important;font-variation-settings:normal!important;}`);
  if (md.commentFamily) rules.push(`html:root body :is([data-testid="agent-response"],${MD_ROOT},.md-code-block) :is(.hljs-comment,.token.comment,span[style*="--shiki-token-comment"]){font-family:${md.commentFamily}!important;font-variation-settings:normal!important;}`);
  if (md.cjkFamily) {
    const family = firstFamily(md.cjkFamily) || 'Sarasa Mono SC';
    rules.push(`@font-face{font-family:'agy-font-studio-cjk';src:local('${family.replace(/'/g, '')}');unicode-range:${CJK_RANGE};font-display:swap;}`);
    rules.push(`html:root body ${CODE_ROOT}{font-family:'agy-font-studio-cjk',${md.codeFamily || state.codeFamily || 'var(--font-mono,ui-monospace,monospace)'}!important;}`);
  }
  rules.push(mdColorCss(md.colors, false), mdColorCss(md.colors, true));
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
