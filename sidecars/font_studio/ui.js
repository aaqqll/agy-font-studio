export function createFontStudioApp(root, adapter) {
  let state = normalize(adapter.getState());
  let activeTab = 'all';
  const TABS = [
    ['all', '全部'],
    ['global', '全局设置'],
    ['ui', '顶栏与侧栏'],
    ['markdown', 'Markdown 设置'],
    ['colors', '配色'],
    ['advanced', '性能与高级']
  ];
  const style = document.createElement('style');
  style.textContent = `
    :host{color-scheme:light dark;font-family:system-ui,-apple-system,'Segoe UI','Microsoft YaHei',sans-serif}
    *{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}
    .afs-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.42);display:flex;align-items:center;justify-content:center;padding:24px}
    .afs-window{width:min(920px,100%);max-height:min(880px,100%);overflow:auto;border:1px solid var(--border,rgba(128,128,128,.25));border-radius:16px;background:var(--card,#181818);color:var(--foreground,#eee);box-shadow:0 24px 80px rgba(0,0,0,.35)}
    .afs-sidecar{min-height:100vh;background:var(--background,#fafafa);color:var(--foreground,#1f2328);padding:22px}
    @media(prefers-color-scheme:dark){.afs-sidecar{background:var(--background,#141413);color:var(--foreground,#f2efe9)}.afs-sidecar .afs-sticky{background:var(--background,#141413)}}
    .afs-sidecar .afs-content{max-width:880px;margin:auto}
    .afs-content{padding:22px;padding-top:0}.afs-sticky{position:sticky;top:0;z-index:4;background:var(--card,#181818);padding:18px 0 12px;margin-bottom:14px;border-bottom:1px solid var(--border,rgba(128,128,128,.22))}
    .afs-sidecar .afs-sticky{background:var(--background,#fafafa)}
    .afs-header{display:flex;align-items:flex-start;gap:16px;margin-bottom:12px}
    .afs-tabs{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.afs-tabs::-webkit-scrollbar{display:none}
    .afs-tab{border:1px solid var(--border,rgba(128,128,128,.25));background:var(--secondary,rgba(128,128,128,.08));color:inherit;border-radius:999px;padding:5px 13px;font-size:12px;white-space:nowrap;transition:background .15s,border-color .15s,filter .15s}.afs-tab:hover{filter:brightness(1.1)}
    .afs-tab.is-active{background:var(--primary,#6d5dfc);color:var(--primary-foreground,#fff);border-color:transparent;font-weight:600}
    .afs-title{flex:1}.afs-title h1{font-size:22px;line-height:1.35;margin:0 0 5px}.afs-title p{margin:0;font-size:12px;line-height:1.6;color:var(--muted-foreground,#888)}
    .afs-close,.afs-small,.afs-chip,.afs-reset{border:1px solid var(--border,rgba(128,128,128,.25));background:var(--secondary,rgba(128,128,128,.1));color:inherit;border-radius:8px;padding:7px 11px;font-size:12px}
    .afs-close{font-size:18px;line-height:1;padding:6px 10px}.afs-primary{background:var(--primary,#6d5dfc);color:var(--primary-foreground,#fff);border-color:transparent}
    .afs-chips{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 20px}.afs-chip:hover,.afs-small:hover{filter:brightness(1.12)}
    .afs-chip{display:inline-flex;align-items:center;gap:6px}.afs-swatch{display:inline-flex;gap:2px;align-items:center}.afs-dot{width:8px;height:8px;border-radius:999px;border:1px solid rgba(128,128,128,.35)}
    .afs-color-presets{margin:0 0 14px}
    .afs-section{border-top:1px solid var(--border,rgba(128,128,128,.22));padding:18px 0}.afs-section h2{font-size:15px;margin:0 0 5px}.afs-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:5px}.afs-section-head h2{margin:0}.afs-intro{font-size:12px;color:var(--muted-foreground,#888);margin:0 0 12px;line-height:1.6}
    .afs-row{display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid color-mix(in srgb,var(--border,rgba(128,128,128,.2)) 55%,transparent)}
    .afs-label{flex:1;min-width:150px}.afs-label strong{display:block;font-size:13px;font-weight:500}.afs-label small{display:block;margin-top:3px;font-size:11px;line-height:1.5;color:var(--muted-foreground,#888)}
    .afs-control{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;max-width:62%}.afs-control input[type=text],.afs-control select{width:230px;max-width:100%;border:1px solid var(--border,rgba(128,128,128,.3));border-radius:7px;background:var(--background,#111);color:inherit;padding:7px 9px;font-size:12px}
    .afs-control input[type=range]{width:150px;accent-color:var(--primary,#6d5dfc)}.afs-value{min-width:48px;text-align:right;font-size:12px;color:var(--muted-foreground,#888)}.afs-num{width:64px;border:1px solid var(--border,rgba(128,128,128,.3));border-radius:7px;background:var(--background,#111);color:inherit;padding:5px 7px;font-size:12px;text-align:right}.afs-unit{font-size:12px;color:var(--muted-foreground,#888)}.afs-dimmed{opacity:.55}
    .afs-color{display:grid;grid-template-columns:minmax(120px,1fr) 1fr 1fr;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid color-mix(in srgb,var(--border,rgba(128,128,128,.2)) 55%,transparent)}
    .afs-color label{font-size:12px}.afs-color-control{display:flex;align-items:center;gap:6px}.afs-color-control input[type=color]{width:30px;height:28px;padding:1px;border:1px solid var(--border,#555);border-radius:6px;background:transparent}.afs-color-control input[type=text]{width:78px;border:1px solid var(--border,#555);border-radius:6px;background:var(--background,#111);color:inherit;padding:5px;font:11px ui-monospace,monospace}
    .afs-preview{border:1px solid var(--border,rgba(128,128,128,.25));border-radius:12px;padding:18px;margin:12px 0 20px;background:var(--card,var(--background,rgba(128,128,128,.05)));overflow:auto}.afs-preview h2{margin:0 0 8px}.afs-preview p{line-height:1.75}.afs-preview :not(pre)>code{padding:2px 5px;border-radius:4px;background:var(--secondary,rgba(128,128,128,.12))}.afs-preview pre{padding:12px;border-radius:8px;overflow:auto;background:var(--secondary,rgba(128,128,128,.12))}.afs-preview pre code{padding:0;border-radius:0;background:transparent}.afs-preview blockquote{margin:10px 0;padding-left:12px;border-left:3px solid var(--border,#888)}
    .afs-actions{display:flex;gap:8px;flex-wrap:wrap}.afs-css{white-space:pre-wrap;word-break:break-all;max-height:260px;overflow:auto;padding:12px;border-radius:8px;background:var(--secondary,rgba(128,128,128,.08));font:11px/1.55 ui-monospace,monospace}.afs-status{font-size:11px;color:var(--muted-foreground,#888);margin-left:8px}
    .afs-toggle{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:12px;user-select:none}.afs-toggle input[type=checkbox]{width:16px;height:16px;accent-color:var(--primary,#6d5dfc);cursor:pointer}
    @media(max-width:650px){.afs-row{align-items:flex-start;flex-direction:column}.afs-control{max-width:100%;justify-content:flex-start}.afs-control input[type=text],.afs-control select{width:min(330px,80vw)}.afs-color{grid-template-columns:1fr}.afs-backdrop{padding:0}.afs-window{max-height:100%;height:100%;border-radius:0}.afs-content{padding:16px}}
  `;
  root.textContent = '';
  root.appendChild(style);
  const page = document.createElement('div');
  root.appendChild(page);

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = value => JSON.parse(JSON.stringify(value));
  const save = next => {
    state = normalize({ ...next, updatedAt: Date.now() });
    const result = adapter.save(clone(state));
    if (result && typeof result.then === 'function') result.then(nextState => { if (nextState) { state = normalize(nextState); render(); } });
    render();
  };
  const patch = value => save({ ...state, ...value });
  const patchMd = value => save({ ...state, md: { ...state.md, ...value } });
  const patchUi = value => save({ ...state, ui: { ...state.ui, ...value } });
  const follow = value => value ? String(value) : '跟随';
  const selected = (a, b) => a === b ? ' selected' : '';

  function familyRow(label, desc, value, action, mono = false) {
    const choices = mono ? FONT_CHOICES.filter(row => !row[0] || [STACK.anthropicMono, STACK.mono, STACK.monoCN, STACK.sarasa].includes(row[0])) : FONT_CHOICES;
    const custom = value && !choices.some(row => row[0] === value);
    return `<div class="afs-row"><div class="afs-label"><strong>${label}</strong><small>${desc}</small></div><div class="afs-control"><select data-family-select="${action}">${choices.map(row => `<option value="${escapeHtml(row[0])}"${selected(value, row[0])}>${row[1]}</option>`).join('')}${custom ? `<option value="${escapeHtml(value)}" selected>自定义</option>` : ''}</select><input type="text" data-family="${action}" value="${escapeHtml(value)}" placeholder="留空 = 跟随；可输入完整字体栈"></div></div>`;
  }
  function rangeRow(label, desc, value, min, max, action, unit = 'px', step = 1) {
    return `<div class="afs-row"><div class="afs-label"><strong>${label}</strong><small>${desc}</small></div><div class="afs-control"><input type="range" min="0" max="${max}" step="${step}" value="${value}" data-range="${action}" data-min="${min}"><span class="afs-value">${value ? value + unit : '跟随'}</span><button class="afs-reset" data-reset-range="${action}">重置</button></div></div>`;
  }
  function uiRangeRow(label, desc, value, min, max, key, step = 1, unit = 'px') {
    return `<div class="afs-row"><div class="afs-label"><strong>${label}</strong><small>${desc}</small></div><div class="afs-control"><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-ui-range="${key}"><input type="number" class="afs-num" min="${min}" max="${max}" step="${step}" value="${value}" data-ui-num="${key}"><span class="afs-unit">${unit}</span><button type="button" class="afs-reset" data-reset-ui-key="${key}">重置</button></div></div>`;
  }
  function toggleRow(label, desc, checked, path) {
    return `<div class="afs-row"><div class="afs-label"><strong>${label}</strong><small>${desc}</small></div><div class="afs-control"><label class="afs-toggle"><input type="checkbox" data-toggle="${path}"${checked ? ' checked' : ''}><span>${checked ? '已开启' : '已关闭'}</span></label></div></div>`;
  }
  function weightRow(label, key) {
    return `<div class="afs-row"><div class="afs-label"><strong>${label}</strong></div><div class="afs-control"><select data-weight="${key}">${[100,200,300,400,500,600,700,800,900].map(w => `<option value="${w}"${selected(state.weights[key], w)}>${w}</option>`).join('')}</select></div></div>`;
  }
  function colorRows(colors, scope) {
    const fields = scope === 'global' ? COLOR_FIELDS.filter(row => ['text', 'secondary', 'link'].includes(row[0])) : COLOR_FIELDS;
    return `<div class="afs-color" style="border-bottom:0;font-size:11px;color:var(--muted-foreground,#888)"><span>项目</span><span>浅色模式</span><span>深色模式</span></div>` + fields.map(([key, label]) => {
      const value = colors[key] || {};
      return `<div class="afs-color"><label>${label}</label>${['light', 'dark'].map(mode => `<div class="afs-color-control"><input type="color" value="${value[mode] || (mode === 'light' ? '#333333' : '#dddddd')}" data-color="${scope}:${key}:${mode}"><input type="text" value="${value[mode] || ''}" placeholder="默认" data-hex="${scope}:${key}:${mode}"><button class="afs-reset" data-reset-color="${scope}:${key}:${mode}" title="恢复默认">↺</button></div>`).join('')}</div>`;
    }).join('');
  }

  function mdColorPresetChips() {
    const active = detectMdColorPreset(state.md.colors);
    const hasSavedCustom = Object.keys(state.md.customColors || {}).length > 0;
    const presetButtons = MD_COLOR_PRESETS.map(item => `<button class="afs-chip${active === item.id ? ' afs-primary' : ''}" data-md-color-preset="${item.id}"><span class="afs-swatch">${item.swatches.map(c => `<span class="afs-dot" style="background:${c}"></span>`).join('')}</span>${item.label}</button>`).join('');
    const defaultBtn = `<button class="afs-chip${active === 'default' ? ' afs-primary' : ''}" data-md-color-preset="default">跟随默认</button>`;
    const customTitle = hasSavedCustom ? '恢复并继续编辑我的自定义配色' : '手动微调下方颜色即进入自定义模式';
    const customBtn = `<button class="afs-chip${active === 'custom' ? ' afs-primary' : ''}" data-md-color-preset="custom" title="${customTitle}">自定义</button>`;
    return `<div class="afs-chips afs-color-presets">${presetButtons}${defaultBtn}${customBtn}</div>`;
  }

  function parseRgb(str) {
    const clean = String(str || '').trim();
    const hex6 = /^#([0-9a-f]{6})$/i.exec(clean);
    if (hex6) return [parseInt(hex6[1].slice(0, 2), 16), parseInt(hex6[1].slice(2, 4), 16), parseInt(hex6[1].slice(4, 6), 16)];
    const hex3 = /^#([0-9a-f]{3})$/i.exec(clean);
    if (hex3) return [parseInt(hex3[1][0] + hex3[1][0], 16), parseInt(hex3[1][1] + hex3[1][1], 16), parseInt(hex3[1][2] + hex3[1][2], 16)];
    const rgbMatch = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?/i.exec(clean);
    if (rgbMatch && (rgbMatch[4] === undefined || Number(rgbMatch[4]) > 0)) return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
    return null;
  }
  function isDarkTheme() {
    if (document.body?.matches?.('.dark,.dark-theme,.theme-dark') || document.documentElement?.matches?.('.dark,.dark-theme,.theme-dark,[data-theme="dark"]')) return true;
    const csRoot = globalThis.getComputedStyle?.(document.documentElement);
    const rawBg = csRoot?.getPropertyValue('--background').trim() || csRoot?.getPropertyValue('--card').trim() || '';
    const rgb = parseRgb(rawBg);
    if (rgb) return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) < 128;
    return Boolean(globalThis.matchMedia?.('(prefers-color-scheme: dark)')?.matches);
  }
  let lastDark = isDarkTheme();

  function previewHtml() {
    const md = state.md;
    const text = md.family || state.textFamily || 'system-ui,sans-serif';
    const code = md.codeFamily || state.codeFamily || 'ui-monospace,monospace';
    const size = key => md.sizes[key] || (key === 'base' ? state.textSize : key === 'codeBlock' ? state.codeSize : 0);
    const isDark = isDarkTheme();
    lastDark = isDark;
    const color = (key, fallback = 'currentColor') => (isDark ? (md.colors[key]?.dark || md.colors[key]?.light) : (md.colors[key]?.light || md.colors[key]?.dark)) || fallback;
    const pGap = md.paragraphSpacing || state.paragraphSpacing;
    const pStyle = pGap ? `margin:0 0 ${pGap}px 0` : 'margin:0 0 10px 0';
    return `<div class="afs-preview" style="font-family:${escapeHtml(text)};font-size:${size('base') || 14}px;line-height:${md.lineHeight || state.lineHeight || 1.7};color:${color('text')}"><h2 style="font-family:${escapeHtml(text)};font-size:${size('h2') || 19}px;font-weight:${state.weights.heading};color:${color('heading')}">Markdown 排版预览</h2><p style="${pStyle}">正文、<strong style="font-weight:${state.weights.strong};color:${color('strong')}">强调文字</strong>、<a href="#" onclick="return false" style="color:${color('link', '#6d5dfc')}">链接</a> 与 <code style="font-family:${escapeHtml(code)};font-size:${size('code') || 12}px;color:${color('inlineCode')};background:${color('inlineCodeBg', 'rgba(128,128,128,.12)')}">inlineCode()</code>。</p><p style="${pStyle}">第二段正文用于实时预览行间距与段间距的视觉节奏，让多段长文阅读更舒展。</p><blockquote style="border-left-color:${color('quote', '#888')}">引用文字与中文排版。</blockquote><pre style="font-family:${escapeHtml(code)};font-size:${size('codeBlock') || 12}px;line-height:${md.codeLineHeight || 1.55};background:${color('codeBlockBg', 'rgba(128,128,128,.1)')};color:${color('codeBlockText')}"><code>const 提示 = "中文"; <span style="font-family:${escapeHtml(md.commentFamily || code)};color:${color('comment', '#888')}">// 更纱黑体注释</span></code></pre></div>`;
  }

  function render(nextState, opts = {}) {
    if (nextState !== undefined) state = normalize(nextState);
    const prevWin = page.querySelector('.afs-window');
    const winScrollTop = opts.resetScroll ? 0 : (prevWin ? prevWin.scrollTop : 0);
    const winScrollLeft = opts.resetScroll ? 0 : (prevWin ? prevWin.scrollLeft : 0);
    const docScroller = !adapter.native ? (document.scrollingElement || document.documentElement) : null;
    const docScrollTop = opts.resetScroll ? 0 : (docScroller ? docScroller.scrollTop : 0);
    const prevDetailsOpen = Boolean(page.querySelector('details')?.open);
    const show = key => activeTab === 'all' || activeTab === key;
    const showFontPresets = activeTab === 'all' || activeTab === 'global' || activeTab === 'markdown';
    const showPreview = activeTab !== 'advanced' && activeTab !== 'ui';
    const tabsHtml = `<nav class="afs-tabs" role="tablist" aria-label="设置分类">${TABS.map(([id, label]) => `<button type="button" role="tab" aria-selected="${activeTab === id ? 'true' : 'false'}" class="afs-tab${activeTab === id ? ' is-active' : ''}" data-tab="${id}">${label}</button>`).join('')}</nav>`;
    const fontPresetsHtml = showFontPresets ? `<div class="afs-chips">${[['anthropic','Anthropic 衬线'],['sans','系统无衬线'],['serif','中文宋体'],['kai','霞鹜文楷'],['mono','全等宽'],['native','原生字体'],['reset','恢复插件默认']].map(row => `<button class="afs-chip${row[0] === 'reset' ? ' afs-primary' : ''}" data-preset="${row[0]}">${row[1]}</button>`).join('')}</div>` : '';
    const widthPresets = [[0, '跟随客户端'], [760, '760px'], [960, '960px'], [1200, '1200px'], [1400, '1400px'], [-1, '铺满全宽']];
    const widthChipsHtml = `<div class="afs-chips" style="margin:6px 0 4px">${widthPresets.map(([val, label]) => {
      const isAct = val === -1 ? state.contentFullWidth : (!state.contentFullWidth && state.contentMaxWidth === val);
      return `<button type="button" class="afs-chip${isAct ? ' afs-primary' : ''}" data-width-preset="${val}">${label}</button>`;
    }).join('')}</div>`;
    const globalFontsHtml = `<section class="afs-section"><h2>全局字体族</h2><p class="afs-intro">作用于 Antigravity 界面与对话；留空则保留客户端内置字体。</p>${familyRow('正文字体', '界面与普通文字', state.textFamily, 'textFamily')}${familyRow('代码字体', '行内代码、代码块和编辑器', state.codeFamily, 'codeFamily', true)}${familyRow('终端字体', '集成终端', state.terminalFamily, 'terminalFamily', true)}</section>
      <section class="afs-section"><h2>字号、字重与行高间距</h2>${rangeRow('正文字号', 'AI 输出正文；0 = 跟随客户端', state.textSize, 10, 32, 'textSize')}${rangeRow('代码字号', '行内代码与默认代码块；0 = 跟随客户端', state.codeSize, 8, 24, 'codeSize')}${rangeRow('代码块字号', '独立控制代码块字体大小（8–28px）；0 = 跟随代码字号或客户端', state.md.sizes.codeBlock || 0, 8, 28, 'md.sizes.codeBlock')}${rangeRow('终端字号', '0 = 跟随客户端', state.terminalSize, 10, 28, 'terminalSize')}${rangeRow('界面缩放', '整体界面比例，100% = 原始大小', Math.round(state.uiScale * 100), 85, 130, 'uiScale', '%')}${weightRow('常规字重', 'base')}${weightRow('强调字重', 'strong')}${weightRow('标题字重', 'heading')}${rangeRow('正文行高（行间距）', '行内多行间距倍数；0 = 跟随客户端', state.lineHeight, 1, 2.4, 'lineHeight', '', 0.05)}${rangeRow('正文段间距', '相邻段落与列表块垂直间距（px）；0 = 跟随客户端', state.paragraphSpacing, 4, 36, 'paragraphSpacing', 'px', 1)}<div class="afs-row"><div class="afs-label"><strong>对话区显示宽度（每行宽度）</strong><small>控制正文、代码块与输入框的最大列宽（默认约 960px）；可调窄阅读或拉宽铺满</small>${widthChipsHtml}</div><div class="afs-control"><input type="range" min="0" max="2400" step="20" value="${state.contentMaxWidth}" data-range="contentMaxWidth" data-min="480"><span class="afs-value">${state.contentFullWidth ? '全宽' : (state.contentMaxWidth ? state.contentMaxWidth + 'px' : '跟随')}</span><button type="button" class="afs-reset" data-reset-width>重置</button></div></div>${toggleRow('对话区铺满全宽', '开启后对话内容与输入框自动占满对话面板 100% 宽度', state.contentFullWidth, 'contentFullWidth')}</section>`;
    const ui = state.ui;
    const uiWeightOptions = [[400, '400（常规 Regular）'], [500, '500（中等 Medium，推荐）'], [600, '600（半粗 SemiBold）']];
    const uiChromeHtml = `<section class="afs-section" data-section="ui"><div class="afs-section-head"><h2>顶栏与侧栏 UI 排版</h2><button type="button" class="afs-small" data-reset-ui>恢复默认</button></div><p class="afs-intro">统一顶栏菜单与左侧边栏（导航、插件列表、项目标题、会话行、底部设置）的字号、行高、字重与间距；脱离 Obsidian Prism 亦可独立生效，并保护折叠栏、收纳缩进与快捷键角标。</p>${toggleRow('启用顶栏与侧栏 UI 排版', '关闭后不再注入任何顶栏与左侧边栏样式规则', ui.enabled, 'ui.enabled')}<div class="${ui.enabled ? '' : 'afs-dimmed'}">${uiRangeRow('统一字号', '顶栏菜单与左侧栏全部主条目（11–18px，默认 13px）', ui.fontSize, 11, 18, 'fontSize', 0.5)}${uiRangeRow('统一行高', '顶栏与侧栏主条目行高（14–28px，默认 18px）', ui.lineHeight, 14, 28, 'lineHeight', 0.5)}${uiRangeRow('侧栏条目高度', '导航项、插件项与底部设置行高盒（22–40px，默认 30px）', ui.itemHeight, 22, 40, 'itemHeight', 1)}<div class="afs-row"><div class="afs-label"><strong>统一字重</strong><small>消除切换选中会话时中文字体在 Regular 与 SemiBold 间跳变</small></div><div class="afs-control"><select data-ui-weight>${uiWeightOptions.map(([w, label]) => `<option value="${w}"${selected(ui.fontWeight, w)}>${label}</option>`).join('')}</select></div></div>${uiRangeRow('插件分组标题字号', '「插件」分组标题字号，字重 600（10–16px，默认 11.5px）', ui.sectionHeaderSize, 10, 16, 'sectionHeaderSize', 0.5)}${toggleRow('收紧导航与插件区间距', '将导航区与插件区条目间距收紧至 1px，并平衡导航 / 插件 / 项目垂直间距', ui.tightSpacing, 'ui.tightSpacing')}${toggleRow('联动 Obsidian Prism 紧凑侧栏', '开启「紧凑侧栏间距」时自动收紧顶栏、侧栏字号、行高与条目高度', ui.compactSync, 'ui.compactSync')}</div></section>`;
    const globalColorsHtml = `<section class="afs-section"><h2>全局文字颜色</h2><p class="afs-intro">浅色与深色独立；留空跟随 Antigravity 主题。</p>${colorRows(state.colors, 'global')}</section>`;
    const mdTypographyHtml = `<section class="afs-section"><h2>Markdown 字体</h2><p class="afs-intro">这些项目只影响 AI 输出的 Markdown，不改设置面板。</p>${familyRow('Markdown 正文字体', '留空 = 跟随全局正文字体', state.md.family, 'md.family')}${familyRow('Markdown 代码字体', '留空 = 跟随全局代码字体', state.md.codeFamily, 'md.codeFamily', true)}${familyRow('代码注释字体', '仅 //、/* */ 等注释 token；默认更纱黑体', state.md.commentFamily, 'md.commentFamily', true)}${familyRow('代码中文字体', '通过 unicode-range 只替换汉字，保留拉丁代码字体', state.md.cjkFamily, 'md.cjkFamily', true)}</section>
      <section class="afs-section"><h2>Markdown 独立字号、行间距与段间距</h2>${MD_SIZES.map(([key, label, min, max]) => rangeRow(label, '0 = 跟随全局或客户端', state.md.sizes[key] || 0, min, max, 'md.sizes.' + key)).join('')}${rangeRow('Markdown 正文行高（行间距）', '覆盖全局正文行间距；0 = 跟随', state.md.lineHeight, 1, 2.4, 'md.lineHeight', '', 0.05)}${rangeRow('Markdown 段间距', '覆盖全局正文段间距（px）；0 = 跟随全局或客户端', state.md.paragraphSpacing, 4, 36, 'md.paragraphSpacing', 'px', 1)}${rangeRow('Markdown 标题行高', '0 = 跟随客户端', state.md.headingLineHeight, 1, 2.4, 'md.headingLineHeight', '', 0.05)}${rangeRow('代码块行高', '0 = 跟随客户端', state.md.codeLineHeight, 1, 2.4, 'md.codeLineHeight', '', 0.05)}</section>`;
    const mdColorsHtml = `<section class="afs-section"><h2>Markdown 配色</h2><p class="afs-intro">一键套用主流风格配色，或在下方自定义微调（切换预设时自动备份你的自定义配色）。</p>${mdColorPresetChips()}${colorRows(state.md.colors, 'md')}</section>`;
    const advancedHtml = `<section class="afs-section"><h2>性能与高级</h2><div class="afs-row" style="padding-top:4px;margin-bottom:12px"><div class="afs-label"><strong>长会话渲染优化</strong><small>对视口外历史轮次启用 content-visibility: auto（保护末尾 3 轮与超宽表格），改善多轮长会话滚动流畅度。</small></div><div class="afs-control"><label class="afs-toggle"><input type="checkbox" data-toggle="longSessionOptimize"${state.longSessionOptimize ? ' checked' : ''}><span>${state.longSessionOptimize ? '已开启' : '已关闭'}</span></label></div></div><div class="afs-actions"><button class="afs-small" data-export>导出配置 JSON</button><button class="afs-small" data-import>导入配置 JSON</button><input type="file" accept="application/json,.json" data-file hidden><button class="afs-small" data-copy-css>复制生成的 CSS</button></div><details style="margin-top:12px"><summary style="cursor:pointer;font-size:12px">查看生成的 CSS</summary><pre class="afs-css">${escapeHtml(buildCss(state))}</pre></details></section>`;
    const sectionsHtml = activeTab === 'colors'
      ? mdColorsHtml + globalColorsHtml
      : (show('global') ? globalFontsHtml : '') +
        (show('ui') ? uiChromeHtml : '') +
        (activeTab === 'all' ? globalColorsHtml : '') +
        (show('markdown') ? mdTypographyHtml : '') +
        (activeTab === 'all' ? mdColorsHtml : '') +
        (show('advanced') ? advancedHtml : '');
    page.className = adapter.native ? 'afs-backdrop' : 'afs-sidecar';
    const contentClass = adapter.native ? 'afs-window' : '';
    page.innerHTML = `<div class="${contentClass}"><main class="afs-content"><div class="afs-sticky"><header class="afs-header"><div class="afs-title"><h1>字体与排版 <span class="afs-status">Antigravity · v0.2.8</span></h1><p>一个入口管理全局字体、顶栏与侧栏 UI、字重字号颜色，以及 Markdown 和代码块的独立排版。所有修改即时生效。</p></div>${adapter.native ? '<button class="afs-close" data-close title="关闭">×</button>' : '<button class="afs-small" data-refresh>重新注入</button>'}</header>${tabsHtml}</div>${fontPresetsHtml}${showPreview ? previewHtml() : ''}${sectionsHtml}</main></div>`;
    bind();
    if (prevDetailsOpen) { const details = page.querySelector('details'); if (details) details.open = true; }
    const nextWin = page.querySelector('.afs-window');
    if (nextWin) {
      nextWin.scrollTop = winScrollTop;
      nextWin.scrollLeft = winScrollLeft;
    }
    if (docScroller) docScroller.scrollTop = docScrollTop;
  }

  function setPath(path, value) {
    const next = clone(state);
    const parts = path.split('.');
    let cursor = next;
    while (parts.length > 1) cursor = cursor[parts.shift()];
    cursor[parts[0]] = value;
    save(next);
  }
  function bind() {
    page.querySelector('[data-close]')?.addEventListener('click', () => adapter.onClose?.());
    page.querySelector('[data-refresh]')?.addEventListener('click', () => adapter.refresh?.());
    page.querySelectorAll('[data-tab]').forEach(el => el.addEventListener('click', () => {
      if (activeTab === el.dataset.tab) return;
      activeTab = el.dataset.tab;
      render(undefined, { resetScroll: true });
    }));
    page.querySelectorAll('[data-preset]').forEach(el => el.addEventListener('click', () => save(preset(el.dataset.preset))));
    page.querySelectorAll('[data-md-color-preset]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.mdColorPreset;
      const next = clone(state);
      const currentKind = detectMdColorPreset(next.md.colors);
      if (id === 'custom') {
        if (currentKind !== 'custom' && Object.keys(next.md.customColors || {}).length) {
          next.md.colors = clone(next.md.customColors);
          save(next);
        }
        return;
      }
      if (currentKind === 'custom') next.md.customColors = clone(next.md.colors);
      next.md.colors = id === 'default' ? {} : mdColorPreset(id);
      save(next);
    }));
    page.querySelectorAll('[data-toggle]').forEach(el => el.addEventListener('change', () => setPath(el.dataset.toggle, el.checked)));
    page.querySelectorAll('[data-family]').forEach(el => el.addEventListener('change', () => setPath(el.dataset.family, cleanFamily(el.value))));
    page.querySelectorAll('[data-family-select]').forEach(el => el.addEventListener('change', () => setPath(el.dataset.familySelect, el.value)));
    page.querySelectorAll('[data-range]').forEach(el => el.addEventListener('change', () => {
      const path = el.dataset.range;
      let value = Number(el.value);
      if (path === 'uiScale') value /= 100;
      else if (value > 0 && value < Number(el.dataset.min)) value = Number(el.dataset.min);
      if (path === 'contentMaxWidth') {
        patch({ contentMaxWidth: value, contentFullWidth: false });
        return;
      }
      setPath(path, value);
    }));
    page.querySelectorAll('[data-width-preset]').forEach(el => el.addEventListener('click', () => {
      const val = Number(el.dataset.widthPreset);
      if (val === -1) patch({ contentFullWidth: true });
      else patch({ contentFullWidth: false, contentMaxWidth: val });
    }));
    page.querySelector('[data-reset-width]')?.addEventListener('click', () => patch({ contentFullWidth: false, contentMaxWidth: 0 }));
    page.querySelectorAll('[data-reset-range]').forEach(el => el.addEventListener('click', () => setPath(el.dataset.resetRange, el.dataset.resetRange === 'uiScale' ? 1 : 0)));
    page.querySelector('[data-reset-ui]')?.addEventListener('click', () => patchUi(clone(DEFAULTS.ui)));
    page.querySelectorAll('[data-ui-range]').forEach(el => {
      el.addEventListener('input', () => {
        const pair = page.querySelector(`[data-ui-num="${el.dataset.uiRange}"]`);
        if (pair) pair.value = el.value;
      });
      el.addEventListener('change', () => patchUi({ [el.dataset.uiRange]: Number(el.value) }));
    });
    page.querySelectorAll('[data-ui-num]').forEach(el => el.addEventListener('change', () => patchUi({ [el.dataset.uiNum]: Number(el.value) })));
    page.querySelectorAll('[data-reset-ui-key]').forEach(el => el.addEventListener('click', () => patchUi({ [el.dataset.resetUiKey]: DEFAULTS.ui[el.dataset.resetUiKey] })));
    page.querySelector('[data-ui-weight]')?.addEventListener('change', el => patchUi({ fontWeight: Number(el.target.value) }));
    page.querySelectorAll('[data-weight]').forEach(el => el.addEventListener('change', () => patch({ weights: { ...state.weights, [el.dataset.weight]: Number(el.value) } })));
    const setColor = (spec, value) => {
      const [scope, key, mode] = spec.split(':');
      const next = clone(state);
      const colors = scope === 'global' ? next.colors : next.md.colors;
      colors[key] ||= {};
      colors[key][mode] = value;
      if (scope === 'md' && detectMdColorPreset(next.md.colors) === 'custom') {
        next.md.customColors = clone(next.md.colors);
      }
      save(next);
    };
    page.querySelectorAll('[data-color]').forEach(el => el.addEventListener('change', () => setColor(el.dataset.color, el.value)));
    page.querySelectorAll('[data-hex]').forEach(el => el.addEventListener('change', () => setColor(el.dataset.hex, el.value)));
    page.querySelectorAll('[data-reset-color]').forEach(el => el.addEventListener('click', () => setColor(el.dataset.resetColor, '')));
    page.querySelector('[data-export]')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'agy-font-studio-settings.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    const file = page.querySelector('[data-file]');
    page.querySelector('[data-import]')?.addEventListener('click', () => file.click());
    file?.addEventListener('change', async () => {
      try { save(normalize(JSON.parse(await file.files[0].text()))); } catch { alert('配置文件格式无效'); }
    });
    page.querySelector('[data-copy-css]')?.addEventListener('click', async event => {
      await navigator.clipboard.writeText(buildCss(state)); event.target.textContent = '已复制'; setTimeout(() => { event.target.textContent = '复制生成的 CSS'; }, 1200);
    });
  }
  render();
  if (typeof MutationObserver === 'function') {
    const syncTheme = () => { const nextDark = isDarkTheme(); if (nextDark !== lastDark) render(); };
    const themeObs = new MutationObserver(syncTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class', 'data-theme'] });
    if (document.body) themeObs.observe(document.body, { attributes: true, attributeFilter: ['style', 'class', 'data-theme'] });
    globalThis.matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change', syncTheme);
    globalThis.addEventListener?.('message', event => { if (event.data?.type === 'theme-change') setTimeout(syncTheme, 0); });
  }
  return render;
}
