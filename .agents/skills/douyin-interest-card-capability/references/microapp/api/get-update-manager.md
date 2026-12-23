# tt.getUpdateManager

获取全局唯一的版本更新管理器 updateManager 实例，用于管理小程序更新。关于小程序更新的原理，可以查看 小程序运行机制 。

## 能力信息

- 调用入口：`tt.getUpdateManager`
- 调用形式：同步
- 能力分类：`foundation/update`
- 最低基础库：`1.9.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/update/tt-get-update-manager

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `UpdateManager` | object | 未标注 | - | 1.9.0 | 返回为全局唯一的 UpdateManager 对象。 |

## 返回实例：`UpdateManager`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `applyUpdate` | 应用新版本 | 1.0.0 | [原子能力说明](update-manager-apply-update.md) |
| `onCheckForUpdate` | 版本信息请求完成的回调 | 1.0.0 | [原子能力说明](update-manager-on-check-for-update.md) |
| `onUpdateFailed` | 新版本下载失败的回调 | 1.0.0 | [原子能力说明](update-manager-on-update-failed.md) |
| `onUpdateReady` | 新版本下载成功的回调 | 1.0.0 | [原子能力说明](update-manager-on-update-ready.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.86&entry=pages/API/tt-get-update-manager&codes_select=ttml,ttss,js&sdk_version=1.0.0.54)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getUpdateManager: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetUpdateManager(...args: unknown[]) {
  const result = taroRuntime.getUpdateManager(...args)
  console.log('tt.getUpdateManager result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
