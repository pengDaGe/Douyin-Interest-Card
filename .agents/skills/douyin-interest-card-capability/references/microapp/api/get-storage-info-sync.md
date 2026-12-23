# tt.getStorageInfoSync

同步获取当前本地缓存数据的相关信息。

## 能力信息

- 调用入口：`tt.getStorageInfoSync`
- 调用形式：同步
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-get-storage-info-sync

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `currentSize` | number | 未标注 | - | 1.0.0 | 占用空间大小，以 KB 为单位 |
| `limitSize` | number | 未标注 | - | 1.0.0 | 存储空间上限，以 KB 为单位，一般来说会返回 10240 |
| `keys` | array | 未标注 | - | 1.0.0 | 本地数据缓存中的所有键名列表，如本地数据则返回空数组 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-get-storage-info-sync&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getStorageInfoSync: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetStorageInfoSync(...args: unknown[]) {
  const result = taroRuntime.getStorageInfoSync(...args)
  console.log('tt.getStorageInfoSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
