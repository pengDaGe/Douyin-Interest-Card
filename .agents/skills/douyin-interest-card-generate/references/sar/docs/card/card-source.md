# SAR 宿主源码索引

仅在定制、升级或报错时读取。日常用 [初始化与联合构建](../../sargame.md)。卡端页面从 `card-app/opencard/src/components/sar-game` 导入 `SarTrialMount`。该入口只接入本工程的游戏包和 WASM，宿主界面与运行时从 `@open-dy/vibecoding-sdk-opencard/sar-card` 导入。在游戏工程调整玩法，在宿主入口或样式中调整试玩 UI。

模板由宿主安装的 `@open-dy/vibecoding-sdk-opencard` 提供。可在 `card-app/opencard` 执行 `node -p "require.resolve('@open-dy/vibecoding-sdk-opencard/sar-card')"` 定位 SDK 的 SAR 宿主入口。下面的路径均相对于 `require.resolve('@open-dy/vibecoding-sdk-opencard/build/sar-card')` 所在目录。

| 修改/排查内容 | SDK 文件 |
| --- | --- |
| 页面挂载、实例回调、显示/隐藏 | `host/create-sar-card.tsx` 的 `SarTrialMount` |
| hide 后重开、返回 loading、进度丢失 | 先读[生命周期](lifecycle.md)，联查项目 `src/card/main.ts`、页面可见性接线及 `host/create-sar-card.tsx` / `templates/component/session.ts`；区分游戏 reset、宿主实例重建与真实资源回收 |
| 画布就绪、控件与错误 UI | `host/create-sar-card.tsx` |
| 外层已铺满、画布下方仍有整块留白 | 核对当前安装版本的 `SarTrialMount` 根节点 `.sar-card-host` 是否仍内联固定高度，按[挂载层占用 Body 余高](integration.md#挂载层占用-body-余高)检查宿主分配的实际高度 |
| 主体缩放、素材裁切与显示区域计算 | `presentation.ts` |
| 点击偏移、下半区无响应、瞄准 / `tap` 转发 | 按[点击与画布](integration.md#点击与画布)检查实际 Canvas 的 `onClick`、坐标换算和游戏输入入口 |
| 长按不生效、松开不停、返回后仍连射 | 按[长按与按住操作](integration.md#长按与按住操作)核对公开 handle、按下/结束/cancel、游戏命令与现有帧循环；不能把 `tapCanvas` 当成持续输入 |
| 超时、取消、迟到引擎与重试 | `templates/component/session.ts`、`templates/component/runtime-contract.ts` |
| API 缺失、owner、插件策略 | `card-api.ts`、`templates/component/api-options.ts` |
| 引擎初始化、误走 Web 平台 | `templates/project/entry.ts`、`templates/project/engine.example.ts`、`templates/project/card-platform.ts` |
| 纹理/文字失败、池耗尽 | `templates/component/card-canvas.ts`、`templates/component/canvas-budget.json` |
| Canvas 尺寸、WebGL、UTF-8 与 GLB 兼容 | `templates/project/platform-support.ts` |
| BGM、音效、音量与音频释放 | `templates/project/card-audio.ts`、`templates/project/engine.example.ts` |
| WASM 路径、加载失败 | `templates/component/wasm-loader.ts`、`build-sar-card.mjs` |
| 导出、暂存或同步失败 | `templates/project/build-artifact.mjs`、`build-sar-card.mjs` |

## 升级与构建问题

先确认宿主安装的 OpenCard SDK 提供 `/build/sar-card` 和 `/build/sar-card/init` 两个入口。缺少入口时先按当前 Skill 的依赖升级流程更新 SDK。卡端重新导出时保留现有组件源码，并重新生成引擎和 WASM。升级组件需合并对应模板并重编译。更换引擎版本、Native/Flowspace 路径时核对实际安装接口。

仅在需要维护项目专属引擎适配时，直接运行 `node "${SKILL_DIR}/references/sar/scripts/card/run-sdk.mjs" init "$GAME_DIR" "$APP_ROOT"`，将适配源码放入组件的 `adapter/` 并创建 `scripts/export-sar-card.mjs`。`GAME_DIR` 指向与 `APP_ROOT` 同级的 `sar_game/`。已有导出脚本继续由联合构建调用。

排查 WASM 时，查看[联合构建导出的宿主组件](integration.md#从试玩源码到兴趣卡页面)中的 `sar-card-wasm.json`。SDK 使用这份 schemaVersion 2 清单校验本次导出的实际文件和 SHA-256。WASM 不匹配时重新导出 card 并核对文件哈希。预览仍加载旧文件时分别核对 dist、dist-tt 与实际请求。

## 修复与停止判定

缺文件、旧签名、实例/资源未接线、类型或 lint 失败时修复项目源码，不据此推断不支持 SAR。停止同步/交付失败产物，不停止源码修复；不关闭门禁，不用伪 context、静态图或空实现过检。

正确实例仍缺必需宿主能力、无法隔离引擎版本或验证环境不可用时，停止受影响部分，报告首个错误、实际版本与缺口；可独立完成的部分继续。修复后重新导出并执行对应视图的宿主构建。

## 延迟挂载、纹理与重开

- 卡端按本次画布句柄取 WebGL 上下文，重开时允许宿主复用上下文并更换画布；纹理上传按原始上下文适配一次。业务回调先传原始异常，再通知错误状态。
- 联合构建在宿主同步前按作用域重命名游戏包内的 `Component` 声明及引用。项目自有导出流程继续刷新已识别的历史模板，定制过的入口、挂载和会话需合并相应修复。
- 真机验收记录首次进入、完成一次核心操作、点击再试一次、重开后再次完成操作，并核对两轮日志。分别记录构建、真机试玩和平台综合检查结果。

- 常驻 `SarTrialMount` 按兴趣卡首次可见渲染启动，并持续记录 show/hide；若 Mount 本身在数据返回、tab 切换后才出现，必须由常驻页面向它传 `visible`，隐藏挂载传 `false`，不能等下一次 show 补状态。
- Canvas 按 `canvasMs` 截止时间等待，不另设提前耗尽的轮数。fields 有 node 但尺寸缺失/为零时查询 `boundingClientRect`；每次 native 回调仍受独立超时与取消保护。
- `platform-support.ts` 对 Canvas 来源的 `texImage2D` / `texSubImage2D` 使用同步 `getImageData` 获取真实 RGBA 字节，处理 flipY/预乘并恢复 pixel-store。只支持 `RGBA / UNSIGNED_BYTE`；异步回读、像素缺失或其他格式明确报错。图片对象与已有字节上传保持原路径。
- `Sar.initEngine` 是 Core 一次性初始化。每一轮先用真实公开入口 `SarPlatform.setPlatform` 绑定本轮 platform，再创建 Engine；旧引擎与 platform 完整销毁后才允许同 Core 重开。升级时核对安装包的 setter 与初始化语义；并行卡需隔离 Core，不能互换一个全局平台。
- hide/show 的完整接线与回归按[生命周期](lifecycle.md)执行。`pause/resume` 保留现有引擎；真实资源回收才重新查询并重建，再还原同一局。模板没有通用 SAR 场景序列化能力，项目须实现玩法快照或确定性重放，不能把旧 handle 的 resume 当作资源恢复。
