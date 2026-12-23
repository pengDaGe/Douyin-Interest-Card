# form

表单，将组件内的用户输入的 switch 、 input 、 checkbox 、 slider 、 radio 、 picker 、 textarea 提交。

## 能力信息

- Taro 组件：`Form`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/form

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Form`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 表单提交和重置分别通过 `onSubmit`、`onReset` 获取事件结果。
- 表单字段使用常规 `name`、`value` 和输入事件；普通小程序的 `conversionTarget`、`clueComponentId` 不属于当前 OpenCard 表面。

## OpenCard 可用属性

无组件专属项。

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onSubmit` | function/event | 否 | 无 | 1.0.0 | 携带 form 中的数据触发 submit 事件，event.detail = {value : {'name': 'value'} , ...}。 |
| `onReset` | function/event | 否 | 无 | 1.0.0 | 表单重置时会触发 reset 事件。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Button, Form, Input, Label } from '@tarojs/components';

export default function FormDemo() {
  return (
    <Form
      onSubmit={(event) => console.log('form submit', event.detail.value)}
      onReset={(event) => console.log('form reset', event.detail)}
    >
      <Label for='keyword'>关键词</Label>
      <Input id='keyword' name='keyword' placeholder='输入搜索词' />
      <Button formType='submit'>提交</Button>
      <Button formType='reset'>重置</Button>
    </Form>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
