# tt.setStorageSync

以「键值对」的形式设置本地缓存数据，是 tt.setStorage 的同步版本。

## 能力信息

- 调用入口：`tt.setStorageSync`
- 调用形式：同步
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-set-storage-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `key` | string | 是 | - | 1.0.0 | 键名 |
| `data` | string \| object \| number \| boolean \| null \| array | 是 | - | 1.0.0 | 键值 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 117899 | setStorageSync:fail the length of inputs should be greater than or equal to 2,setStorageSync:fail inputs[0] should be string | 参数校验未通过 | - |
| 117801 | setStorageSync:fail exceed storage item max length | 存储大小超出单次限制 | 请调整单次存储大小 |
| 117803 | setStorageSync:fail set storage fail | - | - |
| 117892 | setStorageSync:fail native exception java.lang.NullPointerException stack:com.bytedance.bdp.appbase.base.launchcache.meta.MetaInfo.ttBlackCode(SourceFile:262194),setStorageSync:fail native exception java.lang.OutOfMemoryError: Failed to allocate a 16 byte allocation with 1507856 free bytes and 1472KB until OOM | - | - |
| 117802 | setStorageSync:fail exceed storage max size 10Mb | 存储大小超出整体限制 | 请调整整体的存储大小。适时清理存储 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-set-storage-sync&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { setStorageSync: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetStorageSync(...args: unknown[]) {
  const result = taroRuntime.setStorageSync(...args)
  console.log('tt.setStorageSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
