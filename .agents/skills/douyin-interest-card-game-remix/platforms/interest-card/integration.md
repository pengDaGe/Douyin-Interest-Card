# 接入兴趣卡

定位创中 CLI 关联的 card-app/，保留现有工程标识、页面路由和 Feed 配置。卡面与落地页的游戏源码各自随本端宿主构建。

优先跑通创中 CLI 的一段真实玩法，验证加载、输入反馈和退出重进后再扩展关卡。

## 兴趣卡运行环境

卡面和落地页的业务代码按 OpenCard / TT 小程序接口实现。游戏模块、业务依赖和 card-app 业务代码禁止直接使用 `localStorage`、`sessionStorage`、`indexedDB`。迁移时检查原作及引入的依赖。本机记录由宿主 `cache` 保存，云存档由宿主 `server` 保存。输入、音效、网络和资源加载使用目标 SDK 或宿主注入的适配器。

卡面通过 `useCardTaro` 获取当前卡实例的工具。游戏接入常用的有 `getStorageSync` / `setStorageSync`（读写本机缓存）、`request`（请求业务服务）、`uploadFile` / `downloadFile`（传输文件）和 `getSystemInfoSync`（读取系统信息）。落地页按 TT 小程序接口调用，完整能力按端查阅 `douyin-interest-card-capability`。

## WASM 运行时接入

原作使用 Rapier 等 WASM 依赖时，由宿主将实例化回调传入引擎。以 Rapier 为例，在 wasm-bindgen 已生成导入对象的位置调用回调，把返回的实例交回原绑定完成初始化。由实际使用该物理库的端随宿主构建打入 WASM 和绑定代码。

| 入口 | 取得接口与加载模块 |
| --- | --- |
| 兴趣卡 | 在页面渲染时捕获所属页面的 `Taro.getCurrentInstance().page`。优先从 `useCardTaro` 回调传入的实例取 `TTWebAssembly` 对象，门面未暴露该对象时再从同一页面的 `page.tt` 取。保留对象作为方法接收者，调用 `wasm.instantiate('/physics/rapier.wasm', imports)`。路径按本项目实际产物填写。 |
| 抖音小程序落地页 | 在 TT 入口调用小程序的 `TTWebAssembly.instantiate`，传入本端包根路径及原导入对象。 |
| H5 预览 | 在 H5 入口沿用浏览器的 `WebAssembly.instantiate` 和原加载器。 |

检查使用该模块的宿主构建产物，核对包根路径对应的原始 `.wasm` 文件和引擎绑定版本。

回归时关闭全局 WASM，分别用仅在卡门面、仅在当前页面实例暴露接口的环境加载真实模块。检查调用时的接收者、包路径、物理步进和玩家输入，再单独验证 TT 落地页及 H5。用新预览码在原报错手机上复测进入场景和移动，记录真机结果。只有模拟结果时明确标注。

## 画布像素比

卡面通过 `useCardTaro` 注入的当前实例 API 取值，落地页使用 Taro 或 `tt`。读 `api.getSystemInfoSync?.()?.pixelRatio`（卡面实例 API 不提供 `getWindowInfo`），取不到有效正数时默认用 **2**。Three 按兴趣卡 Canvas 3D 示例将渲染像素比封顶为 2。画布布局与触点换算始终使用逻辑尺寸。

## 游戏源码与宿主入口

一个 `card-app/` 承载两个入口。页面或现有宿主组件直接导入本端 `game/index.js`、创建游戏实例。两端按设计各自选 Three 或 Canvas 2D。

```text
card-app/
├── src/                       # 完整落地页
│   ├── pages/                 # 现有游戏页面，负责挂载和宿主生命周期
│   └── game/
│       ├── index.js           # 完整游戏入口
│       ├── gameplay/          # 按复杂度拆分角色、关卡、战斗
│       ├── render/            # 按需拆分场景、特效、游戏 HUD
│       └── assets.json        # 完整玩法的资源清单
├── opencard/src/              # 卡面试玩
│   ├── pages/                 # 挂载试玩，处理单击和进入落地页的按钮
│   └── game/
│       ├── index.js           # 卡面试玩入口
│       └── assets.json        # 只列试玩资源，无外部资源时为 {}
└── server/                    # 复用现有业务服务
```

玩法状态、输入判定、游戏内 HUD、暂停与重开归游戏模块。页面负责画布、输入转发和实例生命周期，通过方法与回调承接存档、排行榜、导航。两端各自持有实例，需要续玩时由宿主显式交接进度。

小型试玩只需入口和清单。卡面可以用 Canvas 2D 复现 Three 落地页的代表性场景，只引入试玩需要的代码和素材。确有相同规则才抽取共享模块，资源清单由各端传入。采用共享模块时，验证创中 CLI 能同步其源码，卡面与落地页各自能完成正式构建。

仅在使用 Three 的端接入 SDK。Three 宿主直接依赖 @open-dy/threejs，CLI 工程用 interest-card-cli deps add 添加，两端均用 Three 时锁定同一解析版本，Three 卡面使用 --target opencard。结合工程随附的 canvas-3d 规范核对当前 SDK。宿主创建 scope 和 renderer，游戏从 context 获得同一实例。

按 [游戏 UI 与宿主界面分工](ui.md) 接入画布输入、加载层和平台控件。业务消息按 [宿主通信](communication.md) 约定；发布资源按 [资源上传](assets.md) 登记。回读实际宿主构建结果，分别记录本地试玩、宿主编译、模拟器和真机的验证情况。

## OpenCard 卡面

在原有 widget-body 中保留 FMP 标记、导航和卡片数据协议。按实测卡槽确定视口，直接挂载可互动的试玩画面。卡内必须提供进入完整游戏的按钮，使用宿主导航打开本项目的实际落地页，独立处理点击，避免穿透到玩法。

- Three：声明 Canvas 能力和 renderOptions.lynx.enableCanvas。WebGL Canvas 首帧挂载且尺寸非零，等 ready 与 useCardTaro 注入后读取 node、rect、size。用 createScopedThreejs 创建 scope，传给卡面游戏入口，直接绘制可玩首帧。按宿主版本支持的点击入口转译为游戏动作，过滤 Feed 滑动误触。
- Canvas 2D 按卡面规范配置画布和点击事件，命中坐标使用 OpenCard 坐标规则。
- 隐藏时暂停循环与声音，重进重置帧时钟，卸载时释放实例。忽略前一实例晚到的通知。背景音乐沿用 Feed 的 BgMusicUrl，由宿主播放；卡面游戏内不另建 BGM 播放器，只播放玩法音效。验证点击反馈、划走重进和进入完整游戏的实际路由。

Three 卡面遵循当前生成模板的事件能力。支持触点转发的版本可据 touchstart/end/cancel 比较按下与松开位置，原迁移参考约 12px 位移过滤 Feed 滑动；只开放点击的版本使用宿主 tap。卡面不绑定连续 move 或 OrbitControls。加载失败可在原画布上重试，先释放失败实例。

## Taro 落地页

挂载完整游戏组件并覆盖 [完整移动端输入](../../design-adaption/fullapp.md)。页面负责 Canvas 尺寸、安全区、加载层和宿主控件。

沿用兴趣卡落地页模板的 `navigationStyle: 'custom'`。背景铺满页面根容器，HUD 的顶部布局复用 `<CustomNavSpace />` 动态避让状态栏、左上角按钮及右上角胶囊，导航中间留给官方关注组件。在游戏页的 `index.config.ts` 显式设置 `navigationBarTextStyle`：首屏顶部浅底用 `'black'`，深底用 `'white'`。动态背景明暗变化大时，用稳定的顶部遮罩保证可读。Canvas 2D 可直接复用模板的 `GAME_ONE_SCREEN_CLASS`、`GAME_STAGE_CLASS` 和 `GAME_CANVAS_FILL_CLASS` 实现一屏布局。

Three 在 ready 后获取 Canvas，创建 scope、renderer，调用本端游戏入口的 createGame。按实测矩形与宿主像素比初始化渲染尺寸。由 renderer.setAnimationLoop 驱动 frame(dt)。尺寸变化同时更新 scope、renderer 和 game.resize，触控取消时结束对应动作。隐藏暂停并重置时钟，卸载依次释放游戏、renderer 和 scope。

Canvas 2D 按兴趣卡模板初始化画布和帧循环，将连续触摸转成游戏动作，避免按钮和画布重复处理同一次输入。

Three 落地页从首帧起保留非零尺寸画布，封面覆盖在画布上。连续触摸按需转发 start、move、end、cancel；重试前销毁旧实例，首帧绘制后收起封面。

## 推送后的双端验证与日志排错

在已关联的工程中确认本轮改动已通过 push 或正在运行的 sync 进入沙箱。执行 `interest-card-cli verify --json`，失败时先看返回的 stdout、stderr 和提示；预览或服务异常时用 `interest-card-cli verify --full --json` 排查。

| 平台预览 | 实际操作 |
| --- | --- |
| 卡面 | 用 `interest-card-cli browser open --shot card` 打开卡面，检查冷启动首屏直出且画面有动态，点一次试玩目标核对反馈，再单独点击卡内按钮，确认进入正确的落地页。 |
| 落地页 | 用 `interest-card-cli browser open --page landing --shot landing` 打开落地页，走完加载、进入游戏、一次核心操作和重开，核对画面与状态。 |

每端回放后、切页前，在当前预览会话执行 `interest-card-cli browser read console --level error` 读取前端运行错误。本轮还要执行 `interest-card-cli logs --errors --json` 拉取沙箱开发服务日志，检查编译和服务端错误。若返回的 `data.hint` 提示服务未运行，按提示恢复服务并重新复现，再读取本次运行的日志。

发现 error 时，按端、触发动作和首条相关错误的堆栈定位原因。修复后重新同步，在受影响端重复同一操作并重读两类日志。画面和交互符合预期、相关错误不再出现后，记录该端通过；环境或日志不可用时，记录未验证项和原因。平台预览和真机结果分别记录。
