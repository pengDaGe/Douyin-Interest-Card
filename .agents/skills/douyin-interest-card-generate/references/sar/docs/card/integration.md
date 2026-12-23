# SAR 卡内试玩

游戏入口为 `sar_game/src/card/main.ts`，导出组件位于 `card-app/opencard/src/components/sar-game/`。默认导出在原 widget Body 中接入 `SarTrialMount`，保留页面业务与唯一 FMP；新页面可直接复用该组件。只有定制、升级或排错时才需要读[卡端源码索引](card-source.md)。

## 点击与画布

只发送“开始”“重试”等固定命令的按钮直接使用 `onClick`。点击画布上的目标时，按以下流程传递坐标：

1. **宿主取点。** 从同一触点成对读取 `pageX/pageY`，缺失时成对回退到 `detail.x/y`。减去实际游戏 Canvas 的 `left/top`，得到以画布左上角为原点的局部显示像素。按显示宽高过滤越界点，换算只做一次，不乘 DPR。详见[卡片坐标](../../../opencard/coordinates.md)。
2. **游戏处理命中。** 组件把局部点交给当前实例的 `tapCanvas`。渲染表面将一次 tap 转成同一触点的按下和抬起，交给 SAR InputSystem。使用这条链路时启用 `InputSystem.enableTouch`，在实际显示的游戏节点上用 Button、TouchStart 或 TouchEnd 响应，由游戏处理命中和弹窗优先级。同一手势只走一个入口，移除重复的卡端拾取。长按采用下节的独立按下/结束接线，不能复用瞬时 tap 模拟按住。
3. **检查点击偏移。** 修改瞄准、命中或坐标转发后，在安卓真机上覆盖 Canvas 偏移非零、紧凑槽和不同 DPR，点击节点中心、边缘、节点间空白及弹窗遮罩，核对实际触发的动作。未做真机复测时单独注明。

## 长按与按住操作

SAR 兴趣卡可以使用长按。先在 `prototype.md` 明确语义：达到阈值后只触发一次，还是按住期间持续蓄力、连射或执行其他动作；同时约定短按、松开、取消的结果。此规则针对 SAR 兴趣卡，其他卡片形态仍按各自宿主规范，不自动放开 move、拖拽或多指手势。

- 从当前组件支持的 `onTouchStart`、`onTouchEnd`、`onTouchCancel` 接收边沿，按触点 `identifier` 配对，`0` 是有效 ID。按下时确定目标；抬起从 `changedTouches` 查找该触点，取消只清状态，不触发释放奖励。需要位置时沿用上一节的一次坐标换算。
- 优先使用当前安装 SDK 已有的持续输入入口；先核对公开类型和实际实现。只有 `tapCanvas(point)` 或 `controls[].onClick` 的宿主仍是瞬时点击链，不能宣称它自动支持按住，也不能猜测 `holdCanvas` / `longPressCanvas` 等 SDK 方法。可在项目宿主的操作节点接入触摸边沿，通过已有 `handle.command(name, value)` 传给游戏自定义命令，并在 `onCardCommand` 中实现对应处理。
- 游戏使用现有 `onUpdate(dt)` / 固定帧循环累计有效按住时间，达到阈值后标记已触发；连续动作遵守本身冷却或频率。不要为每个按钮另起 `setInterval`、rAF 或递归 Timer。手势命中后消费本次手势，避免松开又经 `onClick` / `tapCanvas` 产生第二次动作。
- hide、手动暂停、弹窗接管、触摸取消、实例销毁、换局都必须清除按住状态。show 或快照恢复后等待新的按下，不能自动续上离开前的连射/蓄力。清理与恢复顺序见[生命周期](lifecycle.md)。

固定操作按钮可采用以下项目级接线。`primary-press` 是示例业务命令，**不是 SDK 内置命令**；游戏端必须处理 `start/end/cancel`。这段 handler 保存在页面的 `useRef` / `useMemo` 中，`current()` 和 `enabled()` 读取当前实例及可见、就绪、非暂停状态，不在每次 render 重建触点状态：

```ts
import type { CardGameHandle } from '@open-dy/vibecoding-sdk-opencard/sar-card';

type TouchEdge = { changedTouches?: { identifier: number }[] };
function createPressHandlers(current: () => CardGameHandle | null, enabled: () => boolean) {
  let activeId: number | null = null;
  const cancel = () => {
    if (activeId === null) return;
    const id = activeId;
    activeId = null;
    current()?.command('primary-press', { phase: 'cancel', id });
  };
  return {
    onTouchStart(event: TouchEdge) {
      const id = event.changedTouches?.[0]?.identifier;
      if (!enabled() || !current() || activeId !== null || id === undefined) return;
      activeId = id;
      current()?.command('primary-press', { phase: 'start', id });
    },
    onTouchEnd(event: TouchEdge) {
      if (activeId === null || !event.changedTouches?.some(t => t.identifier === activeId)) return;
      if (!enabled()) { cancel(); return; }
      const id = activeId;
      activeId = null;
      current()?.command('primary-press', { phase: 'end', id });
    },
    onTouchCancel: cancel,
    cancel,
  };
}
```

将三类事件显式绑定到当前宿主允许的操作节点；同一按钮不再叠加 `onClick`。hide/暂停/卸载处理器先调用 `cancel()`，再暂停或释放 handle；更换 handle 前同样取消旧手势，避免把旧触点的抬起交给新实例。游戏侧也执行幂等取消，不能仅依赖宿主一定补发 end。

验收覆盖短按、达到长按阈值、持续按住、松开、cancel、第二触点、按住时 hide、手动暂停与销毁。核对动作次数/频率、松开即停、无重复点击，返回后不继续旧手势。真实宿主兼容性与受控逻辑回归分别报告。

## 隐藏与返回

按[隐藏、恢复与进度保留](lifecycle.md)实现。普通 hide/show 保留当前画布、引擎和游戏对象；宿主确实回收资源时恢复同一局进度。暂停、就绪、结果、恢复中与新局加载是不同状态，不能在 show 中统一执行 start/reset 或重新显示新局 loading。

## 音频播放

卡端的 SAR 音频通过当前卡实例的 `InnerAudioContext` 播放。游戏通过 `Environment.createAudio()` 创建媒体对象，设置 `src` 后用 `new AudioClip(element)` 交给 `AudioSource`，设置 `spatialBlend = 0`，分别使用循环 BGM 和单次音效。素材使用白名单域名下的 HTTPS 音频（MP3、WAV、M4A 或 AAC），播放地址保留查询参数。试玩隐藏时暂停正在播放的音频，再次可见时恢复，卸载或重试时释放旧实例。

在 `sar_game/src/card/` 初始化本端需要的 BGM 和音源，在玩家实际开始操作时启动 BGM，将单次音效绑定到玩法确认生效的动作或结果。模板只初始化画面或资源时，从卡端入口补齐音频系统和音源初始化。游戏侧在隐藏或重玩时结束旧的单次音效，显示恢复时由当前实例继续播放所需的 BGM。按[音频验收](../../sargame.md#音频验收)从卡片入口验证播放与生命周期。

已有自定义适配器需将 SDK 模板中的 `card-audio.ts`、`card-platform.ts` 与 `engine.example.ts` 音频和生命周期接入合并到自己的适配器。未修改的 SDK 适配器会在构建时更新。

## 尺寸与构图

场景取 widget 实测尺寸，保留外壳与唯一 FMP。构图在 card View 实现，尺寸变化时重算出生点、碰撞和操作边界。布局工具及参数见[卡端源码索引](card-source.md)中的 `presentation.ts`。

### 挂载层占用 Body 余高

全幅试玩要打通 `.widget-body` → 试玩容器 → `.sar-card-host`（`SarTrialMount`）→ `.sar-card-surface` → `.sar-card-canvas`。SDK 的 `.sar-card-host` 使用 `flex: 1 1 0` 消费列布局余高，也能填满显式定高的容器。直接挂在模板 `.widget-body` 下即可；有额外包裹层时，每一层都要承接 Body 分配的高度。局部试玩由项目给容器明确高度。

已有工程如果仍看到 `.sar-card-host` 内联 `height: '220px'`，先核对安装版本及项目有无旧版宿主副本。升级到支持余高布局的 SDK 后重建卡端；保留自定义或已合并的旧宿主时，在实际挂载层同步移除固定高度并接入余高布局。暂时沿用旧 SDK 的全幅试玩可在 `opencard/src/` 的当前页面 CSS 中分配余高。给直接承载 `<SarTrialMount />` 的现有容器追加 `sar-trial-slot`，本身就是 Body 时把类名加在 Body 上，保留原 FMP：

```css
.sar-trial-slot {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  width: 100%;
  min-height: 0;
}

.sar-trial-slot > .sar-card-host {
  flex: 1 1 0;
  min-height: 0;
}
```

父级须提供有界余高。列方向由 `flex-basis: 0` 和 `flex-grow: 1` 分配挂载层实际高度，再由 SDK 的 surface 与 Canvas 消费。仅对全幅试玩容器使用这条规则，作用域内保留项目设计的内边距和操作区；使用 SDK `controls` 时，Canvas 高度需扣除控件行。预览和目标宿主都要实测 `.sar-card-host` 与主 Canvas。若实际 SDK 结构不同或样式未生效，按[源码索引](card-source.md)修正接线，再测量实际高度。

### 游戏坐标与显示尺寸

- 新卡端试玩以 **343 × 436** 为默认设计画布，与落地页分别构建。Web 预览与卡端组件使用同一套卡端设计参数。迁移已有游戏时，先核对原卡端的设计参数、构图与命中区域；变更设计坐标时同步适配游戏布局和输入。
- 设计宽度是游戏内部的坐标单位，显示宽度由宿主布局决定。例如落地页按 750 设计单位铺满 375 逻辑像素宽的窗口时，每 2 个设计单位显示为 1 个逻辑像素。卡端按 343 设计单位铺满 343 逻辑像素宽的画布时，两者一一对应。设备像素比（DPR）用于设置渲染分辨率，保持游戏布局和点击坐标使用原有单位。
- 标准预览槽宽上限为 343，默认槽高 436，紧凑槽高 300；窗口不足时按可用空间缩小。线上兴趣卡在节点就绪后测量实际 Canvas 显示宽高，按实测宽高比调整场景和相机。343 是设计基准；禁止写入宿主节点的只读 `clientWidth/clientHeight`。
- 使用离屏渲染的游戏，按实际画面比例调整渲染纹理，并使最终画面覆盖主 Canvas。离屏纹理分辨率只控制采样精度；布局和点击按显示区域计算。在标准、紧凑两档检查构图和核心操作；高 DPR 真机另核对主画面覆盖区域，防止画面缩在一角。

**卡内画布尺寸固定**：同一宿主槽位与窗口尺寸下，保持画布位置、显示宽高与渲染缓冲区尺寸不变。按设计稿为操作区预留固定占用；按钮显隐、数量变化、文案换行、提示展开及暂停/结果/重试等状态切换只在预留区域或覆盖层内发生，不挤占画布，不通过改变 key、卸载/重挂载 Canvas 或重建引擎实例更新普通 UI。主动重开更新本局状态，保留画布实例。测量结果未变时不重复设置 Canvas 宽高或触发 resize；仅在宿主槽位、窗口或方向真实变化时重新适配并保留进度，避免零尺寸过渡。交付时在 300 / 436 槽高分别连续操作，覆盖实际存在的上述变化，确认画布尺寸和实例稳定，无黑帧、清空、跳动或闪烁。

## 从试玩源码到兴趣卡页面

| 步骤 | 产物和用途 |
| --- | --- |
| 游戏工程执行 `npm run build:card:taro` | 在 `sar_game/dist/card-component/` 生成标准 Taro 组件（含引擎 JS、WASM）和独立的 `game-module/`。其中 `game-module/main.js` 提供试玩玩法。 |
| 兴趣卡执行联合构建 | 重新编译试玩后，OpenCard SDK 将游戏模块接入卡片宿主，从游戏工程安装的引擎依赖打包 WASM，将组件同步到 `card-app/opencard/src/components/sar-game/` 并接入目标页面。组件里的 `sar-card-wasm.json` 记录本次宿主导出的 WASM。随后执行 OpenCard lint、构建和预览模块语法检查。 |

只改试玩时，按[总入口的类型检查与构建命令](../../sargame.md#制作与构建)选择 `--view card`。默认卡端宿主只有一个 `index.tsx` 源码入口，它从 `@open-dy/vibecoding-sdk-opencard/sar-card` 导入宿主界面。配套类型声明、引擎 JS 和 WASM 由构建同步到组件目录。项目已有自定义导出脚本或改过的宿主壳时继续使用工程内源码。
