# tt.UpdateManager.onUpdateReady

当新版本下载完成，会进行回调。

## 能力信息

- 调用入口：`tt.UpdateManager.onUpdateReady`
- 调用形式：同步
- 能力分类：`foundation/update/update-manager`
- 最低基础库：`1.9.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/update/update-manager/update-manager-on-update-ready

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.9.0 | 当新版本下载完成后进行回调的函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/iruWwops)

先通过 `Taro.getUpdateManager()` 取得 `UpdateManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type UpdateManagerInstance = { onUpdateReady: (listener: CapabilityListener) => unknown }

export function callUpdateManagerOnUpdateReady(
  instance: UpdateManagerInstance,
  listener: CapabilityListener,
) {
  const result = instance.onUpdateReady(listener)
  console.log('tt.UpdateManager.onUpdateReady called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
