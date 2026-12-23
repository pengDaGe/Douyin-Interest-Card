# progress

进度条。

## 能力信息

- Taro 组件：`Progress`
- 能力分类：`basic-content`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/basic-content/progress

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Progress`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `percent` | number | 否 | 0 | 1.0.0 | 进度 |
| `strokeWidth` | number | 否 | 6 | 1.0.0 | 进度条的垂直宽度 |
| `activeColor` | unknown | 否 | #F85959 | 1.0.0 | 进度条颜色 |
| `backgroundColor` | unknown | 否 | #EBEBEB | 1.0.0 | 未达到进度的颜色 |
| `active` | boolean | 否 | false | 1.0.0 | 进度条动画 |
| `activeMode` | string | 否 | backwards | 1.0.0 | backwards：动画从头播<br>forwards：动画从上次结束点接着播 |
| `duration` | number | 否 | 30 | 2.86.0 | 进度增加1%所需毫秒数，仅在active 为 true 时生效 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onActiveEnd` | function/event | 否 | - | 2.86.0 | 动画完成后执行的事件，仅在active 为 true 时执行 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Progress, View } from '@tarojs/components';

export default function ProgressDemo() {
  return (
    <View>
      <Progress
        percent={60}
        strokeWidth={6}
        active
        activeColor='#FE2C55'
        backgroundColor='#E5E5E5'
        onActiveEnd={(event) => console.log('progress active end', event.detail)}
      />
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
