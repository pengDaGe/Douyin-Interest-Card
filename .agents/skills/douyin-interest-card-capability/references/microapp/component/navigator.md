# navigator

页面链接，控制小程序的跳转。navigator子节点的背景色应为透明色。

## 能力信息

- 原生标签：`<navigator>`
- 能力分类：`navigation`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/navigation/navigator

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `url` | string | 是 | 无 | 1.0.0 | 跳转地址。 |
| `delta` | number | 否 | 1 | 1.0.0 | 当 open-type 为 'navigateBack' 时有效，表示回退的层数。 |
| `open-type` | enum | 否 | navigate | 1.0.0 | 跳转方式，详情见 open-type 的合法值 。 |
| `hover-class` | string | 否 | navigator-hover | 1.0.0 | 指定点击时的样式类，当 hover-class=none 时，没有点击态效果类。 |
| `hover-start-time` | number | 否 | 50 | 1.0.0 | 按住后多久出现点击态，单位毫秒。 |
| `hover-stay-time` | number | 否 | 400 | 1.0.0 | 手指松开后点击态保留时间，单位毫秒。 |
| `hover-stop-propagation` | boolean | 否 | false | 1.0.0 | 指定是否阻止本节点的祖先节点出现点击态。 |

## 事件

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 149501 | The url attribute should be string when using navigateTo, redirectTo or switchTab | url 属性的类型必须为string类型 | 开发者自查url属性类型 |

## Taro 代码示例

```tsx
import { Navigator } from '@tarojs/components'

type DemoProps = { url: string }

export default function NavigatorDemo({ url }: DemoProps) {
  return <Navigator url={url} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
