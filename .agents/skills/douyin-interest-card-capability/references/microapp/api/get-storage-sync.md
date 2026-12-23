# tt.getStorageSync

获取本地缓存数据。

## 能力信息

- 调用入口：`tt.getStorageSync`
- 调用形式：同步
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-get-storage-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `key` | string | 是 | - | 1.0.0 | 存储 key |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `StorageData` | string \| object \| number \| boolean \| null \| array | 未标注 | - | 1.0.0 | 缓存的数据<br>类型参考： 本地缓存数据类型 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 100599 | data not found, key == %s | 参数校验未通过 | 检查参数 |
| 100599 | getStorageSync:fail inputs[0] should be string,getStorageSync:fail the length of inputs[0] should be greater than or equal to 1,getStorageSync:fail Invalid character: xx | 参数校验未通过 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-get-storage-sync&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getStorageSync: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetStorageSync(...args: unknown[]) {
  const result = taroRuntime.getStorageSync(...args)
  console.log('tt.getStorageSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
