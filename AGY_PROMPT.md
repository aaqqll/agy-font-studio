# 交给 Antigravity Agent 的提示词

请把我提供的本地 ZIP **安装到 Google Antigravity（agy）本体**，这是 Antigravity 原生插件，不是 DSH 插件。不要调用 DSH 的 plugin_manager，也不要修改任何 DSH profile。

仓库 / 发布包：`https://github.com/aaqqll/agy-font-studio/releases/latest`（或本地 `agy-font-studio-0.2.4.zip` 路径）

请直接完成以下工作：

1. 把 ZIP 解压到临时目录，进入包含 `plugin.json` 的插件根目录，先读 `README.md` 和 `docs/INSTALL_AGENT.md`，核对插件名是 `agy-font-studio`。
2. 先执行 `node test/smoke.mjs`，再使用包内统一安装器安装：Windows 执行 `powershell -NoProfile -ExecutionPolicy Bypass -File ./install.ps1`；macOS/Linux 执行 `sh ./install.sh`。不需要 `npm install`，优先使用已有 Node.js 22.13+ 或 Antigravity 自带 `agy-node`。
3. 核对 `~/.gemini/config/plugins/agy-font-studio/plugin.json`、`.agy-install.json` 和 `~/.gemini/config/config.json` 中的启用状态，确认版本为 0.2.4。
4. 检查并确保本机可用这四个字体族：`Anthropic Sans Web Text`、`Anthropic Serif Web Text`、`Anthropic Mono Variable`、`Sarasa Mono SC`。优先使用本机已有字体；缺失时从官方来源下载安装。不要把回退字体当成安装成功。
5. 默认配置应为：全局正文 Anthropic Sans，Markdown 正文 Anthropic Serif，代码 Anthropic Mono，代码注释和代码中文使用更纱黑体 Sarasa Mono SC。若检测到已有 `settings.json`，保留我的个人调整，不要覆盖。
6. 保留其他插件、账户、聊天记录和工作区，不修改 `app.asar`，不要强制关闭正在承载本次会话的 Antigravity。安装完成后告诉我结果；若需要重启，提醒我先保存当前工作，再重新打开 Antigravity。没有 `DevToolsActivePort` 时，下次启动加 `--remote-debugging-port=0`。
7. 重开后在右侧辅助面板打开「字体与排版」，或点击对话右下角「Aa 字体」，确认 Markdown 字号、配色、代码块和注释字体都可以调整，并把实际验证结果告诉我。
