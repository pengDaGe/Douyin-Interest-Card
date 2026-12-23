# image

用于展示图片资源。兴趣卡支持 JPG、PNG、WebP 等位图资源，不支持 SVG 资源。

## 能力信息

- Taro 组件：`Image`
- 能力分类：`media-component`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/image

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Image`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- `mode` 使用 `scaleToFill`、`aspectFit`、`aspectFill` 或 `center`。
- 图片设置明确尺寸、比例或父级尺寸链路；WebP 由运行时直接解析，无需设置 `webp` 开关。
- 图标或插图为 SVG 时，先转换为 PNG、JPG 或 WebP，再通过 `Image` 使用。
- 普通小程序的 `lazyLoad` 以及 `widthFix`、`heightFix`、方向裁剪等 `mode` 不属于当前 OpenCard 表面。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 否 | 无 | 1.0.0 | 图片资源地址。 |
| `mode` | enum | 否 | scaleToFill | 1.0.0 | 图片裁剪方式，可用值为 `scaleToFill`、`aspectFit`、`aspectFill`、`center`。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onError` | function/event | 否 | 无 | 1.0.0 | 当错误发生时触发。 |
| `onLoad` | function/event | 否 | 无 | 1.0.0 | 当图片载入完毕时触发。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 148801 | GET ${src} fail, message: ${msg} | 加载图片资源失败 | - |

## Taro 代码示例

`imageUrl` 使用业务数据中的稳定图片地址。

```tsx
import { Image } from '@tarojs/components';

export default function ImageDemo({ imageUrl }: { imageUrl: string }) {
  return (
    <Image
      className='card-cover'
      src={imageUrl}
      mode='aspectFill'
      onLoad={(event) => console.log('image load', event.detail)}
      onError={(event) => console.error('image error', event.detail)}
    />
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
