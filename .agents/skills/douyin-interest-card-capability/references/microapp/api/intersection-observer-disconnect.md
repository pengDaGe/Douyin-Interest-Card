# tt.IntersectionObserver.disconnect

停止监听，通过 IntersectionObserver.observe 方法注册的回调函数将不再触发。

## 能力信息

- 调用入口：`tt.IntersectionObserver.disconnect`
- 调用形式：同步
- 能力分类：`ttml/intersection-observer`
- 最低基础库：`1.10.4`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/intersection-observer/intersection-observer-disconnect

## 参数

无。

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

type IntersectionObserverInstance = { disconnect: (...args: unknown[]) => unknown }

export function callIntersectionObserverDisconnect(
  instance: IntersectionObserverInstance,
  ...args: unknown[]
) {
  const result = instance.disconnect(...args)
  console.log('tt.IntersectionObserver.disconnect result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
