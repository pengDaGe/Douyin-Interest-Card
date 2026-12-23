# 兴趣卡落地页（主应用）生成规范

仅补齐或修改基础信息时，直接执行本文件「基础信息」，该分支优先于下面的工程生产、文档读取与校验流程；只处理本轮指定资料，不额外配置隐私或类目。

本 reference 承接**兴趣卡落地页**（工程主应用）的场景路由、初始化、目录与实现补充。前端、服务端、工具调用、UI/UX 和校验公共约束见 `${SKILL_DIR}/references/common/fullstack.md`。

**产品映射（本 skill）**：

| 产品术语 | 本文件范围 |
| --- | --- |
| **兴趣卡落地页** | `/workspace/project/card-app` 主应用 `src/` / `server/` / `config/` |
| **兴趣卡** | `opencard/` 子应用 → 一律转出 `${SKILL_DIR}/references/opencard/opencard.md` |

> 内部实现仍使用 Taro 小程序主应用模板；面向用户与编排话术称「兴趣卡落地页」，不要对外强调「小程序」。

主应用页面使用主 Prompt 指定的生成入口。初始化参数、组件、样式与滚动实现遵循本次 renderer；此处处理公共业务流程。

## 适用边界

- 本 reference 只作用于兴趣卡落地页主应用代码，包括 `/workspace/project/card-app/src`、`/workspace/project/card-app/server`、`/workspace/project/card-app/config` 及主应用相关脚本配置。
- 本 reference 不作用于 `opencard/` 兴趣卡子应用；凡是 `opencard/**` 内的目录结构、页面、组件、样式、渲染、数据规范和校验流程，均以 `${SKILL_DIR}/references/opencard/opencard.md` 及其关联 reference 为准。
- 禁止把本文件的 Tailwind、组件库、页面跳转、TabBar、主应用校验规则套用到 `opencard/`，除非 opencard reference 明确要求复用。
- 工程根固定为 **`/workspace/project/card-app`**，禁止写入 `/workspace/project/microapp`。

## 必读顺序

工程 `cardType=post` 时，先读取 `${SKILL_DIR}/references/common/post-card-differences.md`。

兴趣卡落地页场景按以下顺序读取：

1. `${SKILL_DIR}/references/microapp/microapp.md`
2. `${SKILL_DIR}/references/common/fullstack.md`
   生成或修改主应用首屏时，另读 `${SKILL_DIR}/references/common/first-screen.md`，核对首屏远端资源和可交互时机。
3. <!-- renderer:main-app-entry -->
4. 命中 Canvas / 小游戏 / 持续动画时，额外读取 `${SKILL_DIR}/references/common/canvas-2d.md`

本产品线**默认同时需要兴趣卡**：新项目初始化见下文「初始化」，必须带 `--with opencard`，并继续读取 `opencard.md`。

## 目标目录

| 变量 | 路径 |
| --- | --- |
| `APP_ROOT` | `/workspace/project/card-app` |
| `FRONTEND_SRC` | `/workspace/project/card-app/src` |
| `SERVER_ROOT` | `/workspace/project/card-app/server` |
| `RUNTIME_URL` | `http://localhost:10086/` |

## 初始化

以下初始化 / 补装步骤仅适用于新工程或经 `${SKILL_DIR}/references/common/legacy-project-compatibility.md` 检查确认兼容的最新模板。已有工程先读该 compatibility reference；缺少 `opencard/` 不代表应覆盖式补装，未确认脚本前提时停止并设计局部升级。

先按 `server-requirements.md` 完成全项目服务端必要性判断，仍需服务时再按 `private-data-intent-routing.md` 确定服务域与冲突处理；用已确认的 `open`、`closed` 或 `none` 替换下方参数。证据不足时不初始化，不省略参数回退到默认开放域。兴趣卡产品线**新项目必须**带兴趣卡子应用初始化（禁止只 init 落地页）：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/card-app --renderer lynx --with opencard --opencard-service-domain <open|closed|none>
```

若项目已存在但缺 `opencard/`，补装：

```bash
bash "${SKILL_DIR}/scripts/install-opencard.sh" /workspace/project/card-app --service-domain <open|closed|none>
```

兴趣卡 UI **不得**在本 reference 的 Feed 章节或主应用 `src/` 实现，必须走 `${SKILL_DIR}/references/opencard/opencard.md`。

新建工程使用已绑定 Skill 的模板。已有工程禁止重新初始化。整个项目无业务服务时传安装方式 `none`，保留已判定的 `cardData.serviceDomain=open/closed`；有业务服务时传实际承接卡片业务的域。卡面本地但落地页仍需服务时保留 Feed 取数契约，不传 `none`。

`init.sh` 行为：

1. 按主 Prompt 绑定的 renderer 将 `${SKILL_DIR}/templates/taro` 同步到 `/workspace/project/card-app`。
2. `--with opencard` 时按已确认的安装方式安装 `opencard/` 子应用；`none` 使用随包数据源，声明无业务服务并保留 `cardData.serviceDomain=open/closed`、默认 CardDataModule、开放域健康检查与发布骨架。
3. 自动执行依赖安装并启动 `pnpm dev`。
4. 开发日志写入项目初始化脚本输出的 log 文件；每次启动以 `--- DEV_RUN_START ---` 分隔。

## 模板结构

```text
/workspace/project/card-app/
├── src/                  # 兴趣卡落地页前端 Taro + React
├── server/               # 共享 NestJS 服务端
├── opencard/             # 兴趣卡子应用（由 --with opencard 安装）
├── config/               # Taro 构建配置
├── scripts/              # 构建、运行、校验脚本
├── pnpm-workspace.yaml
├── package.json
├── project.config.json
└── project.tt.json
```

关键约定：

| 项目 | 说明 |
| --- | --- |
| 前端预览端口 | `10086` |
| 后端端口 | `3000` |
| 启动命令 | `pnpm dev` |
| 构建命令 | `pnpm build` |
| 代码检查 | `pnpm lint`（git 增量） |
| 综合校验 | `pnpm verify`（详见 `fullstack.md`） |
| 轻量 runtime | `pnpm check-runtime-errors`（服务已启动时；详见 `fullstack.md`） |
| 前端网络层 | `src/network.ts` |
| 服务端模块 | `server/src/[module]/` |
| WebView 模板 Tailwind 样式入口 | `src/app.css`，依次导入 `weapp-tailwindcss` 和 `@open-dy/vibecoding-sdk-taro/ui/tailwind.css`；SDK 入口负责主题和 SDK UI class 扫描，不能替代前一个工具类生成入口。追加业务样式时保留这两行 import，不整文件覆盖；若布局类整体失效，先核对入口与生成的 CSS |

## 兴趣卡落地页专属流程

阶段 0：识别新建/已有工程并使用上游绑定的 renderer；仅新建工程按该入口初始化到 `/workspace/project/card-app`（必须 `--with opencard`，兴趣卡见 `opencard.md`）。
阶段 1：探查项目结构，确认 `opencard/` 与落地页源码边界。  
阶段 2：读取 `${SKILL_DIR}/references/common/fullstack.md` 并按公共约束实现落地页。  
阶段 3：如同时涉及服务端和前端，先实现并验收服务端接口规范，再实现前端。  
阶段 4：初始化基础信息（名称/图标/简介/搜索别名/搜索标签：`microapp_get_data_info` 获取当前信息，`microapp_save_data_info` 仅更新本次传入的字段）；隐私协议见本文件「隐私协议」（无命中且无配置则兜底「用户昵称、头像」）。
阶段 5：复杂需求 `pnpm verify`（见 `fullstack.md`）；有接口时 Python 脚本验收与联调匹配验证。简单需求见编排 prompt。

## 开发前注意事项

- 首页 `src/pages/index/index.tsx` 是兴趣卡落地页默认入口。绝大多数需求直接改首页；生成正式业务时必须清理原 Demo 冗余代码，不保留无用示例。
- 新增页面后务必更新 `src/app.config.ts` 的 `pages` 列表；修改 `src/app.config.ts` 后必须重启编译或重新执行 `pnpm dev`。
- 新增后端模块必须注册到 `server/src/app.module.ts`；新接口 404 时按 `${SKILL_DIR}/references/common/fullstack.md` 的 404 排查顺序检查。
- 需要展示服务端数据或跨页面变更数据的首页，必须使用 `useDidShow` 在页面每次显示时刷新；不要只依赖 `useLoad`，否则从详情页/表单页返回首页时可能不重新拉取。
- 本地图片用 `@tarojs/components` 的 `Image` 时，稳妥写法是 import 资源再 `src={变量}`。`src="@/assets/..."` 或 `src="/assets/..."` 只有在路径对应 `src/assets/**` 下真实存在文件且模板插件支持时才会被自动改写。
- AI 生成（`GenImagesByText`、音视频生成、TTS 等）或远端 CDN 返回的图片、音频、视频 URL **先判断是否带时效参数**（`x-expires`、`x-signature`、`Expires`、`lk3s` 等），且禁止引用开发沙盒地址（如 `aio_server`、`aio_fe`、`open_ai_coding_chat_server`）。带时效的 URL 会到期失效，必须先落盘到工作区临时目录（如 `/workspace/tmp/`）再经 `transfer_file` 转存到内部存储并清理（或通过 TOS 存对象 key 按需取链），源码、配置、数据库与 CardData 只引用稳定地址；不带时效参数、且域名属于内部稳定通道（如 `lf-aihub.douyinpic.com/obj/developer/`）的可直接使用。任何情况下都禁止把远程图片或大体积音视频下载进 `src/` 或 `opencard/src/` 打进包内。
- 若需求涉及抖音 OpenAPI、抖音用户授权或用户态 token，必须继续读取 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md`；不要在本文件里就地展开 OpenAPI 相关细节。

## 兴趣卡落地页前端专属规范

本节只适用于兴趣卡落地页主应用，不适用于兴趣卡（`opencard/`）。兴趣卡视觉以 `DESIGN.md` 为准；节点/滚动/Lynx 以实现侧 `opencard.md` + `rendering.md` 为准。

### Tailwind First

本节仅适用于原 WebView 工程；Lynx 工程范式及其中的 WebView 页使用普通 CSS，滚动规则按实际页面 renderer 执行。

落地页的视觉 token、容器克制、页面结构以目标工程 `DESIGN.md` 为准。本节只约束**怎么写进代码**（Tailwind），不要另造一套颜色/圆角。

- 普通 microapp 默认必须使用 TailwindCSS 实现静态样式：布局、间距、字号、圆角、阴影、颜色、响应式和状态样式优先写 `className`。
- SCSS / CSS Modules 只用于 Tailwind 难以表达的复杂动画或少量样式补丁；不能用 CSS 文件替代本可用 Tailwind 表达的主要页面样式。
- 内联 `style` 只允许用于运行时动态值或 Taro 兼容补丁，例如接口返回背景图、主题色 token、动态尺寸/定位。
- 禁止使用带固定 px 的 Tailwind 任意值，如 `w-[340px]`、`text-[14px]`、`p-[16px]`；禁止用 `style={{ width: '200px', fontSize: '14px' }}` 承接静态尺寸。
- Tailwind `/N` 透明度类必须完整静态出现在源码中，例如 `bg-white/95`；不要拼接 `bg-${color}/30`。
- `ScrollView` 背景色异常时优先排查是否用了 `ScrollView` 容器本身，必要时用小范围 inline style。

### 组件库使用

本节仅适用于原 WebView 工程；Lynx 工程范式的所有主应用页直接使用 Taro 基础组件，保留 SDK runtime 与导航避让设施。

当前模板的 `@open-dy/vibecoding-sdk-taro/ui/*` 是 Taro 适配的 shadcn/ui 风格组件库（Tailwind + SDK theme、cva 等），没有 Radix。具体导出以已安装包的类型声明和 `exports` 为准，不要臆造 API。

实现任何页面前，必须先检查 `@open-dy/vibecoding-sdk-taro/ui/*` 是否已有可复用组件；存在则优先使用，不得绕过。

续改历史工程时，若已有 `src/components/ui` 且页面正在使用，保留现有组件与业务改动；本节的 SDK 导入约定用于当前模板，不要求为普通续改强制迁移。

| 场景 | 做法 |
| --- | --- |
| SDK 已有通用 UI 组件 | 从 `@open-dy/vibecoding-sdk-taro/ui/*` 导入，禁止在页面内自造同类通用组件 |
| SDK 缺失、但业务需要的项目专属组件 | 在项目源码中新增业务组件；不要直接修改 `node_modules` 或复制整套 SDK UI |
| 普通按钮 / 输入框 / 多行输入 / Label / Switch / Slider / Progress | 页面必须从 `@open-dy/vibecoding-sdk-taro/ui/*` 导入。**禁止**在 `src/pages/**` 从 `@tarojs/components` 导入 `Button`、`Input`、`Textarea`、`Label`、`Switch`、`Slider`、`Progress`（ESLint `no-restricted-syntax`） |
| `openType` 原生能力 | 仍从 `@open-dy/vibecoding-sdk-taro/ui/button` 导入。传 `openType` 时渲染原生 Button，Taro / 抖音文档里的对应属性、事件原样透传（如 `onGetPhoneNumber`、`dataVideoId`）；不要在页面里 `import { Button } from '@tarojs/components'` |
| `View`、`Text`、`Image`、`Camera`、`Canvas` 等原语 | 直接使用 `@tarojs/components` |

常见组件清单：

| 分类 | 组件 |
| --- | --- |
| 按钮 | `button` `button-group` `toggle` `toggle-group` |
| 表单 | `input` `input-group` `input-otp` `textarea` `checkbox` `radio-group` `switch` `select` `combobox` `slider` `field` `label` |
| 卡片/布局 | `card` `separator` `resizable` `scroll-area` `aspect-ratio` |
| 弹窗/浮层 | `dialog` `alert-dialog` `drawer` `sheet` `popover` `dropdown-menu` `menubar` |
| 反馈 | `alert` `sonner` `spinner` `progress` `skeleton` |
| 导航 | `tabs` `navigation-menu` `pagination` |
| 数据展示 | `table` `badge` `avatar` `carousel` `accordion` `collapsible` `empty` `item` `calendar` |
| 工具 | `portal` `helpers` |

- `Input`、`Card`、`Badge` 等组件内部已有视觉容器时，禁止外面再套重复边框/背景的 `View`；覆写样式直接通过组件 `className`。
- 页面中连续的标题/说明 `Text` 必须加 `block`，确保纵向排版和 `mb-*` / `mt-*` 生效。
- 对齐与文本布局按 `${SKILL_DIR}/references/common/fullstack.md`「落地页对齐与文本布局」执行。
- `Button` 组件中的 `openType` 为 `addShortcut`，按钮功能为添加小程序到桌面。

代码示例为：

```tsx
import { Button } from "@open-dy/vibecoding-sdk-taro/ui/button";

export default function Index() {
  const onShortcutBind = useCallback(
    // 快捷方式添加回调，errNo 为 0 时成功，否则失败
    (e: { detail?: { errMsg?: string; errNo: number } }) => {
      console.log("触发了快捷方式回调：", e.detail);
    },
    [],
  );
  return (
    <Button openType="addShortcut" onAddShortcut={onShortcutBind}>
      点击我添加到桌面
    </Button>
  );
}
```

- `Button` 组件中的 `openType` 为 `navigateToVideoView`，按钮功能为跳转到抖音视频播放页。
  - `dataVideoId` 必填：未加密的抖音视频 id。必须来自服务端 `searchVideo` 返回的 `item_id`（也可从 `link` 如 `https://www.douyin.com/video/{item_id}` 解析）；封面用返回的 `cover`。**禁止**编造 itemid / 封面。
  - `dataVideoType` 默认传入 `raw`。
  - 事件 `onNavigateToVideoView` 的 `e.detail`：成功 `{ errMsg: 'navigateToVideoView:ok' }`；失败 `{ errMsg: 'navigateToVideoView:fail …', errNo }`，典型错误码 `20000` 参数错误、`10301` 宿主未实现、`10401` 打开 schema 失败 / 内部错误、`21508` 抖音号未开通能力、`21509` 视频不存在或已删除。
  - 落地页走 `@open-dy/vibecoding-sdk-taro/ui/button`；回调类型由 `@open-dy/vibecoding-sdk-taro/types/taro` 提供。
  - **只能使用本按钮形态**；API 调用方式已废弃且无法正常调用。

代码示例为：

```tsx
import { Button } from "@open-dy/vibecoding-sdk-taro/ui/button";

export default function Index() {
  const onNavigateToVideoView = useCallback(
    (e: { detail?: { errMsg?: string; errNo?: number } }) => {
      if (e.detail?.errNo) {
        console.warn("跳转视频播放页失败", e.detail);
        return;
      }
      console.log("跳转视频播放页成功");
    },
    [],
  );
  return (
    <Button
      openType="navigateToVideoView"
      dataVideoId={videoId}
      onNavigateToVideoView={onNavigateToVideoView}
    >
      去抖音看视频
    </Button>
  );
}
```

- 拍抖音：`channel: "video"` 的类型在 `types/douyin-open-capabilities.d.ts`。官方 `ShareAppMessageReturn` 没有 `channel` 时不要删掉该字段，也不要写 `declare module "@tarojs/taro"` 去覆盖官方模块。

代码示例为：

```tsx
import { useShareAppMessage } from "@tarojs/taro";
import { Text } from "@tarojs/components";
import { Button } from "@open-dy/vibecoding-sdk-taro/ui/button";

export default function Index() {
  useShareAppMessage(() => ({
    channel: "video",
    success: () => {
      console.log("分享成功");
    },
    fail: (error: unknown) => {
      console.warn("分享失败", error);
    },
  }));

  return (
    <Button openType="share" dataChannel="video">
      <Text>拍抖音</Text>
    </Button>
  );
}
```

#### 兴趣卡落地页分享

在兴趣卡落地页的页面入口注册 `useShareAppMessage`。官方菜单固定回到兴趣卡列表；用户点击 `Button openType="share"` 时可指定 `targetType: 1 | 2`，分别回到列表或落地页，省略时为 `1`。`path` 沿用小程序写法并可携带业务参数。宿主和基础库的最低支持版本以实际发布为准。

在对应页面的 `index.config.ts` 中设置 `enableShareAppMessage: true`，使 Taro 构建注册分享生命周期；不要依赖 SDK 自动开启。已设置的值在首次和增量构建中应保持一致。

```ts
export default definePageConfig({ enableShareAppMessage: true });
```

```tsx
import { useShareAppMessage } from '@tarojs/taro';
import { Button } from '@open-dy/vibecoding-sdk-taro/ui/button';

export default function Index() {
  useShareAppMessage(({ from }) => from === 'button' ? {
    targetType: 2,
    path: '/pages/index/index?roomId=1001',
    success: (result) => console.log('分享成功', result),
    fail: (error) => console.warn('分享失败', error),
    complete: (result) => console.log('分享结束', result),
  } : {});
  return <Button openType="share">分享</Button>;
}
```

不要在 `onClick` 再次发起分享；回调以实际分享结果为准。

### 图标库

- 当前模板使用独立包 `@open-dy/lucide-taro`。它面向模型可按 `lucide-react` 的图标名和组件 API 理解，但业务代码必须统一 `import { ... } from '@open-dy/lucide-taro'`，不要生成 `lucide-react` 导入。
- 图标用法优先查阅 `${SKILL_DIR}/sdk-docs/taro/sdk-api/libraries/lucide-taro.md`；图标名未在文档中明确时，按已安装图标包的 `types` 入口核对实际公开导出，不猜测名称。
- 图标在 Lynx 页面通过原生 `svg` 渲染，在 WebView 页面通过 `Image` 渲染。`className` 只作用于外层节点，图形颜色通过 `color` 指定。
- 图标颜色、尺寸和描边必须通过 `color`、`size`、`strokeWidth` 显式传入。
- 纯图标按钮设置明确宽高并居中，禁止只靠内边距撑开。图标和文字并排时，按钮宽度需容纳图标、间距、单行文字和内边距。自定义导航栏两侧等宽，避免标题偏移。

### JSAPI 调用注意事项

- `getLocation`：按业务精度选择参数，普通定位不默认开启高精度；高精度可能需要额外的平台权限。接收结果后先校验并用 `Number()` 归一化经纬度，再检查有限数值及合法范围，最后格式化或传给地图。PCSDK 可能返回数字字符串，直接调用 `.toFixed()` 的类型错误不能归因为定位授权失败；缺失或非法坐标不能以默认点冒充真实定位。
- 音频进度按当前 SDK 契约读取：`onTimeUpdate` 可能只通知更新，`currentTime` / `duration` 应从音频上下文读取；确认 duration 有限且大于零再计算比例。`play()` 调用后等待 `onPlay` 更新播放态，`onPause` / `onError` 更新暂停或失败态；切歌销毁旧上下文并忽略旧回调，不能用定时器或立即置为播放中冒充实际播放。

- jsapi `getUserProfile`（获取用户昵称/头像等资料）**只能在用户点击事件的同步调用栈中直接调用**：必须写在 `Button` 等元素的 `onClick` / `onTap` 等点击回调里同步触发，不能在页面加载、`useEffect`、定时器、异步 `await` 之后调用。**即使身处点击事件，只要点击事件里先调用了另一个 API B，然后在 API B 的成功/失败回调（或 Promise `.then`）里再调 `getUserProfile`，同样会失败**——因为此时已脱离用户手势的同步栈。若确需先请求其他数据再取用户资料，请把 `getUserProfile` 前置到点击事件最开头调用，拿到结果后再触发后续逻辑。
- `createInnerAudioContext`：创建实例后默认显式设置 `audio.obeyMuteSwitch = false`（宿主默认 `true` 在手机开启静音开关时会无声），除非需求明确要求跟随系统静音开关；远程 `src` 依赖开发者**request 合法域名白名单**（与 `Taro.request` 同源校验），未配置则真机/正式环境无声；静态音频 `src` 不得直接固化带 `x-expires` / `x-signature` / `Expires` / `lk3s` 等时效参数的临时签名 URL 或 `aio_server` / `aio_fe` / `open_ai_coding_chat_server` 等开发沙盒路径，应先经 `transfer_file` 转存或走 TOS 按需取链。若 `onError` 出现 `internal error: src protocol is invalid`（即便 `src` 看起来已是 `https`），按以下顺序排查，**不要**误判为预览环境 / Taro 宿主标识导致走错 `InnerAudioContext` 分支而去改环境检测逻辑：
  1. **先检查链接**：`src` 是否可访问、是否为合法完整 `https` URL、签名/鉴权参数是否过期或损坏。
  2. **再检查域名白名单**：该音频域名是否已加入 request 合法域名白名单。
- **开放能力 / JSAPI 异常必须打日志**：凡调用小程序开放能力（`Taro.*`、`ttRuntime?.*`、音频/视频上下文、授权、定位、选图、文件读写等），`fail`、`onError`、Promise `catch` 等异常路径必须用 `console.warn` 或 `console.error` 打印可定位信息（`errMsg` / `errNo` / `errCode` 或完整 error；音频还需带上当前 `src`），禁止静默吞掉失败。成功路径不必打日志。

## 导航栏与页面布局

落地页模板已默认 `navigationStyle: 'custom'`，顶部避让由 `<CustomNavSpace />` 处理。组件会在 `useReady` / `useDidShow` 后调用 `getCustomButtonBoundingClientRect`，根据状态栏、左上角按钮、右上角胶囊和可绘制区域动态计算高度；禁止改回原生导航，禁止使用固定 `pt-*` 或 `safe-area` 代替。导航栏中间区域留给官方关注组件，禁止放标题或其他内容。


`<CustomNavSpace />` 只负责几何避让，没有独立的视觉语义。默认由同一首屏视觉面连续承接导航避让区、标题区和首屏核心内容；不要创建只包住 `<CustomNavSpace />` 与标题、到正文前突然结束的高对比背景容器。按 `DESIGN.md` 实现为 `<FirstScreenSurface><CustomNavSpace /><FirstScreenHeader /><FirstScreenContent /></FirstScreenSurface>`，或让三者直接共享页面根背景。只有 `DESIGN.md` 明确给出独立头部语义和过渡方式时才拆分背景；首屏背景可以是浅色、深色、图片或渐变。

每个已注册页面都必须在自己的 `src/pages/**/index.config.ts` 中显式声明 `navigationBarTextStyle`。首次生成时检查全部页面；后续新增页面时检查新页面，修改页面顶部背景、头图、渐变、遮罩、整体主题或共享顶部组件时，重新检查所有受影响页面；仅修改页面中下部内容、接口或其它不影响顶部视觉的逻辑时无需重判。判断对象是页面首次进入时 `<CustomNavSpace />` 背后的实际顶部区域，不是页面整体主色、兴趣卡 `PrimaryColor` 或品牌色：浅色顶部使用 `'black'`，深色顶部使用 `'white'`。若图片、渐变或动态内容使顶部明暗不稳定，先增加稳定遮罩或底色，再选择固定值。`app.config.ts` 的 `window.navigationBarTextStyle` 只作为宿主兜底，页面配置是最终结果；禁止直接沿用兜底值而不检查页面，也禁止调用算色接口、截图算色或在运行时动态修改导航主题。

禁止调用 `setNavigationBarTitle`、`setNavigationBarColor`、`showNavigationBarLoading`、`hideNavigationBarLoading`、`hideHomeButton`（包括 `tt.*`、`ttRuntime.*`、`Taro.*` 及直接导入形式），导航栏和左上角按钮由宿主及模板统一管理。是否合规由 `pnpm lint` 的 `customNavigation/*` 检查，不要关掉规则。兴趣卡 widget（`opencard/`）不套用。

## 页面跳转与 TabBar

本节只适用于兴趣卡落地页主应用，不适用于兴趣卡（`opencard/`）。兴趣卡没有页面跳转和 TabBar，不要把本节规则带入 `opencard/` 子应用。

- 新增页面后必须同步更新 `src/app.config.ts` 的 `pages` 列表。
- `navigateTo` / `redirectTo` / `reLaunch` / `switchTab` 的 `url` 必须是已注册的小程序路由，禁止写 `src/...` 源码路径。
- 全局搜索跳转调用，逐一核对 `url` / `pagePath` 与 `pages` / TabBar 声明一致。
- 配置 TabBar 时，页面根容器禁止 `min-h-screen` / `h-screen`，改用 `h-full flex flex-col` 适配 `taro-tabbar__panel` 已计算好的可用高度；内容区使用 `flex-1 overflow-auto`。
- 修改 `src/app.config.ts` 后必须重启编译或重新执行 `pnpm dev`，Taro 编译器启动时读取页面入口列表。

### TabBar 图标生成

小程序的 TabBar 不支持 base64 或 SVG 图片，必须使用本地 PNG 文件。选择图标前，先查阅 Skill 的图标库文档；未明确列出的图标名按已安装图标包的 `types` 入口核对公开导出。

```bash
# 生成带选中状态的图标
node ./node_modules/@open-dy/lucide-taro/dist/generate-tabbar-png.mjs House Settings User -o ./src/assets/tabbar -c "#999999" -a "#1890ff"

# 指定输出目录、尺寸和描边宽度
node ./node_modules/@open-dy/lucide-taro/dist/generate-tabbar-png.mjs House Settings User -o ./src/assets/tabbar -c "#999999" -a "#1890ff" -s 81 -w 2

# 单个图标时可以指定输出文件名前缀，会额外生成 home-active.png
node ./node_modules/@open-dy/lucide-taro/dist/generate-tabbar-png.mjs House -o ./src/assets/tabbar --output home -c "#999999" -a "#1890ff"
```

CLI 参数：

- `--out, --out-dir, -o`（必填）：输出目录。
- `--output`（仅单图生效）：输出文件名前缀，默认与图标名相同。
- `--color, -c`（默认 `#999999`）：普通态图标颜色。
- `--active-color, -a`：选中态图标颜色；传入后会额外生成 `*-active.png`。
- `--size, -s`（默认 `81`）：图标尺寸。
- `--stroke-width, -w`（默认 `2`）：描边宽度。

在 `src/app.config.ts` 中使用生成的图标时，`iconPath` 和 `selectedIconPath` 必须以 `./` 开头，否则小程序端无法渲染。

```ts
export default defineAppConfig({
  tabBar: {
    color: '#999999',
    selectedColor: '#1890ff',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: './assets/tabbar/house.png',
        selectedIconPath: './assets/tabbar/house-active.png',
      },
      {
        pagePath: 'pages/settings/index',
        text: '设置',
        iconPath: './assets/tabbar/settings.png',
        selectedIconPath: './assets/tabbar/settings-active.png',
      },
      {
        pagePath: 'pages/user/index',
        text: '用户',
        iconPath: './assets/tabbar/user.png',
        selectedIconPath: './assets/tabbar/user-active.png',
      },
    ],
  },
});
```

## 落地页布局与组件细则

本 skill **不要求**业务代码做 H5 / Web 双端兼容。生成代码按抖音端语义编写；**禁止**为预览环境写 `Taro.getEnv()` 双端分支、H5 占位或浏览器 DOM 降级。

- 原生 `Input` / `Textarea` 必须用 `View` 包裹，背景、边框、圆角、padding 放外层；组件库 `Input` 例外，按组件库规则通过自身 `className` 覆写。
- UI `Input` + `Button` 横向布局时，flex 放外层 `View`，Input 用 `width: 100%`，按钮外层控制 `flexShrink`。
- Fixed 布局需要稳定时，可用 inline style 显式写 `position: fixed`、`display: flex`、`bottom` 等。
- 配置 TabBar 时，底部 fixed 元素要避开 TabBar，列表或内容区要留足底部内边距。
- `Network.request` 中的 `timeout` 参数最大值为 `60000`。
- `Network.request` 使用默认或显式 JSON Content-Type 发送非 GET 请求时（例如 POST、PUT、PATCH、DELETE），必须提供有效的 JSON `data`。没有业务参数也请显式传 `data: {}`，例如 `Network.request({ url: "/api/decision/flip", method: "POST", data: {} })`。省略或传 `undefined`、`null`、空字符串可能让旧版真机 SDK 发出空请求体，Fastify 会在业务路由前报 `FST_ERR_CTP_EMPTY_JSON_BODY`。非 JSON 请求按接口契约传参，动态封装需验证最终发出的请求头和请求体。
- 文件上传统一走 `Network.uploadFile`。
- 支持自动压缩的 Taro SDK 会在上传前尝试压缩符合条件的本地 JPEG。绝对 URL 直传、托管上传和具备原生文件与图片能力的抖音小程序预览都走同一套逻辑。业务直接向 `Network.uploadFile` 传入原始 `filePath` 和上传参数，旧版 SDK 也沿用这个入口。
- 非 JPEG、压缩失败或压缩收益不足时，用原文件继续上传。H5 和 OpenCard 卡片本体沿用原文件。压缩生成的临时文件由宿主回收。
- 对超过 10 MiB 且符合输入限制的 JPEG，先用质量 `65` 压缩，必要时用 `50` 从原图再压一次。该档最多处理 4000 万像素，方向为 `left`、`right` 或 `down` 的图片也会尝试压缩。只有宽高和方向与原图一致、体积至少减小 10% 的结果才会用于上传。
- 文件下载统一走 `Network.downloadFile`。
- 业务文件 TOS 按 DEV、PROD 分别判断。仅当目标环境为 `Ready`（含共享老桶）且宿主支持时，才可使用以下 TOS 上传和下载示例。`NotOpened` 时不生成或推荐托管上传，也不通过预览代理或其他 API 绕过限制。
- 省略 `url`、传入空字符串或相对路径都走托管上传。使用完整 HTTP(S) 地址直传时，仍遵守原服务域限制。
- 状态未知时先查询目标环境的 TOS 可用性，仍不明确时请用户确认。不要根据文件入口是否可见或预览是否成功推断。

```tsx
import { Network } from "@/network";

export default function Index() {
  const onUploadFile = useCallback(async () => {
    // 上传文件到tos，Network.uploadFile中针对tos进行了特殊处理，所以不需要填入url以及name，但是需要填入filePath和fileName
    const res = await Network.uploadFile({
      filePath: "", // 本地文件路径
      fileName: "dir/bg.png", // 上传到tos的位置路径
    });
    console.log(res.errMsg);
  }, []);

  const onDownloadFile = useCallback(async () => {
    // 从tos下载文件到Network.downloadFile中针对tos进行了特殊处理，所以不需要填入url，但是需要填入filePath
    const res = await Network.downloadFile({
      filePath: "dir/bg.png", // tos中的文件路径
    });
    console.log(res.tempFilePath);
  }, []);

  return <View />;
}

```

- 发起SSE请求，需要使用 `Network.streamSse`。不需要填写 `timeout` 参数。
- 后端读取上传文件时优先使用小程序侧 `file.path`（模板网络层已收敛）；不要在业务代码中再拆 H5 `file.buffer` 分支。
- `Taro.getWindowInfo` 存在兼容性问题时，优先使用 `Taro.getSystemInfoSync`。
- `Taro` 中缺失的小程序 API，统一通过 `ttRuntime?.xxx` 调用（需做可选链兜底）。常见映射见下表，详细参数 / 错误码 / 代码示例见 [ttRuntime API 详解](#ttruntime-api-详解)：

| Taro 缺失 API | 替代方案 | 适用场景 |
| --- | --- | --- |
| `canIUseVideoFormat` | `ttRuntime?.canIUseVideoFormat` | 判断是否支持指定编码格式的视频资源（仅 `.mp4` / `.m3u8`） |
| `prerenderVideo` | `ttRuntime?.prerenderVideo` | 视频预渲染，缩短首帧耗时（基础库 3.16.0+） |
| `createSceneActivityContext` | `ttRuntime?.createSceneActivityContext` | 同步获取侧边栏复访营销活动 `SceneActivityContext` 实例（基础库 3.27.0+） |
| `getSidebarActivity` | `ttRuntime?.getSidebarActivity` | 获取生效中侧边栏活动 id 列表（基础库 3.6.0+，仅抖音宿主） |
| `navigateToScene` | `ttRuntime?.navigateToScene` | 跳转到指定小程序入口场景，目前仅 `'sidebar'`（基础库 3.6.0+，仅抖音宿主） |
| `startFacialRecognitionVerify` | `ttRuntime?.startFacialRecognitionVerify` | 实名认证活体检测（基础库 2.52.0+，仅抖音/抖音极速版 22.4+） |
| `showDouyinOpenAuth` | `ttRuntime?.showDouyinOpenAuth` | 调起抖音开放能力授权弹窗，获取 `ticket` 换取 `access_token`） |
| `getCustomButtonBoundingClientRect` | `ttRuntime?.getCustomButtonBoundingClientRect` | 同步获取自定义导航栏内不可改变元素（左上角 logo/返回、右上角胶囊）的位置信息 |

> **统一约定**（不再在各小节重复）：调用前一律 `ttRuntime?.xxx?.(...)` 双重可选链兜底；宿主不支持时按失败路径 `console.warn` 并做业务提示，**不要**再写一套 H5 降级 UI。

### ttRuntime API 详解

`ttRuntime` 调用之前需要声明，示例如下：

```tsx
const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== "undefined" ? tt : undefined;
```

#### `canIUseVideoFormat`

- **作用**：判断当前宿主是否支持指定编码格式的视频资源；目前仅支持 `.mp4` 与 `.m3u8` 封装格式的视频判断。
- **入参**：`format`（string，编码格式标识，按官方文档枚举传入，常见用法是判断 H.265 是否支持）。
- **回调**：`success({ result: boolean })` / `fail({ errMsg })`。

```ts
ttRuntime?.canIUseVideoFormat?.({
  format: 'H.265',
  success: ({ result }) => setSupportH265(result),
  fail: ({ errMsg }) => console.warn(errMsg),
});
```

#### `prerenderVideo`

- **作用**：在 `<video>` 组件创建前预渲染视频，缩短首帧耗时（基础库 `3.16.0+`，异步方法）。
- **入参**：`src`（必填）；`size`（可选，单位 byte，默认 `400 * 1024`，取值范围 `(0, 10M]`）。
- **复用规则**：全局仅保存**一个**预渲染视频；只有**创建** `video` 组件时可以复用预渲染结果，更新 `src` 等属性**无法**复用，建议「预渲染 → 创建播放 → 再预渲染下一个」流水线。
- **回调**：`success({ errMsg })` / `fail({ errMsg })`。

```ts
ttRuntime?.prerenderVideo?.({
  src: nextVideoSrc,
  size: 1024 * 1024,
  success: () => setReadySrc(nextVideoSrc),
  fail: ({ errMsg }) => console.warn(errMsg),
});
```

#### `createSceneActivityContext`

- **作用**：同步获取**侧边栏复访营销活动** `SceneActivityContext` 实例（基础库 `3.27.0+`），实例方法 `query` / `checkScene` / `bind` / `jump` / `receive` / `on`。
- **接入前置**：在控制台/OpenAPI 创建复访营销活动，引流方式选「小程序内组件调用」、弹窗样式选「自定义样式」，否则 `bind` 会返回 `21001` / `21011`。
- **调用顺序**：先 `checkScene` → 非侧边栏场景调 `bind`（成功后可 `jump` 跳转首页侧边栏；未先 `bind` 直接 `jump` 会得到 `21041`）；侧边栏场景调 `receive`（错误场景 `21021`）。
- **事件监听**：用 `on(cb)` 监听 `bind` / `receive` / `autoReceive`(≥3.32.0) / `toUse`(≥3.32.0) 四类事件，回调结构 `{ eventType, data: { welfareId } }`；建议在 `App.onLaunch` 中用 `Taro.canIUse?.('createSceneActivityContext')` 包一层。
- **`bind` 返回字段**：`mainTitle` / `subTitle` / `imageUrl` / `leftButtonText` / `rightButtonText` / `extra`。
- **调试**：不支持开发者工具，需真机线上调试。

```ts
// App.onLaunch
const ctx = ttRuntime?.createSceneActivityContext?.();
ctx?.on(({ eventType, data }) => console.log(eventType, data.welfareId));

// 非侧边栏页面：先 checkScene，再 bind → jump
if (ctx?.checkScene({ scene: 'bind' })) {
  ctx.bind({
    activityId: '', // 留空则使用最近创建的活动
    success: (res) => setWelfare(res),
    fail: ({ errMsg, errNo }) => console.warn(errMsg, errNo),
  });
}
ctx?.jump({ fail: ({ errMsg, errNo }) => console.warn(errMsg, errNo) });

// 侧边栏页面：先 checkScene，再 receive
if (ctx?.checkScene({ scene: 'receive' })) {
  ctx.receive({
    success: ({ welfareId }) => grantWelfare(welfareId),
    fail: ({ errMsg, errNo }) => console.warn(errMsg, errNo),
  });
}
```

#### `getSidebarActivity`

- **作用**：获取生效中**侧边栏活动 id 列表**（基础库 `3.6.0+`，仅抖音宿主），常与 `navigateToScene` 联动跳转侧边栏。
- **回调**：`success({ activityList: string[], errMsg })` / `fail({ errMsg, errorCode, errorType })`。
- **使用约束**：`activityList` 可能为空数组，调用 `navigateToScene` 前需判空；`172991`（server error）属框架内部问题，需重试或提工单；本接口仅**查询**生效活动 id，**不要**与 `createSceneActivityContext` 的复访绑定/领取流程混用。

```ts
ttRuntime?.getSidebarActivity?.({
  success: ({ activityList }) => {
    if (!activityList?.length) return;
    ttRuntime?.navigateToScene?.({
      scene: 'sidebar',
      activity: activityList[0],
      fail: ({ errMsg }) => console.warn(errMsg),
    });
  },
  fail: ({ errMsg, errorCode }) => console.warn(errMsg, errorCode),
});
```

#### `navigateToScene`

- **作用**：跳转到指定小程序入口场景（基础库 `3.6.0+`，仅抖音宿主），目前 `scene` 仅支持 `'sidebar'`。
- **入参**：`scene`（必填，目前只能传 `'sidebar'`，否则 `173099`）；`activity`（必填，但允许传空串——传空串或无效 id 会展示兜底样式）。
- **回调**：`success({ code, errMsg })`，`code` 取值 `0` 成功跳转 / `1` 用户取消；`fail({ errMsg, errorCode, errorType })`。
- **典型错误码**：`173086 invoke too frequently`（需做节流）、`173091 internal error`（框架内部错误）、`173099` 参数错误。

```ts
ttRuntime?.navigateToScene?.({
  scene: 'sidebar',
  activity: activityId,
  success: ({ code }) => {
    if (code === 0) trackJumpOk();
    if (code === 1) trackUserCancel();
  },
  fail: ({ errMsg, errorCode }) => console.warn(errMsg, errorCode),
});
```

#### `startFacialRecognitionVerify`

- **作用**：抖音小程序**实名认证活体检测**（基础库 `2.52.0+`，仅抖音 / 抖音极速版 `22.4+`），是三步流程的第二步：服务端 `get_ticket` → 端上调起活体 → 服务端 `get_res` 拉结果。
- **接入前置**：
  1. 火山引擎注册账号并开通「身份认证（有源认证）」服务，由 AI 中台同学分配 `scene`（形如 `microapp_xxx`）。
  2. 在 [开发者平台](https://developer.open-douyin.com/console) 生成公私钥并启用敏感数据加解密。
- **入参**：
  - `ticket`：由服务端 `https://ma.zijieapi.com/api/apps/facial_recognition/v3/get_ticket` 生成，请求体包含 `app_id` / `open_id` / `access_token` / `scene` / `aid` / `identity_code` / `identity_name` / `encryption_info`；身份证号与姓名不匹配会签 ticket 失败；`ticket` 有效期 30 天。
  - `scene`：必须与服务端签 ticket 时一致。
  - `certAppId`：抖音 = `1128`、抖音极速版 = `2329`（抖音火山版 `8663` 已下线）。
- **回调**：`success({ verifyResult, errMsg })`，`verifyResult` 即中台 `auth_ticket`，需回传服务端再调 `/v3/get_res` 拿 `flow_data`（`user_video` / `user_image` 链接 5 min 失效，最多重拉 3 次；`score` 取值 `0~100`，结合 `threshold1/2/3` 做误识率判断）；`fail({ errMsg, errNo })`。
- **典型错误码**：`10200` 用户拒绝认证、`10208` 拒绝相机权限、`10104` 单用户每日 15 次限流、`21101` 中台扣费失败、`21106` 二要素不匹配、`21107` 认证失败、`21108` 中途取消、`21111` 超时过期、`21112` 未成年人、`21113` 人脸未通过、`10301` 宿主不支持。
- **计费**：仅 `get_ticket` 成功 **且** 端上调用 `startFacialRecognitionVerify` 触发数据源比对后才会计费，按自然月结算。

```ts
// 1) 服务端先调 get_ticket 拿 ticket（此处省略）
ttRuntime?.startFacialRecognitionVerify?.({
  ticket,
  scene: 'microapp_xxx',
  certAppId: '1128',
  success: ({ verifyResult }) => {
    // 2) 把 verifyResult / ticket 回传服务端，由服务端调用 /v3/get_res 拉 flow_data
    reportAuthResult(verifyResult);
  },
  fail: ({ errMsg, errNo }) => {
    if (errNo === 10200 || errNo === 10208) return; // 用户拒绝 / 拒授权，按取消处理
    if (errNo === 10104) toast('今日认证次数已用完'); // 15 次/日
    console.warn(errMsg, errNo);
  },
});
```

#### `showDouyinOpenAuth`

- **作用**：调起**抖音开放能力授权弹窗**（基础库 `1.93.0+`，仅抖音宿主、异步方法），返回 `ticket`，由服务端换取长期 `access_token`。
- **接入前置**：小程序拥有者需先在抖音开放平台「应用详情 → 能力 → 用户数据能力 → 抖音账号数据」**申请并审批通过** 对应权限。仅可在抖音 App 内调起。
- **scope 来源**：生成前逐项读取目标 OpenAPI 原子详情。只有 `constraints.authorization_entry` 为 `tt.showDouyinOpenAuth` 且 `constraints.miniapp_auth.supported` 为 `true` 时才能生成授权调用；`scopeList` 使用原子详情的 `constraints.scope`；`miniapp_auth` 用于校验授权支持状态和场景。
- **组合校验**：汇总代码实际调用的全部用户态 OpenAPI；只合并 `miniapp_auth.scene` 相同的 scope，去重后单次最多 3 个，并校验 `grantPermissions` 完整覆盖。任一能力不支持小程序授权时停止生成并说明限制，不能遗漏该能力的 scope 后继续。
- **入参**：`scopeList` 与 `scopes` 二选一，推荐使用 `scopeList`；同时传入时 `scopeList` 优先生效。
  - `scopes` 为历史兼容参数，类型为 `Record<string, 2>`，key 是抖音开放平台已开通的 scope，value 仅支持 `2`（非必选，默认不选中），`0/1` 当前不支持。
  - 单次授权最多传入 `3` 个 scope，且仅支持同一场景内的能力组合；传入未开通或不符合平台规则的 scope 会直接失败。
  - 增量授权默认支持，无需传入 `incremental_authorization`。
- **回调成功**：`{ ticket, grantPermissions, errMsg: 'showDouyinOpenAuth:ok' }`；`ticket` 用于服务端按开放平台授权流程换取 `access_token`，`grantPermissions` 为用户实际授权的 scope 列表。
- **回调失败**：`{ errMsg: 'showDouyinOpenAuth:fail ...' }`，常见 `errNo`：
  - `10201` 用户拒绝隐私协议授权；`10202` 隐私协议中未定义相关隐私信息类型；
  - `10301` 当前宿主不支持该能力；`20000` `scopeList` 为空；
  - `21100` 登录失败、`21101` 获取权限票据失败、`21102` 获取权限信息失败、`21103` 获取权限授权码失败；
  - `21104` 没有可用的授权权限、`21105` 用户取消授权、`21106` 单次授权 scope 超过 `3` 个、`21107` 传入的 scope 不符合平台规则。
- **使用约束**：`ticket` 不要在端上换 `access_token`，必须由服务端持 `APP Secret` 完成换取；该接口仅支持在抖音 App 内调用。

```ts
ttRuntime?.showDouyinOpenAuth?.({
  scopeList: ['ma.item.data'],
  success: ({ ticket, grantPermissions }) => {
    // 把 ticket 回传服务端，由服务端调用开放平台接口换 access_token
    reportDouyinOpenAuth({ ticket, grantPermissions });
  },
  fail: ({ errMsg, errNo }) => {
    if (errNo === 21105) return; // 用户取消授权，按取消处理
    console.warn(errMsg, errNo);
  },
});
```

#### `getCustomButtonBoundingClientRect`

- **作用**：**同步**获取自定义导航栏下不可改变元素（左上角 logo / 返回按钮、右上角反馈 + 更多 + 关闭组成的胶囊）的位置信息，坐标以屏幕左上角为原点。常用于自定义导航栏布局时避让原生胶囊、对齐左上角返回区域。
- **入参**：`options` 可选；`measurementUnit`（string，默认 `px`，可选 `rpx`）设置返回值单位。
- **返回值**（同步返回 object）：
  - `leftIcon`（object | `undefined`）：左上角 logo / 返回按钮的位置信息；元素不存在或获取时机太早时为 `undefined`。字段：
    - `width`（number）：宽度。
    - `height`（number）：高度。
    - `top`（number）：上边界坐标。
    - `right`（number）：右边界坐标。
    - `bottom`（number）：下边界坐标。
    - `left`（number）：左边界坐标。
  - `capsule`（object | `undefined`）：右上角反馈 + more + close 组成的胶囊位置信息；元素不存在或获取时机太早时为 `undefined`。字段与 `leftIcon` 相同（`width`、`height`、`top`、`right`、`bottom`、`left`，含义同上）。
  - `customNavigation`（object）：自定义导航栏**可绘制区域**信息。字段：
    - `width`（number）：可绘制区域的宽度。
    - `height`（number）：可绘制区域的高度。
    - `marginLeft`（number）：可绘制区域距离可使用窗口的左边距。
    - `marginRight`（number）：可绘制区域距离可使用窗口的右边距。
    - `marginTop`（number）：可绘制区域距离可使用窗口的上边距。
    - `centerLineToTop`（number）：中线到顶部的距离。
- **使用约束**：
  - **仅在自定义导航栏（`navigationStyle: 'custom'`）下调用才返回真实数据**；默认导航栏下调用会返回失败。
  - 建议在 `Page.onReady` 或更后的时机（Taro 中即 `useReady` / `useDidShow`）调用，过早调用可能拿到不准确的宽高/位置；元素未真实显示时对应字段（如无左上角组件则 `leftIcon`）不返回。
  - 分屏场景返回还原为 100% 全屏时的布局信息。
  - 属同步方法，无 `success` / `fail` 回调。

```ts
// 需先在页面 config 设置 navigationStyle: 'custom'
const rect = ttRuntime?.getCustomButtonBoundingClientRect?.({ measurementUnit: 'px' });
if (rect?.capsule) {
  // 让自定义导航栏标题/按钮避让右上角原生胶囊
  const { left, top, height } = rect.capsule;
  setNavLayout({ capsuleLeft: left, capsuleTop: top, capsuleHeight: height });
}
```

## 兴趣卡相关约束（落地页侧）

本产品线**固定**走兴趣卡（`opencard/`）+ 兴趣卡落地页；**禁止**在主应用 `src/` 实现兴趣卡 UI / CardDataModel。

**硬约束**：任何兴趣卡 UI、widget、CardData 渲染 → **必须立即转出** `${SKILL_DIR}/references/opencard/opencard.md`。

### 触发信号

命中以下任一信号时，在落地页实现之外同步进入兴趣卡流程（`opencard.md`）：

- 兴趣卡、兴趣卡落地页
- Feed 卡、兴趣卡、用户异形卡、小花卡（历史同义）
- `opencard`、`feed/feed-card.json`、`/api/dy_card/data`、`dy_card`

### 类型选择

- **不向用户询问** Feed 卡 / 卡片类型；默认且仅支持兴趣卡（内部 = 自定义 opencard）。
- 不生产「仅数据型 schema、无 opencard widget」的独立分支。

### 服务端接口（与兴趣卡共用）

- 兴趣卡先按 `server-requirements.md` 判断必要性；需业务服务时实现正式接口 `ALL /api/dy_card/data`，下文接口约束及示例适用于此分支，规则见 `opencard.md` + `card-data-model.md`。无需业务服务时按 `server-artifacts.md` 使用随包或前端 SDK 数据与 `none`，保留默认接口骨架。
- 模板中的 `ALL /api/examples/dy_card/data` 只是示例，不能替代正式接口。
- 正式接口必须放在独立业务 module 中，不要继续堆在 `server/src/app.controller.ts`。
- 返回体固定为 `{ success: boolean; data: string }`；兴趣卡走 CardDataModel（见 `card-data-model.md`）。
- 提交/投票/保存等写操作走独立 mutation API，禁止在 mutation 响应中返回 UI 字段。
- 如需读取用户身份，优先从 Header 中提取 `x-tt-openid`。
- 如需调用抖音 OpenAPI，按业务需要读取委托令牌 `x-dy-delegatetoken`。

示例骨架：

```ts
@All('dy_card/data')
@HttpCode(200)
async getDyCardData(
  @Headers('x-tt-openid') openId?: string,
  @Headers('x-dy-delegatetoken') delegateToken?: string,
): Promise<{ success: boolean; data: string }> {
  // data = JSON.stringify(CardData)；须符合 opencard/card-data/types.ts
}
```


## 图片识别落地页 / 小程序约束

需要理解、分类或提取用户图片内容时，按以下链路实现：小程序选图 → 业务服务端 → 支持图像输入的多模态模型。「以图搜索抖音内容」应走 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md` 的 `searchVision`，不属于本节的通用图像理解。

### 前端

- 使用 `Taro.chooseImage({ count: 1, sourceType: ['album', 'camera'] })`；同时按隐私协议规则配置相机和相册权限。
- 先处理用户取消、空路径、不支持的格式和过大图片。超过业务限制时先用 `Taro.compressImage` 压缩，不要把原图无限制转为 Base64 JSON。
- 如果业务接口约定 Base64，按 `tt.FileSystemManager.readFile` 原子详情中的 Promise 示例读取文件（`encoding: 'base64'`），从结果的 `data` 字段取得内容；只把纯 Base64 字符串放入 `imageBase64`；不要重复添加 `data:image/...;base64,` 前缀。
- 上传、识别期间展示明确的 loading，禁用重复提交；失败后允许重试或重新选图。不要在日志中输出 Base64 原文。

### 服务端

- 正式接口使用 `POST /api/vision/recognize`，放在独立业务 module 中。服务端须限制请求体和解码后文件大小，通过文件签名校验实际格式，不信任客户端扩展名或 MIME 声明。
- 图像理解属于多模态文本生成，不是「图片生成」。必须使用 `douyin-interest-card-llm`，先确认支持图像输入的模型、完成权限校验并检查目标项目中 SDK 的实际导出，再按该模型和 SDK 的当前多模态协议组装请求。
- 禁止把图片塞进只支持纯文本的旧 `messages`，也禁止生成 `parts: [{ type: 2, image: ... }]` 这类与当前 SDK 类型不匹配的代码。
- `x-dy-delegatetoken` 只在服务端透传给 SDK，不落库、不记日志。模型输出必须做结构化校验；不得直接 `JSON.parse` 未校验的自由文本，不得将底层错误、凭据或原始模型响应原样返回前端。
- 验收至少覆盖：用户取消、过大/非法图片、模型无权限、超时、非法模型输出和正常识别。

## 基础信息

首次生成**有实际内容**后必须处理基础信息；用户明确要求补齐或修改资料（包括附截图说“补齐这些信息”）时，也直接进入本节。仅补资料不重新规划玩法、不初始化工程、不改业务代码，也不为此生成代码提交；若本轮还有业务修改需求，继续原任务。只在讨论需求、尚无实际产物时，不主动初始化资料。

`microapp_save_data_info` 按传入字段增量更新，未传字段保持原值，不需要整份带回。首次实际产物检查名称、图标、简介、搜索别名、搜索标签；用户只指定部分字段时，以本轮指定项为准，不顺手修改其他项。

本轮已有同一 AppID 的成功读取、且此后没有相关写入时，可复用该结果。只续改业务、已有资料已确认齐全且未改资料时，不强制重复读写；没有实际产物的需求讨论也不因交付检查触发资料工具。

### 名称 / 图标 / 简介 / 搜索别名 / 搜索标签

读取工具：`microapp_get_data_info`。写入工具：`microapp_save_data_info`。

1. **先读再决定是否写入**：从当前工程的可信 `APP_ID` 取得目标 AppID，调用 `microapp_get_data_info`。缺字段、`null`、去掉首尾空白后为空的字符串都算缺失；搜索别名/搜索标签须解析 JSON 数组字符串，`[]` 或无有效项不能算已填写。目标字段均有效且用户未要求修改时跳过 save，保留已有值。读取失败或 AppID 缺失时先说明阻塞，不能当作空资料覆盖。
2. **构造实际字段补丁**：仅补空项或用户明确要求修改的项。拟定名称/简介，按需用 `GenImagesByText` 生成图标，并按下方规则生成搜索别名/搜索标签。字段必须放在 `MicroAppInfo` 内，值均为字符串；`searchAlias` / `searchTag` 是 JSON 数组字符串，不是直接传数组。图标使用真实、完整的 CDN URL，保留全部签名 query；生成了图片或附件不等于已写入 `appIcon`，本地文件路径和占位 URL 不能作为图标保存。
3. **非空检查后调用 save**：先按下方字段规范与「写入前逐项自检」校验补丁。`MicroAppInfo` 必须至少有一个实际待写字段，禁止 `{}`、`null`、空字符串或占位内容；没有待写字段就跳过，不发送空请求。若工具 schema 无法表达所需嵌套字段，停止并说明阻塞，不能降级为提交空对象。按工具实际返回结构检查业务结果，工具报错或 `BaseResp.StatusCode` 非零均不能当作保存成功；返回码为零也不能替代下一步回读。
4. **用同一 AppID 回读确认**：save 后再次调用 `microapp_get_data_info`，逐项核对本次补丁字段与预期值一致；搜索数组先解析再比较，不能只看字符串非空。保留未修改的已有非空字段。读回仍为空、字段缺失、值不匹配或读取失败时，标记为未完成，禁止直接回复“已补齐”“已保存”或“图标已配置”。代码文件、图片产物、`pnpm verify` 或 `done` 成功均不能证明基础信息保存成功。
5. **失败后有界修正**：工具不可用或权限失败时停止并说明未保存项；save 超时等结果不明时先回读，不盲目重发。参数或读回不一致时，先核对 AppID、字段嵌套、字符串类型及实际待写值。只有发现具体可修正的参数问题时，才最多修正一次并再次 save、回读；参数均正确但读回仍不一致时，直接报告未保存，不原样重发同份补丁碰运气。修正后仍失败则如实报告未保存项与阻塞，不重复空参保存、不无限重试。只有回读确认的字段才可在最终回复中声称已保存；本轮含代码修改时，在 `done` 或交付总结前完成此检查。

名称和简介需要补齐时，调用参数应采用以下嵌套结构；执行前将示例 AppID 和业务内容替换为当前工程的实际值，其他无待写值的字段不要带入：

```json
{
  "AppID": "<当前工程的实际 APP_ID>",
  "MicroAppInfo": {
    "appName": "家常菜谱查询",
    "summary": "按食材和口味查找家常菜，查看完整做法与用料，快速安排每天的菜单。"
  }
}
```

| 参数 | 规范 |
| --- | --- |
| `AppID` | 环境变量 `APP_ID` |
| `MicroAppInfo.appName` | 名称；**4–20 字符**（中文等非 ASCII 计 2，ASCII 计 1）。须具体可辨识，从用户视角描述实际功能，让用户看懂用途与操作方向；不能仅用地名、行业/品类、抽象概念或缺少功能描述的主题短语，不用内部术语、黑话。正例：`生成今日穿搭`、`记录每日步数`；反例：`北京`、`美食`、`生活`、`穿搭灵感`、`星座` |
| `MicroAppInfo.appIcon` | 图标 CDN 完整 URL（勿下载）。方形；宽高 **≥200**；按 **200×200** 理解；**png/jpg/jpeg**；**≤2MB**；简洁可识别 |
| `MicroAppInfo.summary` | 简介；**20–120 字符**（计数同名称） |
| `MicroAppInfo.searchAlias` | **搜索别名**：对兴趣卡名称的泛化，须贴切描述卡片核心功能。JSON 数组字符串；**每一项只能是中文汉字**（禁止英文/数字/符号/空格，如 `AI`、`PK`、`3D`）；**默认生成 5 项，上限 5 项**（去重且与卡片能力强相关）；每项 **2～10 字**；例：三国故事重演卡 → `["三国故事","三国角色扮演",…]`；原名「一本答案之书」→ `["答案之书","随机答案",…]`；**禁止** `["AI答案","AI解读武将"]` |
| `MicroAppInfo.searchTag` | **搜索标签**（出卡 query）：描述卡片提供的**具体功能**，尽量采用**主谓宾**结构（动作/能力 + 对象），须覆盖卡片各子功能。JSON 数组字符串；**每一项只能是中文汉字**（禁止英文/数字/符号/空格，如 `AI`）；**默认生成 5 项，上限 10 项**（去重且与卡片功能相关）；每项 **2～10 字**；例：三国故事重演卡 → `["演绎火烧赤壁故事","选择草船借箭结局","体验三国历史剧情",…]`；「双色球」→ `["查询双色球开奖","查询双色球开奖结果","查看最新双色球结果",…]`；**禁止** `["AI武将分析","三国AI解读"]`，也禁止纯名词堆砌如 `["三国历史","双色球"]` |

#### 别名 & 标签生成要求

- **格式**：每一项只能是中文汉字，每项 **2～10 字**；`searchAlias` 默认生成 **5** 项、上限 **5** 项；`searchTag` 默认生成 **5** 项、上限 **10** 项。
- **红线（绝对不能碰）**：不能含政治、色情、暴力、侵权内容；不能有联系方式（电话/网址/邀请码）、广告语、排行榜、「国家级/最高级」等极限词、测试数据（`test`/测试）；不能蹭字节品牌（抖音/今日头条等）；游戏兑换码/激活码直接驳回；医疗/心理疾病词（抑郁症/自闭症等）也不行。
- **要具体，别宽泛**：不要用「电话、小说、美食、快递、北京」这类纯大类 / 纯地名 / 通用名词；须结合服务内容，如「北京鲜花预定」「言情小说」才合格。
- **搜索标签用主谓宾写功能**：`searchTag` 要描述这张卡片提供的具体功能，尽量采用主谓宾结构（谁/什么 + 做什么 + 对象，或「动作 + 对象」），如「查询双色球开奖结果」「演绎火烧赤壁故事」「生成运动海报」；避免只有主题名词、无动作信息（如「三国历史」「双色球」）。
- **名实相符**：搜索词写的功能，落地页/小程序里必须真能找到。写了「租手机」就得有租手机服务；写了某本书名/剧名，点进去得有对应内容。禁止挂羊头卖狗肉。
- **别和小程序名字一模一样**：与 `appName` 完全相同会过不了。须做差异化改写（换顺序、少俩字、同义近义等）；生成项仍须是纯中文汉字、无空格，不要靠英文大小写或空格凑差异。

> **写入前逐项自检**：调用 `microapp_save_data_info` 前，按上表确认 `appName` 具体可辨识、有用户视角、名实相符且长度合规；`searchAlias` / `searchTag` 每一项按 `^[\u4e00-\u9fff]{2,10}$` 校验；含英文（如 `AI`）、数字、符号、空格的一律改写或删除后再写入（例 `AI运动海报`→`运动海报`）。删项后可在上限内继续补纯汉字新项。同时核对：未触碰红线、足够具体、名实相符、与 `appName` 不完全相同。

### 隐私协议

未命中任何隐私协议 JSAPI、且当前仍无任何隐私协议配置时，兜底配置「用户昵称、头像」（**隐私协议**至少配置一条，审核需要）。命中 JSAPI 时的补配规则与提示文案见编排 prompt。

## 校验

复杂需求：`pnpm verify`（流程与前置验收见 `fullstack.md`）；简单需求见编排 prompt。

1. 如有服务端接口：路径、方法、入参、响应字段、错误形态逐项一致；涉及 DB/LLM/OpenAPI 时按 `fullstack.md` 专项检查。

2. 兴趣卡：

- 确认工程根为 `/workspace/project/card-app`。
- 确认 `opencard/` 已初始化/补装；卡片 UI 在 `opencard/src/`；涉及服务端时 CardDataModel 与 `resolveCardData()` 完整。
- 确认 `feed/feed-card.json` 与 `ALL /api/dy_card/data`。
- 确认素材 URL 完整，未 download 到本地。
