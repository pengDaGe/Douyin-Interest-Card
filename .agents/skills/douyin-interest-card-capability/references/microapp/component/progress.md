# progress

进度条。

## 能力信息

- 原生标签：`<progress>`
- 能力分类：`basic-content`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/basic-content/progress

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `percent` | number | 否 | 0 | 1.0.0 | 进度 |
| `stroke-width` | number | 否 | 6 | 1.0.0 | 进度条的垂直宽度 |
| `active-color` | unknown | 否 | #F85959 | 1.0.0 | 进度条颜色 |
| `background-color` | unknown | 否 | #EBEBEB | 1.0.0 | 未达到进度的颜色 |
| `active` | boolean | 否 | false | 1.0.0 | 进度条动画 |
| `active-mode` | string | 否 | backwards | 1.0.0 | backwards：动画从头播<br>forwards：动画从上次结束点接着播 |
| `duration` | number | 否 | 30 | 2.86.0 | 进度增加1%所需毫秒数，仅在active 为 true 时生效 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindactiveend` | function/event | 否 | - | 2.86.0 | 动画完成后执行的事件，仅在active 为 true 时执行 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Progress } from '@tarojs/components'

export default function ProgressDemo() {
  return <Progress percent={60} showInfo />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
