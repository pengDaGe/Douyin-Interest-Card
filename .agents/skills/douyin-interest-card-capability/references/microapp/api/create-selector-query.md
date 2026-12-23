# tt.createSelectorQuery

返回一个 SelectorQuery 的实例,该实例上有 select、 selectViewport 等方法用于选择页面节点或显示区域。

## 能力信息

- 调用入口：`tt.createSelectorQuery`
- 调用形式：同步
- 能力分类：`ttml`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/tt-create-selector-query

## 参数

无。

## 返回值

返回 `SelectorQuery` 实例。实例属性和方法见下方说明。

## 返回实例：`SelectorQuery`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `exec` | 执行所有的查询。查询结果按查询次序构成数组，在 callback 的第一个参数中返回 | 1.7.0 | [原子能力说明](selector-query-exec.md) |
| `in` | 将选择器的选取范围更改为自定义组件 | 1.7.0 | [原子能力说明](selector-query-in.md) |
| `select` | 在当前页面下选择第一个匹配选择器 selector 的节点 | 1.7.0 | [原子能力说明](selector-query-select.md) |
| `selectAll` | 在当前页面下选择匹配选择器 selector 的所有节点 | 1.7.0 | [原子能力说明](selector-query-select-all.md) |
| `selectViewport` | 选择显示区域 | 1.7.0 | [原子能力说明](selector-query-select-viewport.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createSelectorQuery: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateSelectorQuery(...args: unknown[]) {
  const result = taroRuntime.createSelectorQuery(...args)
  console.log('tt.createSelectorQuery result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
