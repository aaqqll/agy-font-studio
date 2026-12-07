# Release & Dual-Target Sync Rule (`agy-font-studio`)

每次修改 Antigravity 插件功能、配色预设、排版设置或 UI 体验并准备上传 GitHub 时，**必须**同步更新 Gemini Web 端：

1. 将对应功能/配置字段/UI 体验同步到 `gemini-web-extension/`（保持 `gemini-web-extension/manifest.json` 版本号递增，遵守零网络、最小权限、`[class*=]`/`:has()` 性能红线）。
2. 运行 `node scripts/build-userscript.mjs` 重新构建 `userscript/gemini-font-studio.user.js`，确保油猴脚本云端自动更新版与 Chrome 扩展完全同源。
3. 若本地维护了独立的 Chrome 扩展镜像目录，一并同步该目录。
4. 推送 GitHub 前必须全部通过：
   - `node test/smoke.mjs`
   - `node gemini-web-extension/test/smoke.mjs`
   - `node scripts/build-userscript.mjs --check`
5. 推送 `main` 与新版本 `v*` Tag，并在 GitHub Release 中注明 Antigravity 与 Gemini Web（Chrome 扩展 + 油猴脚本）双端更新内容。
