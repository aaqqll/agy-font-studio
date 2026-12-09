import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

// 1. Validate manifest.json strict safety constraints
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
assert.equal(manifest.manifest_version, 3, 'Must be MV3');
assert.deepEqual(manifest.permissions.sort(), ['sidePanel', 'storage'], 'Must only request minimal storage + sidePanel permissions');
assert.equal(manifest.host_permissions, undefined, 'Must not declare host_permissions');
assert.deepEqual(manifest.content_scripts[0].matches, ['https://gemini.google.com/*'], 'Must scope strictly to gemini.google.com');

// 2. Verify zero network APIs and zero inline JS handlers across source files
const jsFiles = ['background.js', 'src/config.js', 'src/content.js', 'src/panel.js'];
for (const rel of jsFiles) {
  const code = fs.readFileSync(path.join(root, rel), 'utf8');
  assert.doesNotMatch(code, /\bfetch\s*\(/, `${rel} must not call fetch()`);
  assert.doesNotMatch(code, /\bXMLHttpRequest\b/, `${rel} must not use XMLHttpRequest`);
  assert.doesNotMatch(code, /\bWebSocket\b/, `${rel} must not use WebSocket`);
  assert.doesNotMatch(code, /\bonclick\s*=/i, `${rel} must not emit inline onclick handlers (MV3 CSP)`);
  assert.doesNotMatch(code, /\bdocument\.cookie\b/, `${rel} must not touch cookies`);
}

// 3. Validate config.js defaults, CSS generation, and icon protection
const cfg = require(path.join(root, 'src/config.js'));
const def = cfg.normalize(cfg.DEFAULTS);
assert.equal(def.enabled, true);
assert.match(def.textFamily, /Sarasa Gothic SC/);
assert.equal(def.md.colors.heading.dark, '#7aab69');
assert.equal(def.md.colors.heading.light, '#7aab69');
assert.equal(def.md.colors.codeBanner.dark, '#83bdfb');
assert.equal(def.md.colors.codeBanner.light, '#83bdfb');
assert.equal(def.md.syncLightFromDark, true);

const css = cfg.buildCss(def);
assert.ok(css.length > 500, 'Generated CSS should be substantial');
assert.match(css, /@font-face\{font-family:'gfs-code-cjk'/, 'Should emit CJK unicode-range @font-face');
assert.doesNotMatch(css, /\bmat-icon\b/, 'Must never target mat-icon with text font overrides');
assert.doesNotMatch(css, /:has\(/, 'Performance guardrail: must emit ZERO :has() selectors');
assert.doesNotMatch(css, /body \*/, 'Performance guardrail: must emit ZERO universal body * selectors');
assert.doesNotMatch(css, /\[(?:class|aria-label|data-test-id)\*=/, 'Performance guardrail: must emit ZERO slow substring attribute selectors');
assert.match(css, /#7aab69/, 'Should include heading dark color');
assert.match(css, /#83bdfb/, 'Should include codeBanner dark color');
assert.match(css, /--gfs-resp-w:min\(1200px/, 'Should emit default 1200px response width var');
assert.match(css, /presented-response-container/, 'Should unclamp inner response containers');
assert.match(css, /:is\(h1,h2,h3,h4,h5,h6,hr,code-block/, 'Should unify heading, code block, and iframe widths');
assert.match(css, /message-actions[\s\S]*justify-content:flex-end!important/, 'Should align response action bar to bottom-right by default');
assert.match(css, /\.action-bar/, 'Should target .action-bar component');
assert.match(css, /flex-grow:0!important;margin-right:0!important/, 'Should neutralize flex spacers inside action bar');
assert.equal(def.gemini.alignActionsRight, true);

// 3b. Independent responseMaxWidth widens turn container when larger than chatMaxWidth
const customRespCss = cfg.buildCss({
  ...def,
  gemini: { ...def.gemini, chatMaxWidth: 1000, responseMaxWidth: 1480, fullWidth: false }
});
assert.match(customRespCss, /--gfs-turn-w:min\(1480px/);
assert.match(customRespCss, /--gfs-resp-w:min\(1480px/);

// 4. Disabled state must emit empty CSS
assert.equal(cfg.buildCss({ ...def, enabled: false }), '');

// 5. Light/Dark sync vs strict isolation check
const syncedLightCss = cfg.buildCss({
  ...def,
  md: { ...def.md, syncLightFromDark: true, colors: { heading: { light: '', dark: '#123456' } } }
});
assert.match(syncedLightCss, /body:not\(\.dark-theme\)[\s\S]*#123456/, 'When syncLightFromDark=true, empty light inherits dark color');

const darkOnlyCss = cfg.buildCss({
  ...def,
  md: { ...def.md, syncLightFromDark: false, colors: { heading: { light: '', dark: '#123456' } } }
});
assert.match(darkOnlyCss, /\.dark-theme[^\n]*#123456/);
assert.doesNotMatch(darkOnlyCss, /body:not\(\.dark-theme\)[^\n]*#123456/);

// 5b. Dark pageBg must target dark-theme surface tokens & containers without leaking to light mode
const darkBgCss = cfg.buildCss({
  ...def,
  gemini: { ...def.gemini, colors: { pageBg: { light: '', dark: '#1b1b1c' } } }
});
assert.match(darkBgCss, /\.dark-theme[^\n]*--gem-sys-color--surface:#1b1b1c!important/);
assert.match(darkBgCss, /\.mat-drawer-container[^\n]*#1b1b1c!important/);
assert.doesNotMatch(darkBgCss, /body:not\(\.dark-theme\)[^\n]*#1b1b1c/);

// 6. Custom CSS sanitization blocks @import, remote url(), and </style>
const sanitized = cfg.buildCss({
  ...def,
  gemini: {
    ...def.gemini,
    customCss: '@import url("https://evil.example/a.css"); body { background: url("https://evil.example/x.png"); } </style><script>alert(1)</script>'
  }
});
assert.doesNotMatch(sanitized, /@import\s+url/i);
assert.doesNotMatch(sanitized, /https:\/\/evil\.example/i);
assert.doesNotMatch(sanitized, /<\/style/i);

// 7. Import real legacy font.json from workspace root if present
const legacyFontPath = path.resolve(root, '..', 'font.json');
if (fs.existsSync(legacyFontPath)) {
  const legacyRaw = JSON.parse(fs.readFileSync(legacyFontPath, 'utf8'));
  const imported = cfg.importConfig(legacyRaw, def);
  assert.equal(imported.textSize, 20);
  assert.equal(imported.md.sizes.codeBlock, 18);
  assert.equal(imported.md.colors.heading.dark, '#7aab69');
  assert.equal(imported.md.colors.codeBanner.dark, '#83bdfb');
  assert.equal(imported.gemini.chatMaxWidth, def.gemini.chatMaxWidth, 'Must preserve Gemini layout on AGY import');
}

// 8. Import agy-font-studio v1 schema
const agyV1Sample = {
  version: 1,
  enabled: true,
  textFamily: "'Noto Sans SC',sans-serif",
  textSize: 19,
  weights: { base: 400, strong: 700, heading: 800 },
  md: {
    sizes: { h1: 30, codeBlock: 16 },
    colors: { heading: { light: '#225522', dark: '#88cc88' } }
  }
};
const importedV1 = cfg.importConfig(agyV1Sample, def);
assert.equal(importedV1.textSize, 19);
assert.equal(importedV1.weights.heading, 800);
assert.equal(importedV1.md.sizes.h1, 30);
assert.equal(importedV1.md.colors.heading.light, '#225522');
assert.equal(importedV1.gemini.chatMaxWidth, def.gemini.chatMaxWidth);

// 8b. Markdown color presets & customColors backup
assert.ok(cfg.MD_COLOR_PRESETS.some(p => p.id === 'claude'), 'Should include Claude preset');
assert.ok(cfg.MD_COLOR_PRESETS.some(p => p.id === 'github'), 'Should include GitHub preset');
assert.ok(cfg.MD_COLOR_PRESETS.length >= 7, 'Should include at least 7 mainstream color presets');
assert.equal(cfg.detectMdColorPreset(cfg.mdColorPreset('claude')), 'claude');
assert.equal(cfg.detectMdColorPreset(cfg.mdColorPreset('github')), 'github');
assert.equal(cfg.detectMdColorPreset({}), 'default');
assert.equal(cfg.detectMdColorPreset({ heading: { dark: '#123456' } }), 'custom');
assert.equal(cfg.normalize({ md: { customColors: { heading: { dark: '#9f6c56' } } } }).md.customColors.heading.dark, '#9f6c56');
const panelSrc = fs.readFileSync(path.join(root, 'src/panel.js'), 'utf8');
assert.match(panelSrc, /data-md-color-preset/, 'panel.js should render Markdown color preset chips');
assert.match(panelSrc, /自定义/, 'panel.js should include Custom preset chip');

// 8c. Long-session content-visibility optimization (default ON) & aligned category tabs
assert.equal(def.longSessionOptimize, true, 'longSessionOptimize should default to true');
assert.match(css, /\.conversation-container:not\(:nth-last-child\(-n\+3\)\)\{content-visibility:auto;contain-intrinsic-size:auto 480px;\}/);
assert.doesNotMatch(cfg.buildCss({ ...def, longSessionOptimize: false }), /content-visibility:auto/);
assert.match(panelSrc, /\['colors', '配色'\]/, 'panel.js should include dedicated colors tab');
assert.match(panelSrc, /data-flag="longSessionOptimize"/, 'panel.js should render longSessionOptimize toggle');
assert.match(css, /rich-textarea \.ql-editor[^\n]*font-size:20px!important/, 'Should sync Gemini Web chat input font size with conversation body size');
const mdBaseWebCss = cfg.buildCss({ ...def, textSize: 16, md: { ...def.md, sizes: { ...def.md.sizes, base: 22 } } });
assert.match(mdBaseWebCss, /rich-textarea \.ql-editor[^\n]*font-size:22px!important/, 'md.sizes.base should override synced Gemini Web user bubble & input font size');

// 8d. Code block independent width, wrap, size, and color controls
const cbCss = cfg.buildCss({
  ...def,
  md: { ...def.md, sizes: { ...def.md.sizes, codeBlock: 20 }, colors: { ...def.md.colors, codeBlockBg: { light: '#f4f1ea', dark: '#1e1d1b' }, codeBlockText: { light: '#2b2a27', dark: '#e5e0d8' } } },
  gemini: { ...def.gemini, codeBlockWidth: 1100, codeBlockWrap: true, codeBlockPlainColor: true }
});
assert.match(cbCss, /--gfs-code-w:min\(1100px/, 'Should emit independent --gfs-code-w var');
assert.match(cbCss, /html:root:root:root body \[data-gfs-code-wrap="1"\]\{max-width:100%!important;max-inline-size:100%!important;width:100%!important;/);
assert.match(cbCss, /html:root:root:root body \[data-gfs-code-ancestor="1"\]\{max-width:100%!important;max-inline-size:100%!important;/);
assert.match(cbCss, /\[data-gfs-code-card="1"\][^\n]*width:min\(100%,var\(--gfs-code-w\)\)!important/);
assert.match(cbCss, /\[data-gfs-code-card="1"\][^\n]*background:#f4f1ea!important/);
assert.match(cbCss, /\[data-gfs-code-pre="1"\]:not\(\[data-gfs-code-card="1"\]\)[^\n]*background:transparent!important/);
assert.match(cbCss, /\[data-gfs-code-pre="1"\] code span[^\n]*font-size:20px!important/);
assert.match(cbCss, /white-space:pre-wrap!important/);
assert.ok(cfg.CODE_BLOCK_PRESETS.length >= 6, 'Should expose at least 6 code block color presets');
assert.match(panelSrc, /data-code-width-preset/, 'panel.js should render code block width presets');
assert.match(panelSrc, /data-code-preset/, 'panel.js should render code block color presets');
const contentSrc = fs.readFileSync(path.join(root, 'src/content.js'), 'utf8');
assert.match(contentSrc, /data-gfs-code-card/, 'content.js should mark code block cards');
assert.match(contentSrc, /data-gfs-code-wrap/, 'content.js should unclamp outer code block wrappers');

// 8e. Backward compatibility when importing AGY settings JSON containing Antigravity-only `ui` group
const importedWithUi = cfg.importConfig({
  version: 1,
  enabled: true,
  textSize: 18,
  ui: { enabled: true, fontSize: 13, lineHeight: 18, itemHeight: 30, fontWeight: 500, sectionHeaderSize: 11.5, tightSpacing: true, compactSync: true }
}, def);
assert.equal(importedWithUi.textSize, 18, 'Importing AGY JSON with ui group should preserve typography settings');
assert.doesNotMatch(cfg.buildCss(importedWithUi), /title-menu-bar-item|sidebar-navigation-items/, 'Gemini Web CSS must never emit Antigravity sidebar UI rules');

// 8f. Body line-spacing & paragraph-spacing controls
assert.equal(cfg.normalize({ paragraphSpacing: 2 }).paragraphSpacing, 4);
assert.equal(cfg.normalize({ paragraphSpacing: 50 }).paragraphSpacing, 36);
const paraWebCss = cfg.buildCss({ ...def, paragraphSpacing: 14, md: { ...def.md, paragraphSpacing: 20 } });
assert.match(paraWebCss, /:is\(p,ul,ol,blockquote\)\{margin-top:0!important;margin-bottom:20px!important;\}/);
assert.match(paraWebCss, /li \+ li\{margin-top:9px!important;\}/);
assert.match(panelSrc, /'paragraphSpacing'/, 'panel.js should expose global paragraphSpacing control');
assert.match(panelSrc, /'md\.paragraphSpacing'/, 'panel.js should expose Markdown paragraphSpacing control');

// 9. Verify icons exist
for (const icon of ['assets/icon16.png', 'assets/icon48.png', 'assets/icon128.png']) {
  const p = path.join(root, icon);
  assert.ok(fs.existsSync(p) && fs.statSync(p).size > 100, `Icon ${icon} must exist and be non-empty`);
}

console.log('ALL SMOKE CHECKS PASSED');
