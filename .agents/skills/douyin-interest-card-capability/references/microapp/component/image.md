# image

用于展示 JPG、PNG、WebP、GIF 等图片，WebView 页面还支持 SVG。Lynx 页面用 @open-dy/vibecoding-sdk-taro/components/svg 的 Svg 展示 SVG。

## 能力信息

- 原生标签：`<image>`
- 能力分类：`media-component`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/image

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 否 | 无 | 1.0.0 | 图片资源地址。 |
| `mode` | enum | 否 | scaleToFill | 1.0.0 | 图片剪裁方式，详情见 mode 的合法值 。 |
| `lazy-load` | boolean | 否 | false | 1.0.0 | 图片懒加载，在即将进入一定范围（上下左右三屏）时才开始加载。 |
| `webp` | boolean | 否 | false | 2.90.0 | 只针对 iOS 端；iOS 系统默认不解析 webp 格式，但该属性为 true 时支持正常解析 webp 格式； |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `binderror` | function/event | 否 | 无 | 1.0.0 | 当错误发生时触发。 |
| `bindload` | function/event | 否 | 无 | 1.0.0 | 当图片载入完毕时触发。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 148801 | GET ${src} fail, message: ${msg} | 加载图片资源失败 | - |

## Taro 代码示例

```tsx
import { Image } from '@tarojs/components'

type DemoProps = { src: string }

export default function ImageDemo({ src }: DemoProps) {
  return <Image src={src} mode='widthFix' />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
