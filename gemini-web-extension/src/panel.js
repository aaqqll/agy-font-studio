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
