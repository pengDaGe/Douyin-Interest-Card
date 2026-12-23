<!-- Generated from packages/lucide-taro/README.md. Do not edit. -->

> 本文收录配套图标库的文档；图标包是工程的独立依赖，不由 SDK 重新导出。业务从 `@open-dy/lucide-taro` 导入，Feed OpenCard 不使用。实际版本和可用图标以当前工程安装的图标包及其公开导出为准。

# @open-dy/lucide-taro

面向 Taro 小程序的 Lucide 图标组件库，并提供生成小程序 TabBar PNG 图标的命令行工具。

## 安装

```bash
pnpm add @open-dy/lucide-taro
```

项目需要同时安装兼容版本的 React 与 `@tarojs/components`。

## 使用图标组件

图标名和常用 API 与 `lucide-react` 保持一致，业务代码必须从 `@open-dy/lucide-taro` 导入：

```tsx
import { House, Search, Settings } from '@open-dy/lucide-taro'
import { View } from '@tarojs/components'

export function Actions() {
  return (
    <View className="flex items-center gap-3">
      <House size={24} color="#1677ff" strokeWidth={2} />
      <Search size="20" color="#111827" />
      <Settings size={20} color="#6b7280" />
    </View>
  )
}
```

### 图标属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `string \| number` | `24` | 图标宽高 |
| `color` | `string` | `currentColor` | 描边颜色；小程序中建议始终显式传入 |
| `strokeWidth` | `string \| number` | `2` | 描边宽度 |
| `filled` | `boolean` | `false` | 使用 `color` 填充图标 |
| `absoluteStrokeWidth` | `boolean` | `false` | 缩放尺寸时保持视觉描边宽度 |
| `className` | `string` | - | 添加到图标节点 |
| `style` | `CSSProperties` | - | 添加到图标节点 |

默认通过 Taro `Image` 显示 SVG data URI。启用工坊 SDK 的 Lynx 构建适配后，Lynx 页面使用原生 `svg` 的 `content`，WebView 页面继续使用 `Image`。

- `className` 和 `style` 只影响外层节点，不会把 CSS `color` 传入 SVG。
- 不要依赖 `currentColor` 或 `text-*` class 改变图标笔画，始终显式传递 `color`。
- 图标所在的按钮或容器应提供明确宽高和居中布局。

## 全局默认属性

可以使用 `LucideProvider` 为子树设置默认值：

```tsx
import {
  Bell,
  LucideProvider,
  MessageCircle,
} from '@open-dy/lucide-taro'

export function IconGroup() {
  return (
    <LucideProvider size={20} color="#475569" strokeWidth={2}>
      <Bell />
      <MessageCircle color="#1677ff" />
    </LucideProvider>
  )
}
```

组件自身的属性会覆盖 Provider 默认值。`useLucideContext()` 可读取当前默认配置。

## 查找可用图标

包会导出 Lucide 的 PascalCase 图标名及常见兼容别名。不要猜测图标是否存在，使用前搜索类型声明：

```bash
rg "declare const House" node_modules/@open-dy/lucide-taro/dist/lucide-taro.d.ts
```

常见命名形态包括 `House`、`HouseIcon` 和部分历史别名。准确导出列表以 `dist/lucide-taro.d.ts` 为准。

## 生成 TabBar PNG

小程序 TabBar 不支持 SVG 或 data URI，需要使用本地 PNG。安装 `sharp` 后，可使用包内命令生成普通态和选中态图标：

```bash
pnpm add -D sharp

pnpm exec generate-tabbar-png House Search User \
  -o ./src/assets/tabbar \
  -c "#999999" \
  -a "#1677ff"
```

生成结果：

```text
src/assets/tabbar/
├── House.png
├── House-active.png
├── Search.png
├── Search-active.png
├── User.png
└── User-active.png
```

### CLI 参数

| 参数 | 说明 |
| --- | --- |
| `<icon...>` | 一个或多个 PascalCase 图标名 |
| `-o, --out <dir>` | 输出目录，必填 |
| `--output <name>` | 单图模式的输出文件名前缀 |
| `-s, --size <n>` | PNG 尺寸，默认 `81` |
| `-c, --color <hex>` | 普通态颜色，默认 `#999999` |
| `-a, --active-color <hex>` | 选中态颜色；传入后额外生成 `-active.png` |
| `-w, --stroke-width <n>` | 描边宽度，默认 `2` |
| `-h, --help` | 显示帮助 |

单图自定义文件名示例：

```bash
pnpm exec generate-tabbar-png House \
  -o ./src/assets/tabbar \
  --output home \
  -c "#999999" \
  -a "#1677ff"
```

## 当前能力

- 以 Taro `Image` 渲染 Lucide 图标，支持 H5 与小程序构建。
- 提供完整 TypeScript 图标类型与常见 Lucide 命名别名。
- 支持单图属性和 `LucideProvider` 全局默认属性。
- 支持通过 CLI 批量生成 TabBar 普通态与选中态 PNG。
- 支持尺寸、颜色、描边宽度和单图输出文件名配置。

## 开发与验证

```bash
pnpm build
pnpm test
pnpm pack:local
```

`dist/` 是该包直接发布的源码产物。修改图标导出或 TabBar 工具后，需要同步验证 `dist/lucide-taro.mjs`、`dist/lucide-taro.d.ts`、`dist/iconNodes.mjs` 与 `dist/generate-tabbar-png.mjs`。
