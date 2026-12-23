# tt.getDeviceInfoSync

用于获取当前设备的信息。

## 能力信息

- 原生 API：`tt.getDeviceInfoSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getDeviceInfoSync`
- 能力分类：`device/system-information`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/system-information/tt-get-device-info-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getDeviceInfoSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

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

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function DeviceInfoDemo() {
  useCardTaro((taro) => {
    try {
      const deviceInfo = taro.getDeviceInfoSync();
      console.log('getDeviceInfoSync success', deviceInfo);
    } catch (error) {
      console.error('getDeviceInfoSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
