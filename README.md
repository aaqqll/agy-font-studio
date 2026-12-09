# AGY Font Studio · 字体与排版（Antigravity + Gemini Web）

本仓库同时提供两个互补版本，配置 JSON 双向互通：

1. **Google Antigravity（agy）原生插件**（仓库根目录）：零依赖，不修改 `app.asar`，右侧辅助面板「字体与排版」+ 右下角「Aa 字体」。
2. **Gemini Web 端美化**（`https://gemini.google.com/*`）：
   - **油猴脚本云端自动更新版**（`userscript/gemini-font-studio.user.js`）：支持 Tampermonkey / Violentmonkey **一键直装与 GitHub 云端自动更新**，无需每次手动上传到 Chrome。
   - **Chrome 原生侧边栏扩展**（`gemini-web-extension/`）：纯本地 MV3、零联网、零风控，支持原生 Chrome Side Panel。

## 功能

- 一个设置入口：全局字体、代码字体、终端字体、字号、代码块独立字号、字重、行高（行间距）、正文段间距、对话区显示宽度（每行宽度 / 一键铺满全宽）、界面缩放和浅深色文字颜色。
- **顶栏与侧栏 UI 排版**：独立统一 Antigravity 顶栏菜单与左侧边栏（导航项、插件列表、项目标题、会话列表、底部设置）的字号、行高、条目高度、字重（消除切换会话时中文字重跳变）、分组标题字号与紧凑间距；脱离 Obsidian Prism 亦可独立生效，并自动兼容折叠栏、收纳缩进与紧凑侧栏联动。
- Markdown 独立正文/代码字体，正文、H1–H4、辅助文字、表格、行内代码、代码块九档字号。
- 正文、标题、代码块三种独立行高。
- 十四项 Markdown 配色：正文、标题、强调、链接、列表、行内代码、代码块、注释、表格、引用、分隔线等，内置 **Claude 暖陶土、GitHub 文档、Notion 笔记、Catppuccin、Tokyo Night、Nord 极光、Gruvbox 复古** 七款一键风格预设，并保留自动备份的 **自定义** 模式。
- 代码注释与代码中文默认使用 **更纱黑体 Sarasa Mono SC**；代码中文通过 `unicode-range` 应用，拉丁字符仍使用代码字体。
- 默认 Anthropic Sans / Serif / Mono；另有系统无衬线、中文宋体、霞鹜文楷、全等宽、原生字体等预设。
- 设置即时生效，支持 JSON 导入导出、生成 CSS 查看，以及默认开启的 **长会话渲染优化**（跳过视口外历史轮次的排版与绘制，保护末尾 3 轮与超宽表格）。

## 安装

### 方式一：通过 GitHub / AGY Market 安装

- 在 AGY Market 侧边栏点击 **「链接添加」**，粘贴：`https://github.com/aaqqll/agy-font-studio`
- 或使用命令行：

```sh
npx --yes github:azwosile/agy-market add https://github.com/aaqqll/agy-font-studio
```

- 也可直接从 [GitHub Releases](https://github.com/aaqqll/agy-font-studio/releases) 下载 `agy-font-studio-*.zip` 解压后执行下方安装脚本。

### 方式二：从本地目录或 Release ZIP 安装

Windows：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./install.ps1
```

macOS / Linux：

```sh
sh ./install.sh
```

安装器将插件复制到 `~/.gemini/config/plugins/agy-font-studio`，并在 `~/.gemini/config/config.json` 中启用。需要 Node.js 22.13+；Windows 会自动尝试 Antigravity 自带的 `agy-node`。不需要 `npm install`。

安装不会关闭当前 Antigravity。首次安装后完成当前任务，再重新打开客户端；若仍没有原生入口，以 `--remote-debugging-port=0` 启动。

## 使用

- 右侧辅助面板：**字体与排版**。
- 对话窗口右下角：**Aa 字体** 浮动按钮，打开同一个原生设置面板。
- 设置同时保存在 renderer `localStorage` 与 `~/.gemini/antigravity/plugin_data/agy-font-studio/settings.json`，以 `updatedAt` 较新的版本为准。

## 字体

默认字体栈需要本机安装：

- `Anthropic Sans Web Text`
- `Anthropic Serif Web Text`
- `Anthropic Mono Variable`
- `Sarasa Mono SC`

未安装时会按字体栈回退，不会导致面板失效。插件不分发字体文件。

## 技术结构

- `plugin.json`：Antigravity 插件清单。
- `skills/agy-font-studio/SKILL.md`：Agent 技能入口。
- `sidecars/font_studio/sidecar.json`：sidecar 与辅助面板声明。
- `main.mjs`：设置存储、鉴权 HTTP UI 和 CDP 调度。
- `cdp.mjs`：读取 `DevToolsActivePort`，筛选 Antigravity 主页面，持久注入并在导航后恢复。
- `injected.js`：页面内样式、原生浮动面板、localStorage。
- `config.mjs`：状态规范化、预设和 CSS 生成。
- `ui.js`：sidecar 与原生面板共用的零依赖 UI。

不修改 `app.asar`，不覆盖其他插件设置。HTTP 仅监听 `127.0.0.1`，API 使用 Antigravity 注入的 sidecar token。

## Gemini Web 端安装（Chrome / Edge）

### 方式 A：油猴脚本一键安装 + GitHub 云端自动更新（推荐）

由于 Chrome Manifest V3 限制扩展直接执行远程 JS 且普通 Chrome 不允许非商店扩展静默云端热更新，若希望**云端推送后浏览器自动更新、无需每次手动重新上传**，推荐使用仓库内置的油猴脚本版（与 Chrome 扩展同源构建，内置右侧抽屉面板、7 款 Markdown 配色预设、宽屏布局与 JSON 导入导出）：

1. 在 Chrome / Edge 安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 点击直装链接：[安装 gemini-font-studio.user.js](https://raw.githubusercontent.com/aaqqll/agy-font-studio/main/userscript/gemini-font-studio.user.js) 。
3. 打开 [https://gemini.google.com](https://gemini.google.com)，点击右下角 **「Aa 排版」** 按钮（或扩展菜单）即可呼出设置面板；后续仓库更新版本号后会自动从 GitHub 拉取更新。

### 方式 B：Chrome 原生侧边栏扩展（`gemini-web-extension/`，纯本地零联网）

1. 从 [GitHub Releases](https://github.com/aaqqll/agy-font-studio/releases) 下载 `gemini-font-studio-chrome-*.zip` 解压（或直接 `git clone https://github.com/aaqqll/agy-font-studio.git`）。
2. 打开 `chrome://extensions/` → 开启 **开发者模式** → **加载已解压的扩展程序** → 选择 `gemini-web-extension` 目录。
3. 后续通过 `git clone` 方式拉取更新时，只需执行 `git pull`（或运行 `gemini-web-extension/update-from-github.ps1`）并在 `chrome://extensions/` 点一下刷新按钮即可，无需重新上传 ZIP。

## 验证与卸载

```sh
node test/smoke.mjs
```

Windows 卸载：`powershell -NoProfile -ExecutionPolicy Bypass -File ./uninstall.ps1`；macOS/Linux：`sh ./uninstall.sh`。加 `--keep-settings` 可保留个人配置。
