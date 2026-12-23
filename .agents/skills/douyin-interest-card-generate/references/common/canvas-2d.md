# Canvas 2D 使用规范

**适用范围**：本专项用于支持 Canvas 的目标。Lynx 主应用先读取 `references/microapp/microapp-lynx/canvas-compatibility.md`：使用 Canvas V2，完成页面配置、节点查询与初始化。具体 context/方法按当前依赖能力核验，不直接复用 DOM、pointer-events、Canvas rAF 等不适用路径。OpenCard Widget 按自身组件与交互规则。


当需求涉及 Canvas 海报生成/保存、持续动画、粒子/轨迹、游戏循环、复杂图表、Canvas 事件坐标换算、Canvas 与 overlay UI 叠层交互时，必须加载并遵循本文件。

> opencard 例外：如果当前场景是兴趣卡 / `opencard/`，以 `${SKILL_DIR}/references/opencard/opencard.md` 和 `taro-dsl.md` 的交互硬约束为准。opencard 可保留点击、tap、touch start/end 等离散交互，但不得生成或运行 Canvas 的拖拽移动、滑动、跟手绘制、全局 `touchmove` / `mousemove` / `pointermove` 监听；本文件中涉及 move/drag 的游戏写法不适用于 opencard。

## 0. 小游戏优先复用模板工具

生成打飞机、躲避、拖拽移动、持续射击等 Canvas 小游戏时，优先使用模板内置工具 `src/lib/canvas-game.ts`：

- `useCanvas2D()`：统一处理 `Taro.createSelectorQuery()`、`ctx`、画布区域缓存、初始化重试、隐藏失效、再次显示重建与失败态
- `useFrameScheduler(visible?, canvasRef?)`：统一处理 Canvas 节点 rAF / 全局 rAF / `setTimeout` fallback、成对取消、隐藏停帧与清理
- `useGameVisibility(initialVisible)`：在常驻页面记录显示/隐藏，向延迟挂载的游戏子组件传递当前可见状态
- `toCanvasPoint()`：基于缓存的 `canvasRectRef.current` 做触摸/鼠标坐标换算
- `GAME_ONE_SCREEN_CLASS` / `GAME_STAGE_CLASS` / `GAME_CANVAS_FILL_CLASS`：一屏游戏布局类，避免页面出现滚动条
- `GAME_OVERLAY_PASSTHROUGH_CLASS` / `GAME_OVERLAY_INTERACTIVE_CLASS`：overlay 事件透传与按钮可点区域类

页面/组件仍需自行保存业务状态，但长生命周期逻辑必须读 `gameStateRef.current`、`targetRef.current` 等 ref；UI 显示条件必须读 React state。拖拽类游戏必须把最新触点写入 `targetRef.current`，渲染循环从 ref 读取目标位置，禁止只在事件回调里临时改 state 后依赖下一帧自然同步。

Canvas 小游戏页面默认必须在一屏内完成，不要把整页放进 `ScrollView`，也不要把排行榜、说明、按钮堆到画布下方造成滚动。将开始菜单、暂停、结算、排行榜、操作提示做成 Canvas 上方 overlay 或固定在同一个 `game-stage` 内；内容过多时优先压缩文案/改成弹层/分页，不牺牲一屏操作。

需要“按键操作”的小游戏（如俄罗斯方块、贪吃蛇、平台跳跃、射击）必须提供小程序可用的屏幕按键：上、下、左、右及必要动作键（旋转、发射、跳跃、暂停等）都要显式渲染为可点击/可触摸控件，热区不小于 44px。

## 1. 先判断是否真的需要 Canvas

- 只有在以下场景优先选择 Canvas：持续动画、粒子/轨迹、游戏循环、复杂图表、CSS 难以表达的动态图形
- 普通装饰图形、静态卡片、简单进度条、按钮与图标优先使用 `View` + Tailwind / 现有 UI 组件
- 若使用 Canvas，按 Taro 小程序语义初始化与换算坐标；**禁止**按浏览器 DOM 思路写 H5 专属分支

## 2. 统一通过 Taro 查询 Canvas，不要直接依赖 DOM API

- 普通小程序用 `Taro.createSelectorQuery()`。OpenCard 用 `useCardTaro` 回调提供的实例调用 `taro.createSelectorQuery()`。
- `Canvas` 组件显式写 `type="2d"`，不要省略
- 初始化至少同时获取两类信息：
- 1. `fields({ node: true, size: true })` 用于拿 `canvas node` 与逻辑尺寸
- 2. `boundingClientRect()` 用于拿显示区域，供触摸/点击坐标换算
- **禁止**编写 `document.getElementById('...')`、`document.querySelector()`、DOM `ref.current.getContext('2d')` 等浏览器 API
- 不要在关键逻辑中依赖 `e.target.getBoundingClientRect()`、DOM ref 直取 canvas、`document.querySelector()`
- **`selectorQuery` 前 Canvas 必须已挂载。** `useReady` 只用于首屏已渲染的 Canvas。分页、tab、步骤、数据未返回等条件卸载时，禁止在 `useReady` 里 init：有限重试补不上「节点不存在」。优先让 Canvas 常驻，非当前视图用 CSS 隐藏且保持非零尺寸；必须条件挂载时，在节点入树后的 `useEffect` 中 init 并继续重试。`useCanvas2D()` 的自动 `useReady` 同样只适用于已挂载画布，否则改为调用它返回的 `initCanvas`。

**OpenCard 首屏画布**

首轮 `useDidShow` 可在预加载时触发，滑入不会补发。复用 [§2.4 的 useOpenCardCanvas](canvas-3d.md#24-opencard-taro-dsl) 和对应 React、Taro Hook 导入。画布尺寸为零时等进入视口再查，低频复查兜底。隐藏或卸载时停止观察和复查。已有初始化 Hook 时合入原逻辑，避免重复注册。

```tsx
// 常驻页面内，配合 <Canvas id="game-canvas" type="2d" />。draw 读取当前进度。
type GameCanvas = {
  node: { getContext(type: '2d'): CanvasRenderingContext2D | null };
  width: number;
  height: number;
};
const { failed, retry } = useOpenCardCanvas<GameCanvas>('#game-canvas', (_, info) => {
  const ctx = info.node.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');
  draw(ctx, info.width, info.height);
  return () => releaseCanvas(); // 停止绘制，清空旧 ctx，不重置游戏进度
});
```

**普通小程序示例**

```tsx
import { useCanvas2D } from "@/lib/canvas-game";

const GAME_W = 600;
const GAME_H = 400;
const {
  canvasRef, ctxRef, canvasRectRef,
  canvasReady, canvasInitFailed, canvasVersion, initCanvas,
} = useCanvas2D({
  canvasId: "game-canvas",
  logicalWidth: GAME_W,
  logicalHeight: GAME_H,
});
```

默认首屏 Canvas 由 Hook 在 `useReady` 初始化，再次 `useDidShow` 时重新获取节点；条件挂载的 Canvas 在节点入树后的 effect 中调用 `initCanvas()`。自写初始化时也必须实现下一节的隐藏、恢复与异步失效保护，不能只在 `useReady` 获取一次。

延迟挂载的子组件可能错过首次 `show` / `ready`，宿主不会重放这些历史事件。页面必须在异步/条件 gate 之前调用 `useGameVisibility`，把同一份 `visible` 传给 `useCanvas2D({ visible, ready })` 与 `useFrameScheduler(visible, canvas.canvasRef)`。初始值依据宿主当前可见状态；首屏可见页面传 `true`，隐藏挂载传 `false`。`ready` 表示画布已入树，条件 Canvas 撤下时置 `false`；不得把「数据准备好」当作节点已存在。

```tsx
// 常驻页面；不要把此 Hook 放入延迟出现的 Game 子组件。
const visible = useGameVisibility(true);
return dataReady ? <Game visible={visible} /> : <Loading />;

// Game 内：Canvas 在本次渲染始终存在，不再等待已错过的 useReady。
const canvas = useCanvas2D({
  canvasId: "game-canvas", logicalWidth: 600, logicalHeight: 400,
  visible, ready: true,
});
const scheduler = useFrameScheduler(visible, canvas.canvasRef);
```

手动调用 `initCanvas()` 也会登记就绪状态，之后的 hide/show 可恢复；但单靠子组件生命周期无法推断挂载前是否已经隐藏，延迟子组件仍必须传页面可见状态。

### 2.1 隐藏后必须恢复游戏

- `useDidHide` 停止游戏帧循环、计时器、音频与持续输入，保留当前关卡、分数、角色位置及业务状态；隐藏前正在运行才在回来后继续，用户手动暂停或已经结束的游戏保留原状态。
- 隐藏可能导致宿主销毁 Canvas，旧 `canvas`、`ctx`、图片纹理等绘图资源不能继续使用。清空旧引用、将 `canvasReady` 设为 `false`，取消初始化重试，并使尚未完成的查询、资源加载和帧回调失效，避免它们在恢复后写回旧资源。
- `useReady` 通常只触发一次。每次 `useDidShow` 都要在页面 ready、Canvas 节点已入树且有非零尺寸后重新查询 node、context 和 rect；节点暂不可用时有限重试。首轮 show 早于 ready 时由 ready 补初始化，不能在隐藏期间初始化。
- 新画布就绪后，从保存的业务数据恢复绘图资源并立即重绘一帧，再启动唯一一条循环。重置上一帧时间，隐藏期间不累计物理步进或游戏倒计时；不能对已销毁的游戏实例只调用 `resume()`，也不能把重新初始化画布写成新开一局。
- `useCanvas2D()` 每次成功初始化都会更新 `canvasVersion`。恢复 effect 必须依赖 `canvasVersion`，不能只依赖 `canvasReady` 或空依赖：快速 hide/show 可能被 React 合并，布尔值仍然为 `true`，但画布已经更换。
- `useFrameScheduler()` 隐藏时取消帧并拒绝后台调度，显示后允许调度；业务循环由画布恢复 effect 重启。其他业务计时器、音频、输入及异步资源由页面按同一生命周期管理。
- 卸载时完整释放资源。若宿主会卸载整个页面，而产品要求再次打开仍保留进度，应在销毁前保存可序列化快照，并在新实例中读取，不能依赖旧 ref。

下面片段放在游戏页面中；`gameStatus` 是 UI 状态，`gameStateRef` 保存完整业务进度，`drawGame` / `updateGame` 是页面用 `useCallback` 保持稳定的绘制和更新函数。使用 `ctxRef.current` 获取新 context；图片等资源也须绑定到本轮画布，异步恢复完成前不要启动循环。

```tsx
const { scheduleNextFrame, cancelScheduledFrame } = useFrameScheduler(undefined, canvasRef);

useEffect(() => {
  if (!canvasReady || !ctxRef.current) return;
  let active = true;
  let previousTime: number | null = null;

  const render = () => {
    const ctx = ctxRef.current;
    if (ctx) drawGame(ctx, gameStateRef.current);
  };
  const frame = (time: number) => {
    if (!active || !ctxRef.current) return;
    const dt = previousTime === null ? 0 : Math.min(time - previousTime, 50);
    previousTime = time;
    updateGame(gameStateRef.current, dt);
    render();
    if (gameStateRef.current.status === "playing") scheduleNextFrame(frame);
  };

  render(); // 先恢复首帧；暂停、结束画面也要重绘。
  if (gameStateRef.current.status === "playing") scheduleNextFrame(frame);
  return () => {
    active = false;
    cancelScheduledFrame();
  };
}, [canvasReady, canvasVersion, gameStatus, ctxRef,
    drawGame, updateGame, scheduleNextFrame, cancelScheduledFrame]);
```

验收至少覆盖连续两次「进入 → 运行 → 隐藏 → 返回」，包括宿主换掉 Canvas 节点、初始化未完成即隐藏、快速 hide/show、手动暂停后返回；确认进度保留、恢复首帧可见、只运行一条循环，且隐藏或卸载后无后台更新。

### 图片导出与保存

小程序页面（`microapp`）生成并保存图片时，按配套能力 Skill 中的 `microapp-canvas-save-image` Flow 实现：从 `references/microapp/flow-index.json` 读取流程入口，依次完成图片导出、文件写入和相册保存。OpenCard 的图片保存能力按其场景索引和运行时约束使用。

## 3. 分离“逻辑尺寸”和“显示尺寸”，不要只靠 `height: auto`

- `canvas.width / canvas.height` 或 `width` / `height` 属性用于定义**逻辑绘制分辨率**
- 样式层负责定义**显示尺寸**
- 小程序端不要只写 `width: 100%; height: auto` 或只依赖 `aspect-ratio`，这类写法并不总是稳定
- **必须给 Canvas 或其外层容器明确可见高度**，否则容易出现“逻辑上有画布，视觉上高度为 0”的黑屏
- 需要等比缩放时，优先给外层容器固定宽高或同时给 Canvas 写明确 `width` 与 `height`
- **小游戏页面必须避免滚动条**：根容器用 `GAME_ONE_SCREEN_CLASS`，游戏区域用 `GAME_STAGE_CLASS`，Canvas 用 `GAME_CANVAS_FILL_CLASS`；不要使用整页 `ScrollView`、`min-h-screen` 加内容自然撑高、或画布外再追加大段说明/榜单。

```tsx
import {
  GAME_CANVAS_FILL_CLASS,
  GAME_ONE_SCREEN_CLASS,
  GAME_STAGE_CLASS,
} from "@/lib/canvas-game";

return (
  <View className={`${GAME_ONE_SCREEN_CLASS} bg-[#0a0a1a]`}>
    <View className={GAME_STAGE_CLASS}>
    <Canvas
      id="game-canvas"
      type="2d"
      width={String(GAME_W)}
      height={String(GAME_H)}
      className={GAME_CANVAS_FILL_CLASS}
    />
    </View>
  </View>
);
```

## 4. 持续渲染不要假设 `requestAnimationFrame` 或全局对象一定可用

- **禁止从沙箱遮蔽的全局对象读取帧调度 API**：小程序 / OpenCard 逻辑层沙箱会将 `globalThis`、`window`、`document`、`self` 遮蔽为 `undefined`，禁止写 `globalThis.requestAnimationFrame`、`window.requestAnimationFrame` 等形式，否则会在进入降级分支前直接抛出 `TypeError: Cannot read properties of undefined`
- **按三级优先级选择成对可取消的帧调度器**（优先复用引擎或模板 `useFrameScheduler`；若当前目标运行时的 Canvas 兼容规则声明不支持 Canvas 节点 rAF，直接跳过第 1 级）：
  1. 当前有效 Canvas 2D 节点上成对可用的 `canvas.requestAnimationFrame` / `canvas.cancelAnimationFrame`（必须通过方法调用保留接收者 `this === canvas`，禁止解构后裸调）
  2. 全局成对可用的 `typeof requestAnimationFrame === "function" && typeof cancelAnimationFrame === "function"`
  3. 均不可用或仅单边可用时，退回可取消的 `setTimeout(..., 16)` / `clearTimeout`
- **排帧时保存成对取消闭包，句柄 `0` 有效**：把当次排帧对应的取消闭包与句柄一并保存，避免 `onHide` / 卸载清空 `canvasRef.current` 后漏取消旧节点上的挂起帧，不要在清理阶段回读 `globalThis` 或已清空的 `canvasRef.current`；句柄判空统一用 `!== null`，禁止 `if (rafRef.current)`
- 只有在 `ctx` 与 `canvasReady` 就绪后才启动循环
- 当前允许渲染时，在切换到需要持续绘制的状态前，先主动 `render()` 一帧，再启动循环，避免覆盖层消失后首帧未绘制导致空白或黑屏
- 手动管理循环时，卸载或暂停必须清理该循环持有的全部挂起帧与定时器句柄；已有引擎的暂停/恢复机制按下述生命周期要求使用
- 若循环在 `useReady` / `useEffect` 中创建，要把它视为长生命周期回调，不能假设它会自动读到最新的 React state

以下示例仅展示需要手动调度时的排帧与取消入口，沿用工程原有接口；完整循环还须应用下述生命周期与旧回调归属约束。引擎已有有效 pause/resume 时使用引擎接口。

```tsx
import { useFrameScheduler } from "@/lib/canvas-game";

const { scheduleNextFrame, cancelScheduledFrame } = useFrameScheduler(undefined, canvasRef);
// 结合上面的 canvasVersion 恢复 effect 使用；自写调度器也要有隐藏停帧与旧回调失效保护。
```

### 持续渲染的生命周期处理

生成或修改持续渲染循环时，先查阅当前工程所用引擎或调度器的文档及实现，确认已有暂停/恢复接口及其作用范围。

- onHide：暂停所有活跃的渲染循环，避免后台持续渲染，并打印日志。
- onShow：恢复因 onHide 暂停的渲染循环，并打印日志。

实现要求：

- 优先使用引擎已有的 pause/resume 机制；如果引擎支持，则不要额外操作 rAF。
- 仅当引擎不支持暂停/恢复时，才手动取消 pending rAF，并在 onShow 时重新调度。
- 保证生命周期切换幂等，避免重复启动或遗漏恢复。
- 尽量最小改动，保留原有运行状态，不影响非渲染任务。

按工程实际生命周期 API 接入（如 Taro 的 useDidHide / useDidShow），沿用工程现有实现与业务状态。已有接口行为不明确时，先核对并如实说明不能确认的部分，不猜测暂停语义。

交付前围绕修改处检查：隐藏后停止渲染、显示后正常恢复、重复切换不增加循环、原有运行状态及非渲染任务不受影响。保留实际执行的验证证据；未运行的检查标记为未验证。

### 补充：Timer 渲染与异步恢复约束

以下约束细化本节的暂停范围、幂等及状态保留要求；只修改本次渲染链和生命周期接线，沿用工程结构、现有接口与业务行为。

- **查实际调度链**：列出 rAF、`_raf`/polyfill、递归 `setTimeout`、渲染 `setInterval`、fallback、watchdog、revive/probe 和 Canvas 初始化重试及对应取消入口。`_raf` 可能由 Timer 实现；原生 Canvas rAF 自动暂停不覆盖它。有效引擎继续只用 pause/resume；已有 suspend/resume 漏停时最小修正内部，页面仍走原接口。
- **暂停全部渲染资源**：hide 后受控 rAF/Timer/interval 的 pending 数为 0，包含健康探针；保留 interval 再在回调里判 hidden 返回仍是后台运行。非渲染业务 Timer/网络保持原语义。宿主 hide 只由对应 show 解除，`document.hidden=false`、wake/start、探针和迟到 effect 不得解除它。隐藏后才创建的调度器也继承当前可见性，不排空帧或探针。
- **恢复幂等与归属**：首次 hide 保存活跃对象，重复 hide 不覆盖；show 仅恢复本次暂停且仍允许运行的对象。重复 show 不改 pending/世代，不强制刷新 Canvas；用户暂停、待机、结束、销毁保持原状态。hide/show 打印实际暂停/恢复结果。新建健康探针也只发生在真正恢复时。
- **旧回调先验归属**：每次排帧持有 ticket，回调先校验再清自己的句柄；旧回调连清零也不能做。watchdog 放弃 rAF 改挂 fallback 时同样失效旧 rAF ticket；tick 内 hide 后不能再挂 revive Timer。句柄用 null 判空，0 有效。hide/stop 的清理覆盖完整资源清单，销毁后不可复活。
- **页面异步入口同样受控**：绘制公共入口检查 hidden/disposed/ctx。Canvas 初始化用独立世代，hide、卸载、新的强制初始化使旧 query/retry 失效；回调校验后才能写 ctx/ready/尺寸/句柄。show 未 ready 时重试冷初始化；hide→show 后到达的旧查询、卸载后查询不能写入。只测调度器不能代替页面接线验收。
- **保留动画时间**：逐项查开场、蓄力、跳跃等 `now-startAt` 时间起点。每次实际暂停重置帧基准，恢复首帧不追赶，100ms 短暂停也一样；墙钟动画平移起点或累计有效 dt。`maxDt`/`gap>500ms` 不足以冻结动画。用户暂停与 hide 重叠时，首次停止记时，全部暂停解除且实际恢复时只补偿一次；不改业务 status/分数/位置/蓄力。

**交付前执行真实代码的行为断言，失败先修复，再运行，全部适用项通过后导出。** 修复已有问题时，以用户原始源码做前后对照；不能换新游戏、复制一份简化实现或用页面字符串匹配代替。输入只有相关模块时执行这些真实模块，外部依赖可 stub 并说明范围。

| 层 | 必测场景与断言 |
| --- | --- |
| 调度器四路径 | 原生 rAF、Timer 模拟 rAF、缺失 rAF、rAF 永不回调；运行→hide→等待超过探针周期，绘制不增且渲染 pending=0；show 恢复 |
| rAF 缺取消接口 | 有 `requestAnimationFrame` 但无 `cancelAnimationFrame` 时，使用可取消的 Timer fallback；前台正常绘制，hide 后渲染 pending=0，show 恢复 |
| 幂等/归属 | 多轮 hide/hide/show/show，重复 show 的 pending IDs 不变；多个活跃循环恰好恢复一次；原已暂停/未启动/已结束保持状态 |
| 旧回调 | hide→show 后投递取消的旧帧、watchdog 切 fallback 后投递旧 rAF、tick 内 hide；不绘制、不改新句柄、不复活，最后 hide 后 pending=0；句柄从 0 开始 |
| 页面实际回调 | 执行真实 init/show/hide/effect/render/unmount：隐藏期 query 返回、hide→show 后旧 query 返回、冷初始化恢复、迟到 effect、重复 show、卸载后 query；断言 Canvas 写次数、query 数和 pending 数 |
| 状态/时间/业务 | 动画中 hide 100ms/数秒再 show，开场/蓄力等实际进度保留；用户暂停重叠后继续；对象/分数/位置不重置；业务 Timer 实际到期与请求完成不受影响；日志完整 |
| 有效引擎 | pause/resume 控制全部活跃引擎并保留用户暂停；额外 rAF/渲染 Timer 调用为 0 |

保留可复跑脚本、命令和断言结果。**没有 tick 不等于 Timer 已清理；调度器通过不等于页面通过。** 未执行的适用项继续补测，环境确实无法执行时明确未验证，不报通过。源码受控回放、完整构建和真实宿主验收分别记录。


**修复旧代码时逐个检查下列语句，发现对应形状就局部修正；最终列出每项的实际函数和测试结果：**

| 易漏的原代码形状 | 必须完成的局部处理 |
| --- | --- |
| `start()` 内 `suspended = false` | start 保留隐藏状态；仅 show/resume 可解除。创建于隐藏期时先传当前可见性或 suspend，再 start；stop/destroy 设独立终态，start 不能清它 |
| watchdog 清 rAF 后直接把原 ticket 给 fallback | 取消旧帧时递增 ticket，fallback 捕获新 ticket；旧 rAF 在修改 pending 前直接返回 |
| `cb(); armRafReviveProbe()` | cb 可能触发 hide；probe 的注册入口先检查 stopped/suspended/disposed，旧 probe 回调也校验归属后再清句柄 |
| 页面 `onShow` 开头直接设 visible=true 然后强制 init | 首次 show 检查画布是否已就绪，不能用初始 visible 值跳过。重复 show 不重新初始化 |
| `progress = (now - startAt) / duration` | 保存真实暂停起点，在恢复时将**每个进行中的动画** startAt 加上暂停区间；例如开场 intro 的 startAt 也要补偿，不能只修 chargeStart 或物理 dt |
| cleanup 只 clearTimeout，没有使 query 失效 | cleanup 第一时间设 disposed、递增 init epoch；render/init/query/effect 入口都检查 disposed。测试要在 cleanup 后投递原 query 并确认写入数和 pending 均不增加 |

验证脚本必须执行上述分支。页面没有完整工程时可转译原 TSX，mock Hook/Canvas 并捕获真实 init/show/hide/cleanup 处理函数；不能降级为 `source.includes(...)` 后声称该项通过。


**导出前最后一轮检查（含引擎路径）：** 对所有仍未执行的适用项先写最小行为测试，再导出。逐项给出“实际函数、操作序列、可观察断言、执行结果”；源码字符串匹配只计静态检查，不计行为通过。

- `resumeByUser`/点击继续与 `onShow` 共用可见性和销毁守卫：隐藏时只更新用户意愿并登记待恢复对象，等 show 再调用引擎 resume；销毁后所有启动入口都返回。实际测试 hide→用户继续→show/show 和 dispose→用户继续，分别断言恢复前 0 次、恢复后 1 次、销毁后 0 次 resume。
- 若恢复帧仍只用 `gap > frozenThresholdMs`，补实际 hide 的恢复标志并重置 lastFrameAt/lastLoopAt；测试 hide 100ms 后首帧按正常单帧步长继续。若 stop 尚无独立终态，补终态并测 stop→start/resume/wake 均无 pending。
- 若还存在 `introView.startAt` 等墙钟动画而 hide/show 未补偿，则本次修复未完成。真实测试把动画推进一部分→hide 3 秒→show→再渲染一帧，断言仍 active 且进度只增加一帧；逐个 now-startAt 项同样验证。
- 页面代码的行为测试可用本机已有 TypeScript `transpileModule` 转译 TSX，并 stub React/Taro Hook、Canvas 和缺失模块；捕获并执行真实组件函数与生命周期处理器。完整工程缺失时继续这条路径，交付结论按实际执行范围写。

hide 优先暂停现有调度器并保留其时钟状态；若清 ctx/ready 导致 effect 销毁并重建调度器，必须显式传递暂停/恢复首帧信息和动画时间补偿。实际恢复帧继续遵守原 maxDt，蓄力时间不包含后台间隔；hide、真实 show 的日志分别在本次事件内验证，不能借用首次或重复 show 日志。强制初始化替换旧 query/retry 时同步取消旧 retry 句柄，避免失效回调留下句柄导致新重试无法启动。

原有前台 rAF 恢复探测、动态帧率等行为必须保留：只在 hide 停止探针，在前台 fallback 期间仍按原周期重试 rAF；不能删除恢复机制或保留未使用的配置字段来通过清理验收。show 后若重建调度器，恢复此前帧率配置；页面 Canvas 重试句柄同样用 null 判空，0 是有效句柄。

页面幂等守卫必须在副作用之前：重复 hide 直接记录并返回，不能提前补偿或清除暂停起点；init 的 hidden/disposed 检查置于 Taro 就绪检查之前。非强制重复 init 保留正在等待的 query/retry 及其世代；强制替换先取消并清空旧 retry（包含句柄 0），再失效旧世代并建立新链，禁止覆盖尚未取消的句柄。

watchdog 改挂的 fallback 与普通 fallback 采用相同回调守卫：旧 ticket 校验失败时立即结束整个回调，不能随后调用 revive/probe 注册函数。验收应在 watchdog 刚改挂、fallback 尚未执行时保存该回调，再 hide→show→投递旧回调，确认新循环 pending IDs 不变。

### 复用行为验收脚本

改动匹配 `createCardRenderScheduler` 接口的独立调度器时，执行本 Skill 的 `scripts/verify-card-render-scheduler.cjs <调度器绝对路径> [原始文件路径]`（Node ≥22.13）；脚本会执行 38 项真实行为断言。原始 V553 指尖谜题页面同时执行 `scripts/verify-fingertip-page.cjs <源码根目录> [原始源码根目录]`，覆盖真实页面与调度器的 26 项行为。页面脚本是该案例适配器；其他源码结构应沿用同样的可观察断言编写对应适配器，不改接口来迎合测试。

匹配 `createCard(RenderEngine[], Services)` 的已有引擎模块，执行 `scripts/verify-card-render-engine.cjs <模块绝对路径>` 的 15 项行为验收。必须分别覆盖“hide 前正在运行”和“hide 前已被用户暂停”后在隐藏期点击继续，两者都要在 show 后恢复且只恢复一次。其他接口用同等真实模块适配器。

页面脚本依赖 TypeScript。优先复用工程依赖；若当前任务只有两个模块且缺依赖，在临时目录执行 `npm install --prefix /tmp/card-lifecycle-verify --no-save typescript@5.8.3`，用 `NODE_PATH=/tmp/card-lifecycle-verify/node_modules node <脚本> <源码根目录>` 运行。失败项反馈到实际模块，局部修复并重复原命令；保留首次失败和最终结果。测试脚本不代替引擎文档核对或真实宿主验收。

## 5. 长生命周期回调不要直接读取 React state，必须同步到 ref

- 只要存在常驻渲染循环、动画回调、计时器、事件订阅或异步回调，就不要在回调内部直接依赖 `mode`、`status`、`progress`、`score` 这类 React state
- 原因：长生命周期回调通常在初始化阶段创建闭包，后续交互触发状态更新后，回调仍可能读取旧值，表现为“UI 状态变了，但 Canvas 仍停在旧画面或不刷新”
- 正确做法：保留 UI 渲染所需的 `useState`，同时用 `useRef` 镜像一份运行时状态；长生命周期逻辑只读 `ref.current`
- 进入某个绘制状态、结束某个流程、重置数据等关键动作，除了 `setState`，还要同步更新对应 `ref.current`
- **禁止模式**：在 `useReady` 里启动 `renderLoop()`，而 `renderLoop()` 内部直接写 `if (mode === 'active')`
- **禁止模式**：交互后只调用 `setMode('active')`，却没有保证循环或回调读取的是最新状态

```tsx
const [mode, setMode] = useState<"idle" | "active">("idle");
const [progress, setProgress] = useState(0);
const modeRef = useRef<"idle" | "active">("idle");
const progressRef = useRef(0);

useEffect(() => {
  modeRef.current = mode;
}, [mode]);

useEffect(() => {
  progressRef.current = progress;
}, [progress]);

const activate = () => {
  progressRef.current = 0;
  modeRef.current = "active";
  setProgress(0);
  setMode("active");
};

const renderLoop = () => {
  if (modeRef.current === "active") {
    // update + render
  }
};
```

## 6. 交互触发与循环启动要解耦

- 不要把“用户交互触发状态切换”和“首次创建渲染循环”强耦合在一起
- 更稳的模式是：Canvas 就绪后先建立稳定的渲染机制；交互只负责重置数据并切换状态
- 若不采用常驻循环，则也必须保证交互触发时显式执行目标状态的首帧渲染并启动循环，不能只依赖状态变化“自然生效”
- 当 `canvasReady` 为 `false` 时，交互不应切换到依赖 Canvas 的状态，避免覆盖层消失但画布还没准备好
- **关键判断**：交互后只看到空白或黑底，通常不是交互逻辑本身错了，而是“覆盖层消失了，但 Canvas 还没有成功渲染目标状态的首帧”

## 7. 事件坐标必须基于缓存的画布区域换算

- 不要假设事件对象一定包含浏览器风格的 `clientX/clientY`
- 触摸/鼠标事件统一兼容读取：优先 `touch.x/y` → `touch.clientX/clientY` → `touch.pageX/pageY` → `e.clientX/clientY` → `e.pageX/pageY`
- 坐标换算应使用查询并缓存下来的 `canvasRectRef.current`
- 如果页面布局会变化，重新测量 `boundingClientRect()`，不要长期使用初始值
- 若鼠标按下同时代表“开始拖拽 / 开始射击 / 开始绘制”，必须把起始逻辑传给 `getMouseDragBindProps({ onStart })`；不要只传 `onMove`，否则会只移动不触发开始态。

```tsx
import { getPointerPoint, getMouseDragBindProps } from "@/lib/pointer";

const handlePointerStart = useCallback((e: any) => {
  const point = getPointerPoint(e);
  if (!point) return;

  const rect = canvasRectRef.current;
  const clientX = point.clientX;
  const clientY = point.clientY;

  const x = ((clientX - rect.left) / rect.width) * GAME_W;
  const y = ((clientY - rect.top) / rect.height) * GAME_H;

  // 开始拖拽、开始射击、开始绘制等只应在起始事件里触发
  gameRef.current.setTarget(x, y);
  gameRef.current.setShooting(true);
}, []);

const handlePointerMove = useCallback((e: any) => {
  const point = getPointerPoint(e);
  if (!point) return;

  const rect = canvasRectRef.current;
  const x = ((point.clientX - rect.left) / rect.width) * GAME_W;
  const y = ((point.clientY - rect.top) / rect.height) * GAME_H;
  gameRef.current.setTarget(x, y);
}, []);

const handlePointerEnd = useCallback(() => {
  gameRef.current.setShooting(false);
}, []);

// 触摸：onTouchMove/onTouchStart；需要鼠标拖拽时注入 getMouseDragBindProps
// ⚠️ CRITICAL：getMouseDragBindProps 的 onMouseDown 会在 Canvas DOM 上注册全局 mousemove/mouseup。
// 若 Canvas 上方有 overlay UI（菜单/结束弹窗等），Canvas 事件会先于 overlay onClick 触发，导致按钮失效。
// 必须根据业务状态动态控制 pointerEvents 和 getMouseDragBindProps 是否注入（见下方规则 8）。
<Canvas
  id="game-canvas"
  type="2d"
  onTouchStart={handlePointerStart as any}
  onTouchMove={handlePointerMove as any}
  onTouchEnd={handlePointerEnd as any}
  {...getMouseDragBindProps({
    enabled: true,
    onStart: handlePointerStart,
    onMove: handlePointerMove,
    onEnd: handlePointerEnd,
  })}
/>
```

## 8. Canvas 与 Overlay UI 的指针事件冲突（CRITICAL）

当 Canvas 上叠加菜单、结束弹窗等 React overlay 时，**必须避免 Canvas 事件拦截 overlay 按钮点击**：

### 8.1 核心原则：UI 渲染用 State，逻辑读取用 Ref

- **State 用于 UI 渲染**：`isPlaying`、`canvasReady` 等控制 UI 显示/隐藏的状态**必须使用 `useState`**，不能用 ref
- **Ref 用于长生命周期逻辑**：渲染循环、动画回调等需要读取最新值但不触发重渲染的场景用 ref
- **同步机制**：当状态变化时，用 `useEffect` 同步到 ref，确保两边一致

```tsx
// ✅ 正确：UI 渲染用 state，逻辑读取用 ref
const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
const isPlayingRef = useRef(false);

// 派生状态用于 UI 渲染（必须有，不能直接用 ref 做条件渲染！）
const isPlaying = gameStatus === 'playing';

// 同步到 ref 供渲染循环读取
useEffect(() => {
  isPlayingRef.current = isPlaying;
}, [isPlaying]);

// ❌ 错误：直接用 ref 做 UI 条件渲染，状态变化不会触发重渲染
{isPlayingRef.current && <Overlay />}  // 永远不会更新！

// ✅ 正确：UI 条件渲染用 state
{isPlaying && <Overlay />}
```

### 8.2 Canvas 事件控制

- **`pointerEvents` 控制**：非游戏交互状态必须给 Canvas 加 `style={{ pointerEvents: 'none' }}`
- **`getMouseDragBindProps` 条件注入**：只在 `isPlaying` 状态才展开，非游戏状态传空对象 `{}`
- **`canvasReady` 守门**：Canvas 初始化完成前禁用按钮，用加载状态文案
- **overlay 透传**：游戏进行中，Canvas 上方的全屏 UI 根容器必须是 `pointerEvents: 'none'`；只有暂停按钮、开始/结束弹窗等真实可点击元素设置 `pointerEvents: 'auto'`

```tsx
// ✅ 正确：非游戏态 Canvas 让路给 overlay
<Canvas
  style={{ pointerEvents: isPlaying ? 'auto' : 'none' }}
  onTouchStart={handlePointerStart as any}
  onTouchMove={handlePointerMove as any}
  onTouchEnd={handlePointerEnd as any}
  {...(isPlaying
    ? getMouseDragBindProps({
        enabled: true,
        onStart: handlePointerStart,
        onMove: handlePointerMove,
        onEnd: handlePointerEnd,
      })
    : {})}
/>

// overlay 按钮：canvasReady 前禁用并展示加载态
<View
  onClick={canvasReady ? handleStart : undefined}
  style={{ opacity: canvasReady ? 1 : 0.5 }}
>
  <Text>{canvasReady ? '开始游戏' : '加载中...'}</Text>
</View>

// ✅ 正确：游戏进行中的 overlay 根容器透传事件，只让按钮可点
<View className="absolute inset-0" style={{ pointerEvents: "none" }}>
  <View
    onClick={handlePause}
    className="absolute right-3 top-3 h-10 w-10"
    style={{ pointerEvents: "auto" }}
  >
    <Text>暂停</Text>
  </View>
</View>

// ❌ 错误：全屏 pointer-events-auto 会盖住 Canvas，拖拽永远到不了 onTouchMove/onMouseDown
<View className="absolute inset-0 pointer-events-auto">
  <GameHud />
</View>

// ❌ 错误：用 ref 做条件渲染，状态变化不触发更新
<Canvas
  style={{ pointerEvents: isPlayingRef.current ? 'auto' : 'none' }}  // 永远保持初始值！
  {...(isPlayingRef.current ? getMouseDragBindProps(...) : {})}      // 不会响应状态变化
/>
```

### 8.3 overlay 单一来源

如果父页面已经渲染开始/暂停/结束弹层，Canvas 子组件不要再渲染同状态的全屏提示层；否则子组件 overlay 会盖住父页面按钮，表现为按钮点不中或点了无反应。

## 9. 原生 Canvas 组件需要降级与验收

### 9.1 失败兜底

- 初始化失败时展示空态提示
- 不要为「非 H5/非某宿主」再写一套独立 UI 分支；失败即提示即可

### 9.2 自检清单（必须逐项确认）

| 序号 | 检查项 | 常见问题 |
|------|--------|----------|
| 1 | 交互触发后是否能立即看到目标状态的首帧 | 首帧未绘制导致空白/黑屏 |
| 2 | 触摸/点击坐标是否与视觉位置一致 | 坐标换算错误导致偏移 |
| 3 | 暂停/恢复后是否会重复启动多个循环 | RAF/setTimeout 未清理导致多个循环 |
| 4 | 是否能稳定拿到 `ctx` | 初始化时序导致失败 |
| 5 | 画布是否有明确可见尺寸 | `height: auto` 导致高度为0 |
| 6 | 是否彻底避免 `document.getElementById` / `document.querySelector` | 小程序端不支持 DOM API |
| 7 | 循环里读取的是最新状态，而不是初始化时闭包里的旧状态 | 状态与 ref 未同步 |
| 8 | 切换到依赖 Canvas 的状态时，是否先满足 `canvasReady` | 画布未就绪就隐藏占位层 |
| 9 | 首次 `selectorQuery` 失败时是否有重试策略 | 初始化时序问题 |
| 10 | Canvas 上方有 overlay UI 时，非游戏交互态是否已设置 `pointerEvents: 'none'` 并条件注入 `getMouseDragBindProps` | 事件拦截导致按钮无法点击 |
| 11 | **UI 条件渲染是否使用 state 而非 ref** | `isPlayingRef.current` 不会触发重渲染！ |
| 12 | **是否存在 ref 和 state 的双向同步** | 确保 `useEffect` 将 state 同步到 ref |
| 13 | **游戏页面是否一屏完成且无滚动条** | 整页 `ScrollView`、画布下方堆内容、`min-h-screen` 自然撑高 |
| 14 | **Canvas 在 `selectorQuery` 前是否已挂载** | 步骤/tab 条件渲染 Canvas 却在 `useReady` 里 init，重试耗尽后一直空白 |
| 15 | **是否避开 `globalThis`/`window` 裸读取并成对使用 Canvas 节点 rAF/cAF** | 沙箱内 `globalThis`/`window` 为 `undefined` 抛 `TypeError`，或未保存成对取消闭包导致隐藏后旧节点帧泄漏 |

### 9.3 常见陷阱与快速修复

**问题：UI 不随游戏状态变化**
```tsx
// 错误
{isPlayingRef.current && <Overlay />}  // 永远显示或永远隐藏

// 正确
const isPlaying = gameStatus === 'playing';  // 派生状态
{isPlaying && <Overlay />}  // 正常响应状态变化
```

**问题：游戏状态变化后 Canvas 事件仍用旧值**
```tsx
// 错误
const canvasEvents = isPlayingRef.current ? {...} : {};  // 不会更新

// 正确
const canvasEvents = isPlaying ? {...} : {};  // 使用 state
```

**问题：步骤/tab 才挂载 Canvas，画布一直空白**
```tsx
// 错误：useReady 时 #game-canvas 还不在树上，有限重试也会耗尽
{visible && <Canvas id="game-canvas" type="2d" />}
useReady(() => { initCanvas(); });

// 正确：Canvas 常驻，或在真正挂载后再 init
useEffect(() => {
  if (!visible) return;
  initCanvas();
}, [visible, initCanvas]);
```

## 10. fillText 前必须重置 fillStyle 为不透明色

Canvas 的 `fillStyle` 是**全局状态**，会被前一次绘制操作继承。如果上一步画了半透明图形（如阴影、光晕），紧接着调用 `fillText` 时，文字（包括 emoji）也会以该透明度渲染，导致字符几乎不可见。

```ts
// ❌ 错误：fillStyle 仍是 rgba(0,0,0,0.18)，emoji 变透明
ctx.fillStyle = "rgba(0,0,0,0.18)";
ctx.beginPath();
ctx.ellipse(0, 0, 20, 8, 0, 0, Math.PI * 2); // 阴影
ctx.fill();
ctx.font = "32px serif";
ctx.fillText("🌻", 0, 0); // ← emoji 几乎不可见！

// ✅ 正确：fillText 前显式重置为不透明色
ctx.fillStyle = "rgba(0,0,0,0.18)";
ctx.beginPath();
ctx.ellipse(0, 0, 20, 8, 0, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = "#000000"; // ← 重置！emoji 用自身全彩色渲染
ctx.font = "32px serif";
ctx.fillText("🌻", 0, 0);
```

**规则**：每次调用 `fillText` / `strokeText` 前，确认 `fillStyle` / `strokeStyle` 已被设为预期颜色，不依赖前序状态。

## 11. Canvas 游戏循环关键规则

- 渲染循环是长生命周期回调，内部只读取 `gameStateRef.current` 等 ref 中的最新逻辑状态；不要依赖 `useCallback` 闭包里的 React state。
- 进入游戏态时，先同步更新逻辑 ref（如 `gameStateRef.current.isPlaying = true`），再更新用于 UI 展示的 state，避免首帧循环读到旧值。
- `updateGame(state)` 应返回新状态；复制对象时同步复制数组和嵌套对象，避免直接修改旧状态里的 `bullets`、`enemies`、`particles`、`player`。
- 生成子弹/敌机/道具等本帧新实体后，后续移动、碰撞、过滤必须继续基于已包含新实体的 `newState.*` 数组；不要再用旧 `state.*` 重新赋值，否则新实体会在同一帧被覆盖。
- 帧计数递增后，生成子弹/敌机等逻辑必须基于递增后的 frame；如果希望首帧就生成实体，显式处理 `frame === 1` 或使用 `(frame - 1) % interval === 0`。
- 碰撞检测时先把实体标记为 `active = false`，遍历完成后再统一 `filter` 清理，避免遍历中修改数组导致漏判。
