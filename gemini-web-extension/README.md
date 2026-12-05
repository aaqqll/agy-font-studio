# Gemini 字体与排版 · AGY Font Studio (Chrome 扩展)

专为 `https://gemini.google.com/*` 打造的**纯本地、零风控**样式美化 Chrome 扩展，深度兼容 Antigravity 的 `agy-font-studio` 插件配置。

## 安全与零风控保证

- **零联网**：无任何 `fetch` / `XHR` / `WebSocket` / `@import` 外部请求，所有配置保存在浏览器本地 `chrome.storage.local`。
- **最小权限**：仅申请 `storage` 和 `sidePanel` 两项本地 UI/存储权限；**无** `cookies`、`tabs`、`webRequest`、`host_permissions`。
- **纯静态 CSS 注入**：注入到 `gemini.google.com` 的 `src/content.js` 仅约 49 行，只维护一个 `<style id="gemini-font-studio-style">` 标签；**不读取对话内容、不读取 Cookie/Token、不模拟点击或任何自动交互**。
- **不破坏 Google 图标**：严格排除 `mat-icon` / `.google-symbols` / Material Symbols，避免图标变成英文乱码。

## 核心功能

1. **已预置你的 AGY 个人配色与字体**：
   - 正文：`Sarasa Gothic SC`（更纱黑体）
   - 代码：`FiraCode Nerd Font` / `JetBrains Mono`
   - 代码注释与代码中文：`Sarasa Mono SC`（通过 `unicode-range` 仅替换代码里的汉字，拉丁字符保持等宽代码字体）
   - 深色 Markdown 柔和配色：标题 `#7aab69`、强调 `#d2a07f`、链接 `#a7a9e2`、代码块顶栏 `#83bdfb`、引用 `#b597aa`、分隔线 `#c0bcb5`
2. **内置 7 款主流 Markdown 配色预设 + 自动备份「自定义」**：
   - 支持 **Claude 暖陶土、GitHub 文档、Notion 笔记、Catppuccin、Tokyo Night、Nord 极光、Gruvbox 复古** 与 **跟随默认** 一键切换（浅/深双模式 15 项配色齐全）。
   - 切换预设时自动备份你手动调好的配色到 `md.customColors`，点回 **「自定义」** 即可无损还原。
3. **Gemini Web 专属布局优化**：
   - 自由调节对话阅读区宽度（支持铺满全宽）、输入框宽度、代码块最大高度滚动、排版间距密度。
   - 一键优化用户气泡、引用块底色、Markdown 表格、极简滚动条，以及可选隐藏底部免责声明与升级按钮。
   - 支持浅色 / 深色页面背景、卡片底色与用户气泡底色独立调色。
3. **与 `agy-font-studio` 配置双向互通**：
   - 可直接导入 `~/.gemini/antigravity/plugin_data/agy-font-studio/settings.json` 或旧版 `font.json`（自动识别格式，且保留当前 Gemini 布局设定）。
   - 导出的 JSON 也可直接导回 `agy-font-studio`。
4. **Chrome 原生侧边栏实时预览**：
   - 点击浏览器工具栏图标即可在右侧呼出原生 Side Panel，拖动任意滑块或取色器，`gemini.google.com` 实时刷新，无需刷新网页。

## 安装步骤（Chrome / Edge）

### 方式一：油猴脚本云端自动更新（推荐，免手动上传）

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 点击直装：[gemini-font-studio.user.js](https://raw.githubusercontent.com/aaqqll/agy-font-studio/main/userscript/gemini-font-studio.user.js) 。
3. 后续仓库推送新版本后会自动从 GitHub 云端更新，所有用户都能一键安装与自动同步。

### 方式二：Chrome 原生侧边栏扩展（纯本地零联网）

1. 从 [GitHub Releases](https://github.com/aaqqll/agy-font-studio/releases) 下载 `gemini-font-studio-chrome-*.zip` 解压，或克隆仓库 `git clone https://github.com/aaqqll/agy-font-studio.git`。
2. 打开 `chrome://extensions/`（Edge 为 `edge://extensions/`）。
3. 打开右上角的 **开发者模式**。
4. 点击 **加载已解压的扩展程序**，选择 `gemini-web-extension` 文件夹。
5. 打开或刷新 [https://gemini.google.com](https://gemini.google.com)，点击浏览器右上角扩展图标即可打开侧边栏面板实时调优。
6. 若是通过 `git clone` 加载，后续更新只需运行 `powershell -NoProfile -ExecutionPolicy Bypass -File ./update-from-github.ps1`（或 `git pull`）并在扩展页点刷新即可。

## 运行自检测试

```bash
node test/smoke.mjs
```
