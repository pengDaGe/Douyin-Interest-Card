# tt.SelectorQuery.exec

执行所有的查询。查询结果按次序构成数组，在 callback 的第一个参数中返回。

## 能力信息

- 调用入口：`tt.SelectorQuery.exec`
- 调用形式：同步
- 能力分类：`ttml/selector-query`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/selector-query/selector-query-exec

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.7.0 | 小程序切前台事件的回调函数。 |
| `callback.params` | array | 是 | - | 1.7.0 | 接受的参数为数组类型，数组每一项按依次对应执行 exec 方法前的查询语句的结果。<br>具体字段参见 NodesRef.boundingClientRect 、 NodesRef.scrollOffset 、 NodesRef.fields 等方法中的参数说明部分。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/selector-query-exec)

先通过 `Taro.createSelectorQuery()` 取得 `SelectorQuery` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  [key: string]: unknown
}

type SelectorQueryInstance = {
  exec: (options: CapabilityOptions) => unknown
}

export function callSelectorQueryExec(
  instance: SelectorQueryInstance,
  options: CapabilityOptions,
) {
  const result = instance.exec({
    ...options,
  })
  console.log('tt.SelectorQuery.exec return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
