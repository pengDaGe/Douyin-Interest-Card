# input

输入框组件，用于键盘交互。

## 能力信息

- 原生标签：`<input>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/input

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | string | 是 | 无 | 1.0.0 | 输入框的初始值。 |
| `type` | enum | 是 | text | 1.0.0 | input 的类型，详情见 type 的合法值 。 |
| `password` | boolean | 是 | false | 1.0.0 | 是否是密码类型。 |
| `placeholder` | string | 是 | 无 | 1.0.0 | 输入框为空时占位符。 |
| `placeholder-style` | string | 是 | 无 | 1.0.0 | 指定 placeholder 的样式，只支持 font-size、font-weight、color 三个 CSS 特性。 |
| `placeholder-class` | string | 是 | 无 | 2.57.0 | 指定 placeholder 的样式类。 |
| `disabled` | boolean | 是 | false | 1.0.0 | 是否禁用。 |
| `maxlength` | number | 是 | 140 | 1.0.0 | 最大输入长度。 |
| `cursor-spacing` | number | 是 | 0 | 1.0.0 | 指定软键盘弹出时，与光标的距离是多少，单位是 px。 |
| `focus` | boolean | 是 | false | 1.0.0 | 获取焦点，详情见 Bug & Tip 。 |
| `cursor` | number | 是 | -1 | 1.0.0 | 指定 focus 时的光标位置，详情见 光标位置说明 。 |
| `selection-start` | number | 是 | -1 | 1.0.0 | 指定 focus 时选中片段的起始位置，详情见 光标位置说明 。 |
| `selection-end` | number | 是 | -1 | 1.0.0 | 指定 focus 时选中片段的结束位置，详情见 光标位置说明 。 |
| `adjust-position` | boolean | 是 | true | 1.0.0 | 键盘弹起时，是否自动上推页面。 |
| `confirm-type` | enum | 是 | done | 1.0.0 | 设置键盘右下角按钮的文字，仅在 type='text' 时生效，详情见 confirm-type 的合法值 。 |
| `confirm-hold` | boolean | 是 | false | 2.57.0 | 点击键盘右下角按钮时是否保持键盘不收起。 |
| `hold-keyboard` | boolean | 是 | false | 2.57.0 | focus 时，点击页面的时候不收起键盘。 |
| `clue-type` | number | 是 | 0 | 2.88.0 | 用于分发目的。取值：0 和 1，其中 0 表示默认，1 表示手机号，需要和留资分发配置一起使用，详情见 留资分发配置 。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindinput` | function/event | 是 | 无 | 1.0.0 | 键盘输入时触发，处理函数可以直接 return 一个字符串，将替换输入框的内容，详情见 bindinput 说明 。 |
| `bindfocus` | function/event | 是 | 无 | 1.0.0 | 输入框聚焦时触发，详情见 bindfocus 说明 。 |
| `bindblur` | function/event | 是 | 无 | 1.0.0 | 输入框失去焦点时触发，详情见 bindblur 说明 。 |
| `bindconfirm` | function/event | 是 | 无 | 1.0.0 | 用户点击键盘的完成按钮时触发，详情见 bindconfirm 说明 。 |
| `bindkeyboardheightchange` | function/event | 是 | 无 | 2.87.0 | 键盘高度发生变化的时候触发此事件，详情见 bindkeyboardheightchange 说明 。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Input } from '@tarojs/components'

const handleEvent = (event: { detail?: unknown }) => {
  console.log('input event', event.detail)
}

export default function InputDemo() {
  return <Input placeholder='请输入内容' onInput={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
