---
name: agy-font-studio
description: 配置 Antigravity 字体、字重、字号、颜色、Markdown 排版、代码块与注释字体。当用户要求换字体、更纱黑体、思源字体、调整 Markdown 或代码配色时触发。
---

# 字体与排版

当用户调用 `/agy-font-studio` 或要求调整 Antigravity 的字体和 Markdown 排版时：

1. 打开右侧辅助面板 **字体与排版**，或点击对话窗口右下角的 **Aa 字体** 浮动按钮。
2. 全局字体、字号、字重与颜色在第一部分；Markdown 独立字体、九档字号、三种行高和十四项配色在下半部分。
3. 代码注释字体与代码中文字体默认使用 `Sarasa Mono SC`；拉丁代码仍跟随代码字体。
4. 浅色和深色配色分别设置，留空表示跟随客户端主题。
5. 设置保存在 renderer localStorage，并同步到 `~/.gemini/antigravity/plugin_data/agy-font-studio/settings.json`。
6. 若面板显示未连接，先确认 Antigravity 以 `--remote-debugging-port=0` 启动；不要修改 `app.asar` 或客户端打包文件。
