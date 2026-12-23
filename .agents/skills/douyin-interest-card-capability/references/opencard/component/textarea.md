# textarea

多行文本输入框。该组件是 原生组件 ，支持同层渲染。

## 能力信息

- Taro 组件：`Textarea`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/textarea

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Textarea`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

- OpenCard 的当前属性范围不包含 `autoHeight`、`placeholderClass`、`disableDefaultPadding`、`showConfirmBar`；点击页面可以收起键盘，滑动页面不会收起键盘。
- OpenCard 用法：使用固定高度或父容器约束，通过 `placeholderStyle` 设置占位符样式；当前属性范围不包含 `clueType`。需要主动收起键盘时，将受控 `focus` 设为 `false`。
- 键盘高度变化事件不返回 `duration`；当前 OpenCard 的事件范围不包含 `onKeyboardHeightChange`，键盘状态通过 `onFocus`、`onBlur` 和受控 `focus` 处理。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | string | 否 | 无 | 1.0.0 | 输入框的内容 |
| `placeholder` | string | 否 | 无 | 1.0.0 | 输入框为空时占位符 |
| `placeholderStyle` | string | 否 | 无 | 1.0.0 | 指定 placeholder 的样式，只支持 font-size、font-weight、color 三个 CSS 特性。 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用 |
| `maxlength` | number | 否 | 140 | 1.0.0 | 最大输入长度，设置为 -1 的时候不限制最大长度。 |
| `focus` | boolean | 否 | false | 1.0.0 | 是否获得焦点，详情见 Bug & Tip 。 |
| `cursorSpacing` | number | 否 | 0 | 1.0.0 | 指定软键盘弹出时，与光标的距离是多少，单位是 px。 |
| `cursor` | number | 否 | -1 | 1.0.0 | 指定 focus 时的光标位置，详情见 光标位置说明 。 |
| `selectionStart` | number | 否 | -1 | 1.0.0 | 指定 focus 时选中片段的起始位置，详情见 光标位置说明 。 |
| `selectionEnd` | number | 否 | -1 | 1.0.0 | 指定 focus 时选中片段的结束位置，详情见 光标位置说明 ， |
| `adjustPosition` | boolean | 否 | true | 2.43.0 | 键盘弹起时，是否自动上推页面。 |
| `holdKeyboard` | boolean | 否 | false | 2.43.0 | focus 时，点击页面的时候不收起键盘。 |
| `confirmType` | enum | 否 | return | 2.43.0 | 设置键盘右下角按钮的文字，详情见 confirm-type 的合法值 。 |
| `confirmHold` | boolean | 否 | false | 2.43.0 | 点击键盘右下角按钮时是否保持键盘不收起。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onInput` | function/event | 否 | 无 | 1.0.0 | 键盘输入时触发，详情见 bindinput 说明 。 |
| `onFocus` | function/event | 否 | 无 | 1.0.0 | 输入框聚焦时触发，详情见 bindfocus 说明 。 |
| `onBlur` | function/event | 否 | 无 | 1.0.0 | 输入框失去焦点时触发，详情见 bindblur 说明 。 |
| `onConfirm` | function/event | 否 | 无 | 1.0.0 | 用户点击键盘的完成按钮时触发，详情见 bindconfirm 说明 。 |
| `onLineChange` | function/event | 否 | 无 | 2.43.0 | 输入框行数变化时触发；`event.detail` 不包含 `height`。 |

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
import { Text, Textarea, View } from '@tarojs/components';
import { useState } from 'react';

export default function TextareaDemo() {
  const [description, setDescription] = useState('');

  return (
    <View>
      <Textarea
        className='description-input'
        value={description}
        maxlength={200}
        placeholder='补充说明'
        onInput={(event) => {
          setDescription(event.detail.value);
          console.log('textarea input', event.detail.value);
        }}
        onConfirm={(event) => console.log('textarea confirm', event.detail)}
      />
      <Text>{description.length}/200</Text>
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
