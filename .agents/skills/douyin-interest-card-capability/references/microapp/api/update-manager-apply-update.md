# tt.UpdateManager.applyUpdate

当小程序新版本下载完成（即收到 onUpdateReady 回调）时，调用该方法会强制应用新版本并重启。

## 能力信息

- 调用入口：`tt.UpdateManager.applyUpdate`
- 调用形式：异步
- 能力分类：`foundation/update/update-manager`
- 最低基础库：`1.9.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/update/update-manager/update-manager-apply-update

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.9.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.9.0 | "UpdateManager.applyUpdate:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.9.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.9.0 | "UpdateManager.applyUpdate:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119401 | applyUpdate:fail has no update | 当前已经是最新版本，无需更新 | 当前已经是最新版本，无需额外处理 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/update/update-manager/update-manager-apply-update&prevLink=https://developer.open-douyin.com/ide/minicode/FTx7HKC)

先通过 `Taro.getUpdateManager()` 取得 `UpdateManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type UpdateManagerInstance = {
  applyUpdate: (options: CapabilityOptions) => unknown
}

export function callUpdateManagerApplyUpdate(
  instance: UpdateManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.applyUpdate({
    ...options,
    success: (value) => {
      console.log('tt.UpdateManager.applyUpdate success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.UpdateManager.applyUpdate fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.UpdateManager.applyUpdate return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
