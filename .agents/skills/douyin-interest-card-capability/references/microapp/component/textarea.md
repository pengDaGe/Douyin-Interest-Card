# textarea

多行文本输入框。该组件是 原生组件 ，支持同层渲染。

## 能力信息

- 原生标签：`<textarea>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/textarea

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | string | 否 | 无 | 1.0.0 | 输入框的内容 |
| `placeholder` | string | 否 | 无 | 1.0.0 | 输入框为空时占位符 |
| `placeholder-style` | string | 否 | 无 | 1.0.0 | 指定 placeholder 的样式，只支持 font-size、font-weight、color 三个 CSS 特性。 |
| `placeholder-class` | string | 否 | 无 | 2.43.0 | 指定 placeholder 的样式类 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用 |
| `maxlength` | number | 否 | 140 | 1.0.0 | 最大输入长度，设置为 -1 的时候不限制最大长度。 |
| `focus` | boolean | 否 | false | 1.0.0 | 是否获得焦点，详情见 Bug & Tip 。 |
| `auto-height` | boolean | 否 | false | 1.0.0 | 是否自动增高，设置 auto-height 时，设置 height 样式不生效。 |
| `cursor-spacing` | number | 否 | 0 | 1.0.0 | 指定软键盘弹出时，与光标的距离是多少，单位是 px。 |
| `cursor` | number | 否 | -1 | 1.0.0 | 指定 focus 时的光标位置，详情见 光标位置说明 。 |
| `selection-start` | number | 否 | -1 | 1.0.0 | 指定 focus 时选中片段的起始位置，详情见 光标位置说明 。 |
| `selection-end` | number | 否 | -1 | 1.0.0 | 指定 focus 时选中片段的结束位置，详情见 光标位置说明 ， |
| `adjust-position` | boolean | 否 | true | 2.43.0 | 键盘弹起时，是否自动上推页面。 |
| `hold-keyboard` | boolean | 否 | false | 2.43.0 | focus 时，点击页面的时候不收起键盘。 |
| `disable-default-padding` | boolean | 否 | true | 2.24.0 | 是否去掉 iOS 下的默认内边距。 |
| `confirm-type` | enum | 否 | return | 2.43.0 | 设置键盘右下角按钮的文字，详情见 confirm-type 的合法值 。 |
| `confirm-hold` | boolean | 否 | false | 2.43.0 | 点击键盘右下角按钮时是否保持键盘不收起。 |
| `show-confirm-bar` | boolean | 否 | true | 2.43.0 | 是否显示键盘上方带有”完成“按钮那一栏。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindinput` | function/event | 否 | 无 | 1.0.0 | 键盘输入时触发，详情见 bindinput 说明 。 |
| `bindfocus` | function/event | 否 | 无 | 1.0.0 | 输入框聚焦时触发，详情见 bindfocus 说明 。 |
| `bindblur` | function/event | 否 | 无 | 1.0.0 | 输入框失去焦点时触发，详情见 bindblur 说明 。 |
| `bindconfirm` | function/event | 否 | 无 | 1.0.0 | 用户点击键盘的完成按钮时触发，详情见 bindconfirm 说明 。 |
| `bindlinechange` | function/event | 否 | 无 | 2.43.0 | 输入框行数变化时触发，详情见 bindlinechange 说明 。 |
| `bindkeyboardheightchange` | function/event | 否 | 无 | 2.87.0 | 键盘高度发生变化的时候触发此事件，详情见 bindkeyboardheightchange 说明 。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 151392 | Please execute in H5 / Native-App runtime environment. | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 151391 | Internal error: %s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 151387 | fail feature is not supported in app | 宿主不支持 | - |
| 151391 | Internal error: context has been destroyed | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 151391 | Internal error: invalid id %s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 151391 | component render error | 小程序框架内部错误，有需要请拉客服咨询 | - |

## Taro 代码示例

```tsx
import { Textarea } from '@tarojs/components'

const handleEvent = (event: { detail?: unknown }) => {
  console.log('textarea event', event.detail)
}

export default function TextareaDemo() {
  return <Textarea placeholder='请输入多行内容' onInput={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
