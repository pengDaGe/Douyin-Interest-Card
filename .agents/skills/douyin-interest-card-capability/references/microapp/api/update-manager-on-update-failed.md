# tt.UpdateManager.onUpdateFailed

小程序冷启动后，如果有更新版本，客户端会触发新版本下载，当新版本下载失败（比如网络错误），会进行回调。

## 能力信息

- 调用入口：`tt.UpdateManager.onUpdateFailed`
- 调用形式：同步
- 能力分类：`foundation/update/update-manager`
- 最低基础库：`1.9.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/update/update-manager/update-manager-on-update-failed

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.9.0 | 当新版本下载失败时回调的函数 |
| `callback.err` | string | 是 | - | 1.9.0 | 回调参数类型是 string，表示版本更新失败原因。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/iru78K3H)

先通过 `Taro.getUpdateManager()` 取得 `UpdateManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type UpdateManagerInstance = { onUpdateFailed: (listener: CapabilityListener) => unknown }

export function callUpdateManagerOnUpdateFailed(
  instance: UpdateManagerInstance,
  listener: CapabilityListener,
) {
  const result = instance.onUpdateFailed(listener)
  console.log('tt.UpdateManager.onUpdateFailed called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
