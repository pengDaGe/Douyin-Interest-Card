# Canvas 3D / Three.js 使用参考（小程序 + OpenCard）

**适用范围**：本专项用于支持 Canvas 的目标。Lynx 主应用读取 `references/microapp/microapp-lynx/canvas-compatibility.md`，使用 Canvas V2 并完成配置与初始化。下文首帧常驻和 ready 查询示例适用于 WebView 页面与 OpenCard Widget；Lynx 复用场景、资源和释放逻辑，节点挂载与查询按其兼容规则实现。OpenCard Widget 按自身组件与交互规则。

需求涉及 Three.js、WebGL 3D、GLTF/GLB、模型展示、轨道控制、拾取或 3D 后处理时读取本文件。Canvas 2D 读取 `${SKILL_DIR}/references/common/canvas-2d.md`。

本 reference 只规定 Three.js 能力边界和最小 DSL 接入。页面结构、样式和 OpenCard 交互限制继续遵循所属场景 reference。

> **核心约束**：Three.js 页面统一由小程序 Canvas V2 承接 Three.js + WebGL。WebView 页面与 OpenCard Widget 始终直接渲染 `<Canvas type="webgl">`，并在 ready 后查询 Canvas node、创建场景；Lynx 主应用挂载 Canvas 后查询节点并创建场景。

> **WebView 页面与 OpenCard Widget 的 Canvas 必须首帧常驻**：`<Canvas type="webgl">` 必须出现在页面首次渲染的节点树中，不得放在 loading / 数据加载 / 错误态 / phase 等条件分支里，也不得用 `display: none` 隐藏（零尺寸同样无法创建场景）。加载、错误等状态用覆盖在 Canvas 之上的层展示。

> **禁止生成 H5 环境判断**：Three.js 页面只使用小程序 Canvas V2 + WebGL 单一运行路径。不得生成任何用于识别、绕过或降级 H5 / PC 预览环境的前置判断代码，也不得因此提前返回、条件渲染 Canvas 或展示占位提示。校验链路会对直接依赖 `@open-dy/threejs` 的目标跳过 browser-runtime；若仍进入 H5 runtime 校验，应修正依赖声明或模板版本，不要修改 Three.js 业务代码规避校验。

## 1. 能力边界

- 安装 `@open-dy/threejs@latest`，业务代码从 `@open-dy/threejs` 导入；不要安装浏览器版 `three`、`three/examples/jsm/*` 或 `@types/three`。
- 将 `@open-dy/threejs` 直接声明在对应目标的 `package.json`；主项目与 OpenCard 分别判断，不依赖传递依赖。
- SDK 基于 Three.js `0.160.1`，目标运行环境是抖音小程序 Canvas V2 + WebGL，Canvas DSL 使用 `type="webgl"`。
- 页面取得 Canvas V2 node 后调用 `createScopedThreejs(canvas, options)`；返回值直接作为标准 `THREE` namespace 使用。
- 一个 Canvas 对应一个 `THREE` scope。Scene、renderer、loader、controls、事件和释放都使用同一个 scope。

| 类别 | 支持范围 |
| --- | --- |
| Three.js 核心 | Scene、Camera、Geometry、Material、Mesh、Light、Texture、Raycaster、AnimationMixer、自定义 Shader 等 `0.160.1` 常用能力 |
| 渲染 | `WebGLRenderer`；WebGL 1 为基础，宿主支持时使用 WebGL 2 |
| SDK 内置 addons | `OrbitControls`、`GLTFLoader`、`EffectComposer`、`RenderPass`、`ShaderPass`、`OutputPass` |
| 普通小程序交互 | 可转发 Canvas 四类 touch 事件，用于 OrbitControls、拾取、拖拽和双指缩放 |
| OpenCard | 支持点击：可转发 `touchstart` / `touchend` / `touchcancel` 用于拾取和点击触发的状态切换；不支持拖拽，不转发 `touchmove`，不创建 OrbitControls |
| 资源 | `data:` URI、合法 HTTP(S) URL；注入 API 具备文件系统能力时可读取小程序本地文件 |

能力范围以上表和 SDK 实际 exports 为准；不要引入未随 SDK 暴露的 `three/examples` 模块。

### 模型资源

本 skill 负责编写 Three.js 场景和资源接入代码，不生成、建模、转换或伪造 `.glb`、`.gltf`、纹理、HDR、DRACO、KTX2 等资源。

- “最小 Demo / 技术验证”可以使用 `BoxGeometry` 等 primitive，不需要向用户索取模型，也不要把 primitive 描述为真实模型。
- 用户要求展示指定或真实模型时，必须让用户上传资源并提供项目内路径或合法 URL；没有资源时不要臆造地址。
- 兴趣卡与兴趣卡落地页仍按本 skill 默认链路一体交付；本文件只约束 Three.js 接入，不因使用 Three.js 而省略 CardData、`feed/feed-card.json` 等卡片产物。

## 2. 最小推荐 Demo

最小 Demo 使用 Taro + React + TypeScript 渲染一个自动旋转立方体，不包含 CSS、模型资源和交互。

### 2.1 安装

主工作区：

```bash
pnpm add -w @open-dy/threejs@latest
```

OpenCard 独立项目：

```bash
pnpm --dir opencard add @open-dy/threejs@latest --ignore-workspace
```

### 2.2 创建标准 Three.js 场景

普通小程序放在 `src/lib/three.ts`；OpenCard 放在 `opencard/src/lib/three.ts`。

```ts
import {
  createScopedThreejs,
  type MiniappCanvas,
  type MiniappRuntimeApi,
} from '@open-dy/threejs';

export interface CanvasInfo {
  height: number;
  left?: number;
  node: MiniappCanvas;
  top?: number;
  width: number;
}

export function createThree(api: MiniappRuntimeApi, canvasInfo: CanvasInfo) {
  const { height, left = 0, node: canvas, top = 0, width } = canvasInfo;
  const THREE = createScopedThreejs(canvas, {
    api,
    displaySize: { height, left, top, width },
  });

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(THREE.pixelRatio, 2));
    renderer.setSize(width, height, false);

    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshNormalMaterial();
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    renderer.setAnimationLoop((time) => {
      cube.rotation.x = time * 0.0004;
      cube.rotation.y = time * 0.0007;
      renderer.render(scene, camera);
    });

    return {
      THREE,
      dispose() {
        renderer.setAnimationLoop(null);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        THREE.dispose();
      },
    };
  } catch (error) {
    THREE.dispose();
    throw error;
  }
}
```

Canvas 查询和 `createScopedThreejs()` 是小程序适配部分；Scene、Camera、renderer、geometry、material 和 animation loop 继续使用标准 Three.js 写法。

### 2.3 普通小程序 Taro DSL

```tsx
import { useRef } from 'react';
import { Canvas } from '@tarojs/components';
import Taro, { useReady, useUnload } from '@tarojs/taro';
import type { MiniappRuntimeApi } from '@open-dy/threejs';
import { createThree, type CanvasInfo } from '@/lib/three';

export default function ThreePage() {
  const activeRef = useRef(true);
  const threeRef = useRef<ReturnType<typeof createThree>>();

  useReady(() => {
    const query = Taro.createSelectorQuery();
    query.select('#three-canvas').fields({ node: true, rect: true, size: true });
    query.exec((results) => {
      if (!activeRef.current) return;
      const canvasInfo = results[0] as CanvasInfo | undefined;
      if (!canvasInfo?.node || !canvasInfo.width || !canvasInfo.height) {
        console.warn('[threejs] #three-canvas not found or zero-sized, scene not created');
        return;
      }
      threeRef.current = createThree(
        Taro as unknown as MiniappRuntimeApi,
        canvasInfo,
      );
    });
  });

  useUnload(() => {
    activeRef.current = false;
    threeRef.current?.dispose();
    threeRef.current = undefined;
  });

  return <Canvas id="three-canvas" type="webgl" />;
}
```

不需要交互时不要添加空的 touch handler。Canvas 需要非零可见尺寸，具体样式由所属页面 reference 决定。

### 2.4 OpenCard Taro DSL

启用页面 Canvas：

```ts
export default definePageConfig({
  renderOptions: {
    lynx: {
      enableCanvas: true,
    },
  },
});
```

OpenCard 在预加载的 `onLoad` 中就会触发 `useDidShow` 和 `useReady`，滑入时重复的 show 会被去重。已挂载画布尺寸为零时，用实例的 `createIntersectionObserver` 在进入视口时复查尺寸，每秒补查一次以防通知缺失。只有宽高都为正才能创建场景。节点缺失或无回调时有限重试。

以下示例用于常驻画布。将 Canvas 放在模板 `.widget-body` 内，保留 Body 原有 FMP 标记。2D 可单独复用 `useOpenCardCanvas`，无需引入 Three.js。

```tsx
import { useRef, useState } from 'react';
import { Canvas, Text, View } from '@tarojs/components';
import { useCardTaro, useReady, useDidShow, useDidHide, useUnload } from '@tarojs/taro';
import type { MiniappRuntimeApi } from '@open-dy/threejs';
import { createThree, type CanvasInfo } from '@/lib/three';

function useOpenCardCanvas<Info extends { node: unknown; width: number; height: number }>(
  selector: string,
  mount: (taro: openCardTaro, info: Info) => () => void,
) {
  const api = useRef<openCardTaro | undefined>(undefined);
  const ready = useRef(false);
  const active = useRef(false);
  const cleanup = useRef<(() => void) | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const mountRef = useRef(mount);
  mountRef.current = mount;

  function start() {
    const taro = api.current;
    if (!taro || !ready.current || !active.current || cleanup.current) return;
    setFailed(false);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let observer: ReturnType<openCardTaro['createIntersectionObserver']> | undefined;
    let waiting = false;
    let observerAttempted = false;

    function cancel() {
      clearTimeout(timer);
      observer?.disconnect?.();
    }
    cleanup.current = cancel;

    const query = (misses = 0) => {
      if (cleanup.current !== cancel) return;
      waiting = false;
      clearTimeout(timer);
      const id = setTimeout(() => {
        if (cleanup.current !== cancel || timer !== id) return;
        if (misses < 5) return query(misses + 1);
        release();
        setFailed(true);
      }, 200);
      timer = id;
      const q = taro.createSelectorQuery();
      q.select(selector).fields({ node: true, rect: true, size: true });
      q.exec((results) => {
        if (cleanup.current !== cancel || timer !== id) return;
        const info = results?.[0] as Info | undefined;
        if (!info?.node) return;
        if (info.width === 0 || info.height === 0) {
          clearTimeout(id);
          waiting = true;
          const next = setTimeout(() => { if (timer === next) query(); }, 1000);
          timer = next;
          if (observerAttempted) return;
          observerAttempted = true;
          try {
            observer = taro.createIntersectionObserver?.({ thresholds: [0, 0.01] });
            observer?.relativeToViewport();
            observer?.observe(selector, ({ intersectionRatio = 0 }) => {
              if (waiting && intersectionRatio > 0) query();
            });
          } catch { /* 旧宿主继续用定时复查 */ }
          return;
        }
        if (!(info.width > 0 && info.height > 0)) return;
        release();
        try {
          cleanup.current = mountRef.current(taro, info);
        } catch (error) {
          console.warn('[canvas] init failed', error);
          setFailed(true);
        }
      });
    };
    query();
  }

  function release() {
    const stop = cleanup.current;
    cleanup.current = undefined;
    stop?.();
  }
  function hide() {
    active.current = false;
    release();
  }
  useCardTaro((taro) => {
    api.current = taro;
    start();
    return () => { api.current = undefined; release(); };
  });
  useReady(() => { ready.current = true; start(); });
  useDidShow(() => { active.current = true; start(); });
  useDidHide(hide);
  useUnload(hide);
  return { failed, retry: start };
}

export default function ThreeCard() {
  const threeRef = useRef<ReturnType<typeof createThree> | undefined>(undefined);
  const { failed, retry } = useOpenCardCanvas<CanvasInfo>('#three-canvas', (taro, info) => {
    const scene = createThree(taro as unknown as MiniappRuntimeApi, info);
    threeRef.current = scene;
    return () => {
      scene.dispose();
      threeRef.current = undefined;
    };
  });

  return (
    <View>
      <Canvas id="three-canvas" type="webgl" />
      {failed && <View className="overlay" onClick={retry}><Text>点击重试</Text></View>}
    </View>
  );
}
```

OpenCard Three.js Canvas 支持点击、不支持拖拽：需要点击时按「3.2 OpenCard 点击」接入；不要添加 `onTouchMove`、pointer move、drag、pan 或 swipe 事件。

## 3. 按需能力

### 3.1 普通小程序交互

只有普通小程序明确需要 OrbitControls、拾取或拖拽时，才在 `createThree()` 中创建 controls：

```ts
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});

// dispose() 中先执行：
controls.dispose();
```

页面把 Canvas 四类原始 touch 事件转给同一个 controller：

```tsx
import type {
  MiniappTouchEventLike,
  MiniappTouchEventType,
} from '@open-dy/threejs';

const forwardTouch = (type: MiniappTouchEventType, event: unknown) => {
  threeRef.current?.THREE.dispatchTouchEvent(
    type,
    event as MiniappTouchEventLike,
  );
};

<Canvas
  id="three-canvas"
  type="webgl"
  onTouchStart={(event) => forwardTouch('touchstart', event)}
  onTouchMove={(event) => forwardTouch('touchmove', event)}
  onTouchEnd={(event) => forwardTouch('touchend', event)}
  onTouchCancel={(event) => forwardTouch('touchcancel', event)}
/>;
```

- 四类事件必须完整转发，原始事件直接传入；不要自行生成 `pointerId`，也不要只保留一个 touch。
- `disableScroll: true` 仅在页面滚动实际抢占 Canvas 手势时添加，不是 Three.js 固定配置。
- 覆盖层不是固定禁项；需要交互的 Canvas 区域能够收到事件即可。
- 释放时先 `controls.dispose()`，再释放 renderer 和 `THREE`；不要同时保留原来的自动旋转 animation loop。

### 3.2 OpenCard 点击

OpenCard 中 Three.js Canvas 支持点击，不支持拖拽。只在需要点击时接入，不需要时不绑定任何事件。

- 只是点击整块 Canvas 触发状态切换（暂停/恢复动画、切换模型、切换预设视角）时，直接在 Canvas 的 `onTouchEnd` 中切换状态，不需要转发事件。Canvas 在 tt 端声明支持的是四类 touch 事件，不要依赖 `onClick` / `onTap`。
- 需要知道点中了哪个物体时，只转发 `touchstart`、`touchend`、`touchcancel` 三类离散事件，再用标准 `Raycaster` 拾取。
- 不转发 `touchmove`，不创建 `OrbitControls` 等依赖连续手势的控制器，不实现按住旋转、拖拽移动、双指缩放。点击后的相机或模型变化用离散状态切换或补间动画表达。
- 卡片位于上下滑的 Feed 中，滑过 Canvas 也会触发 `touchstart` / `touchend`。按下与抬起位移超过约 12px 时不当作点击；整块 Canvas 用 `onTouchEnd` 切换状态时同样要比较起止位置。
- 拾取精度依赖 `displaySize` 与 Canvas 实际尺寸一致，尺寸同步按「3.4 尺寸与生命周期」执行。

```tsx
import type {
  MiniappTouchEventLike,
  MiniappTouchEventType,
} from '@open-dy/threejs';

const forwardTap = (type: MiniappTouchEventType, event: unknown) => {
  threeRef.current?.THREE.dispatchTouchEvent(
    type,
    event as MiniappTouchEventLike,
  );
};

<Canvas
  id="three-canvas"
  type="webgl"
  onTouchStart={(event) => forwardTap('touchstart', event)}
  onTouchEnd={(event) => forwardTap('touchend', event)}
  onTouchCancel={(event) => forwardTap('touchcancel', event)}
/>;
```

在 `createThree()` 中处理拾取：

```ts
const TAP_SLOP_PX = 12;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downX = 0;
let downY = 0;

const handlePointerDown = (event: PointerEvent) => {
  downX = event.clientX;
  downY = event.clientY;
};

const handlePointerUp = (event: PointerEvent) => {
  const dx = event.clientX - downX;
  const dy = event.clientY - downY;
  if (dx * dx + dy * dy > TAP_SLOP_PX * TAP_SLOP_PX) return;

  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const [hit] = raycaster.intersectObjects(scene.children, true);
  if (hit) onPick(hit.object);
};
renderer.domElement.addEventListener('pointerdown', handlePointerDown);
renderer.domElement.addEventListener('pointerup', handlePointerUp);

// dispose() 中先执行：
renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
renderer.domElement.removeEventListener('pointerup', handlePointerUp);
```

`getBoundingClientRect()` 返回的是传入的 `displaySize`，不是实时布局；尺寸未同步时拾取会整体偏移。

### 3.3 加载用户模型

用户提供真实 GLB / GLTF 后，使用 SDK 内置 `GLTFLoader`。资源是否远端不决定 API 选择；初始化流程可以等待模型且所在函数已声明为 `async` 时，默认使用 `loadAsync()`，便于按顺序初始化并通过 `try/catch` 统一处理失败：

```ts
try {
  const gltf = await new THREE.GLTFLoader().loadAsync(modelUrl);
  scene.add(gltf.scene);
} catch (error) {
  console.error('[threejs-model] GLB load failed', error);
  throw error;
}
```

`load()` 同样完整支持远端资源。如果 `createThree()` 必须立即返回实例和 `dispose()`，可以继续使用回调式 `load()`；必须传入错误回调：

```ts
new THREE.GLTFLoader().load(
  modelUrl,
  (gltf) => scene.add(gltf.scene),
  undefined,
  (error) => console.error('[threejs-model] GLB load failed', error),
);
```

`loadAsync()` 和 `load()` 共用 Three.js 的资源请求与解析链路，区别只是 Promise 与回调控制流；切换 API 不会修复非法域名、网关错误响应或空 `ArrayBuffer`。保持标准 Three.js DSL，不要改写成手动 `api.request()` 后调用 `loader.parse()`。

远端资源需使用合法 HTTPS URL 并配置合法域名；模型引用的纹理也必须可访问。DRACO / KTX2 模型需要用户提供无需对应 decoder 的版本。异步加载完成前页面可能已经退出，加入场景前需检查页面仍处于激活状态，否则立即释放已加载模型。页面退出时停止 AnimationMixer，并释放模型创建的 geometry、material 和 texture。

### 3.4 尺寸与生命周期

- 查询发生在 `onReady` / `useReady` 后，并请求 `node`、`rect`、`size`。
- 将真实 `width`、`height`、`left`、`top` 传给 `displaySize`；布局变化后调用 `THREE.setDisplaySize()`，同时更新 camera aspect 和 renderer size。
- Canvas 挂载后，它周围的 header、说明区、按钮常随数据出现，会挤压 Canvas。数据渲染后不能立即重新查询，此时拿到的仍是旧尺寸；应等布局落定（如 `setTimeout` 约 100ms）再查询 `rect` / `size` 并同步。尺寸不同步表现为画面拉伸或裁切、点击偏移或点不中。能让 Canvas 区域尺寸不随数据变化时优先这样做。
- 兴趣卡区域接近方形，横向排布的场景按 `camera.aspect` 计算相机距离，保证主体在水平方向完整入画；同步尺寸时一并重算。
- 动画优先使用 `renderer.setAnimationLoop()`。
- 卸载顺序：停止动画 → controls → geometry/material/texture → renderer → `THREE.dispose()`。
- 普通小程序可显式传入 Taro/`tt` API；省略 `api` 时 SDK 才尝试当前作用域的全局 `tt`。OpenCard 始终使用 `useCardTaro` 注入的 API。

## 4. 验证与常见问题

普通小程序和 OpenCard 都执行 `pnpm lint`、`pnpm build`。

- **Canvas 节点为空**：确认 `type="webgl"`。WebView 页面与 OpenCard Widget 在 ready 后查询 `node` / `rect` / `size`；Lynx 主应用确认节点已挂载且布局完成后查询，失败时按兼容入口有限重试。
- **WebView 页面或 OpenCard Widget 的其他内容正常、3D 区域空白且无报错**：先查 Canvas 是否被条件渲染，例如 `!data ? <Loading /> : <Canvas />`。ready 时 Canvas 还不存在，查询拿到空节点，场景就不会创建。改为 Canvas 常驻，loading 覆盖在其上。
- **WebGL context 创建失败**：确认 Canvas 有非零尺寸，并检查宿主 WebGL 能力。
- **普通小程序手势失效**：确认四类 touch 都绑定在 Canvas 本身，并转发给同一个 `THREE`。
- **拾取坐标偏移 / 画面拉伸或两侧裁切**：传入真实 `left`、`top`、`width`、`height`；数据渲染导致周围布局变化后，等布局落定再重新查询并同步（见 3.4）。
- **OpenCard 点击无响应**：确认 `touchstart` 与 `touchend` 都已转发给同一个 `THREE`，且 `pointerdown` / `pointerup` 监听挂在 `renderer.domElement` 上；再排除上一条的尺寸不同步。
- **沙箱截图中 3D 区域空白但无报错**：截图浏览器不一定渲染 WebGL，不能据此判断失败，也不要为此改代码；在创作者中心的卡片模拟器或真机确认渲染和点击。
- **模型加载失败**：检查用户提供的真实路径、合法域名、纹理引用和 decoder 依赖。
- **退出后仍渲染**：确认卸载阶段已停止动画并调用 `THREE.dispose()`。

交付前确认：只使用 `@open-dy/threejs`；没有 H5 / PC 环境前置判断或由此产生的提前返回、条件化 Canvas；WebView 页面与 OpenCard Widget 的 Canvas 不在 loading / 数据 / 错误态分支内，首帧即存在；Lynx 主应用已验证 Canvas 配置、节点查询与实际绘制；普通小程序按需完整转发四类 touch；OpenCard 只有点击（`onTouchEnd` 切换状态，或转发 `touchstart` / `touchend` / `touchcancel` 拾取），没有 `touchmove` 和 OrbitControls；模型资源来自用户；对应构建已通过。
