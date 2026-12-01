# Antigravity Agent 安装指南

本包只用于 **Google Antigravity（agy）**。不要调用 DSH 的 `plugin_manager`，不要写入 DSH profile。

## 从 ZIP 安装

1. 将 ZIP 解压到临时目录，进入包含 `plugin.json` 的 `agy-font-studio` 根目录。
2. 核对 `plugin.json` 的 `name` 为 `agy-font-studio`，并阅读 `README.md`。
3. Windows 执行：
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File ./install.ps1
   ```
   macOS / Linux 执行：
   ```sh
   sh ./install.sh
   ```
4. 运行 `node test/smoke.mjs` 做安装前验证。
5. 核对安装结果：
   - `~/.gemini/config/plugins/agy-font-studio/plugin.json`
   - `~/.gemini/config/plugins/agy-font-studio/.agy-install.json`
   - `~/.gemini/config/config.json` 中 `plugins["agy-font-studio"].enabled === true`
6. 检查本机字体 `Sarasa Mono SC`、`Anthropic Sans Web Text`、`Anthropic Serif Web Text`、`Anthropic Mono Variable`。缺失时从各自官方来源安装；不要改插件里的字体名来假装已安装。
7. 不强制结束正在承载本次会话的 Antigravity。先报告安装完成，让用户完成当前工作后重新打开客户端。若 `%APPDATA%/Antigravity/DevToolsActivePort`（或对应平台路径）不存在，下一次以 `--remote-debugging-port=0` 启动。
8. 重开后在右侧辅助面板打开「字体与排版」，或使用对话右下角「Aa 字体」。默认即为 Anthropic 正文/衬线 Markdown 与更纱黑体代码中文、注释。

## 保留范围

只安装 `agy-font-studio`。保留其他插件、账户、聊天、工作区和已有字体。无需 `npm install`，无需管理员权限，不修改 `app.asar` 或 Antigravity 的打包 JS。

## 卸载

运行包根目录的 `uninstall.ps1` 或 `uninstall.sh`。默认删除插件配置数据；`--keep-settings` 保留个人设置。
