# tt.getDeviceInfoSync

用于获取当前设备的信息。

## 能力信息

- 调用入口：`tt.getDeviceInfoSync`
- 调用形式：同步
- 能力分类：`device/system-information`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/system-information/tt-get-device-info-sync

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `abi` | string | 未标注 | - | 2.87.0 | 应用二进制接口类型（仅 Android 支持） |
| `deviceAbi` | string | 未标注 | - | 2.87.0 | 设备二进制接口类型（仅 Android 支持） |
| `benchmarkLevel` | number | 未标注 | - | 2.87.0 | 设备性能等级（仅 Android 支持）。取值为：-1（性能未知），>=0（设备性能值，该值越高，设备性能越好，目前最高不到50） |
| `brand` | string | 未标注 | - | 2.87.0 | 设备品牌 |
| `model` | string | 未标注 | - | 2.87.0 | 设备型号 |
| `system` | string | 未标注 | - | 2.87.0 | 操作系统及版本 |
| `platform` | string | 未标注 | - | 2.87.0 | 客户端平台 |
| `CPUType` | string | 未标注 | - | 2.87.0 | 设备 CPU 型号（仅 Android 支持） |
| `memorySize` | string | 未标注 | - | 2.87.0 | 设备内存大小，单位为 MB |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&&entry=pages/API/tt-get-device-info-sync)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getDeviceInfoSync: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetDeviceInfoSync(...args: unknown[]) {
  const result = taroRuntime.getDeviceInfoSync(...args)
  console.log('tt.getDeviceInfoSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
