# tt.IntersectionObserver.relativeToViewport

指定页面显示区域作为参照区域之一。

## 能力信息

- 调用入口：`tt.IntersectionObserver.relativeToViewport`
- 调用形式：同步
- 能力分类：`ttml/intersection-observer`
- 最低基础库：`1.10.4`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/intersection-observer/intersection-observer-relative-to-viewport

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `left` | number | 否 | 0 | 1.10.4 | 节点布局区域的左边界 |
| `right` | number | 否 | 0 | 1.10.4 | 节点布局区域的右边界 |
| `top` | number | 否 | 0 | 1.10.4 | 节点布局区域的上边界 |
| `bottom` | number | 否 | 0 | 1.10.4 | 节点布局区域的下边界 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createIntersectionObserver(...) 返回的实例` 取得 `IntersectionObserver` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  left?: number
  right?: number
  top?: number
  bottom?: number
  [key: string]: unknown
}

type IntersectionObserverInstance = {
  relativeToViewport: (options: CapabilityOptions) => unknown
}

export function callIntersectionObserverRelativeToViewport(
  instance: IntersectionObserverInstance,
  options: CapabilityOptions,
) {
  const result = instance.relativeToViewport({
    ...options,
  })
  console.log('tt.IntersectionObserver.relativeToViewport return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
