# SDK 文档

本目录提供 SDK 公开 API 的说明、类型和示例；按当前业务所在工程的目标端查阅。

- 普通小程序、兴趣卡落地页：从 `taro/llms.txt` 按所需 API 查阅。
- Feed OpenCard：从 `opencard/llms.txt` 按所需 API 查阅。
- 图标库：`taro/sdk-api/libraries/lucide-taro.md`，业务从独立依赖 `@open-dy/lucide-taro` 导入。
- `versions.json` 记录文档对应的实际包名、校验版本及公开入口；模板的浮动依赖声明不代表文档自动跟随依赖版本更新。

已有工程升级按 `${SKILL_DIR}/references/common/fullstack.md`「依赖更新」先对照当前 Skill 的模板代码与完整依赖声明，按需更新入口、依赖及锁文件，再重新构建业务工程；不自行查询远端最新版本。`versions.json` 是文档核对信息，升级目标仍以模板和用户明确的版本约定为准。使用文档前核对当前工程的实际安装版本；版本与文档记录不一致或文档信息不足时，以实际安装包的 `exports` / `types` 核对调用，不把旧文档当作新版契约。
