# input

输入框组件，用于键盘交互。

## 能力信息

- Taro 组件：`Input`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/input

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Input`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 输入值通过 `value` 与 `onInput` 形成受控更新，需要提交表单时同时设置 `name` 公共属性。

- OpenCard 的当前属性范围不包含 `placeholderClass`，占位符样式通过 `placeholderStyle` 设置；`type='number'` 不能将输入内容显示为星号。
- OpenCard 用法：当前属性范围不包含 `clueType`。需要展示脱敏内容时，使用单独的 `Text` 展示处理后的结果。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | string | 是 | 无 | 1.0.0 | 输入框的初始值。 |
| `type` | enum | 是 | text | 1.0.0 | input 的类型，详情见 type 的合法值 。 |
| `password` | boolean | 是 | false | 1.0.0 | 是否是密码类型。 |
| `placeholder` | string | 是 | 无 | 1.0.0 | 输入框为空时占位符。 |
| `placeholderStyle` | string | 是 | 无 | 1.0.0 | 指定 placeholder 的样式，只支持 font-size、font-weight、color 三个 CSS 特性。 |
| `disabled` | boolean | 是 | false | 1.0.0 | 是否禁用。 |
| `maxlength` | number | 是 | 140 | 1.0.0 | 最大输入长度。 |
| `cursorSpacing` | number | 是 | 0 | 1.0.0 | 指定软键盘弹出时，与光标的距离是多少，单位是 px。 |
| `focus` | boolean | 是 | false | 1.0.0 | 获取焦点，详情见 Bug & Tip 。 |
| `cursor` | number | 是 | -1 | 1.0.0 | 指定 focus 时的光标位置，详情见 光标位置说明 。 |
| `selectionStart` | number | 是 | -1 | 1.0.0 | 指定 focus 时选中片段的起始位置，详情见 光标位置说明 。 |
| `selectionEnd` | number | 是 | -1 | 1.0.0 | 指定 focus 时选中片段的结束位置，详情见 光标位置说明 。 |
| `adjustPosition` | boolean | 是 | true | 1.0.0 | 键盘弹起时，是否自动上推页面。 |
| `confirmType` | enum | 是 | done | 1.0.0 | 设置键盘右下角按钮的文字，仅在 type='text' 时生效，详情见 confirm-type 的合法值 。 |
| `confirmHold` | boolean | 是 | false | 2.57.0 | 点击键盘右下角按钮时是否保持键盘不收起。 |
| `holdKeyboard` | boolean | 是 | false | 2.57.0 | focus 时，点击页面的时候不收起键盘。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onInput` | function/event | 是 | 无 | 1.0.0 | 键盘输入时触发，处理函数可以直接 return 一个字符串，将替换输入框的内容，详情见 bindinput 说明 。 |
| `onFocus` | function/event | 是 | 无 | 1.0.0 | 输入框聚焦时触发，详情见 bindfocus 说明 。 |
| `onBlur` | function/event | 是 | 无 | 1.0.0 | 输入框失去焦点时触发，详情见 bindblur 说明 。 |
| `onConfirm` | function/event | 是 | 无 | 1.0.0 | 用户点击键盘的完成按钮时触发，详情见 bindconfirm 说明 。 |
| `onKeyboardHeightChange` | function/event | 是 | 无 | 2.87.0 | 键盘高度发生变化的时候触发此事件，详情见 bindkeyboardheightchange 说明 。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Input, Text, View } from '@tarojs/components';
import { useState } from 'react';

export default function InputDemo() {
  const [keyword, setKeyword] = useState('');

  return (
    <View>
      <Input
        value={keyword}
        type='text'
        maxlength={30}
        placeholder='输入搜索词'
        confirmType='search'
        onInput={(event) => {
          setKeyword(event.detail.value);
          console.log('input value', event.detail.value);
        }}
        onConfirm={(event) => console.log('input confirm', event.detail)}
      />
      <Text>{keyword}</Text>
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
