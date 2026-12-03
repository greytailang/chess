# 先手 · First Move Chess Studio

国际象棋练习站。静态版源文件在 `docs/`，含对弈、引擎、开局、300 个局面训练及复盘。使用任意静态 HTTP 服务器即可运行，例如在仓库根目录执行 `python3 -m http.server 8080 --directory docs`。

## GitHub Pages

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，然后选 **main /docs**。应用使用相对路径，支持 `/chess/` 子路径。

## 进度

- 网页会在本机浏览器保存进度。在「进度备份」导出 JSON，再在另一台设备、另一个浏览器或原站导入。
- 导入合并已完成的开局、局面训练和最近三盘棋，并按已有场次与更新时间选择较新的站内评分。两个设备的 Elo 不能直接相加。
- GitHub Pages 静态版没有账号后端。原私有站仍可通过 ChatGPT 账号自动同步，两个版本可通过备份文件来回迁移。
- 备份含个人训练记录，请保存在自己的设备或私有云盘。源项目中的整页扫描和私有文件链接未纳入本公开仓库。

### Google 账号进度

GitHub 网页版可以通过 Google 登录，在账号下合并或恢复进度。已有记录可在现用浏览器点击「合并到账号」，或从原私有站导出 JSON、在 GitHub 网页版导入后再合并。换设备后用同一账号点击「从账号恢复」。登录本身不会上传本机进度。

Firebase 使用独立的 `chessProgress/{uid}` 集合。在 Firebase 控制台中，将 `firestore-chess.rules.txt` 内的规则块追加到现有数据库规则的 `match /databases/{database}/documents` 范围内，同时保留原项目的规则；发布前确认 Google 登录已启用且 `greytailang.github.io` 在授权域名列表内。
