# tt.createIntersectionObserver

本方法创建并返回一个 IntersectionObserver 对象实例,使用方法类似于浏览器中的 Intersection Observer API。

## 能力信息

- 调用入口：`tt.createIntersectionObserver`
- 调用形式：同步
- 能力分类：`ttml`
- 最低基础库：`1.10.4`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/tt-create-intersection-observer

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `instance` | unknown | 是 | - | - | 页面实例或自定义组件实例 |
| `options` | unknown | 否 | - | - | 配置项 |

## 返回值

返回 `IntersectionObserver` 实例。实例属性和方法见下方说明。

## 返回实例：`IntersectionObserver`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `disconnect` | 停止监听，回调函数将不再触发 | 1.10.4 | [原子能力说明](intersection-observer-disconnect.md) |
| `observe` | 指定目标节点并开始监听相交状态变化情况 | 1.10.4 | [原子能力说明](intersection-observer-observe.md) |
| `relativeTo` | 使用选择器指定一个节点，作为参照区域之一 | 1.10.4 | [原子能力说明](intersection-observer-relative-to.md) |
| `relativeToViewport` | 指定页面显示区域作为参照区域之一 | 1.10.4 | [原子能力说明](intersection-observer-relative-to-viewport.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  instance: unknown
  options?: unknown
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  createIntersectionObserver: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateIntersectionObserver(options: CapabilityOptions) {
  const result = taroRuntime.createIntersectionObserver({
    ...options,
  })
  console.log('tt.createIntersectionObserver return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
