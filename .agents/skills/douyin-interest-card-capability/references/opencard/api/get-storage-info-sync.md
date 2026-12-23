# tt.getStorageInfoSync

同步获取当前本地缓存数据的相关信息。

## 能力信息

- 原生 API：`tt.getStorageInfoSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getStorageInfoSync`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-get-storage-info-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getStorageInfoSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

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

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function GetStorageInfoSyncDemo() {
  useCardTaro((taro) => {
    try {
      const info = taro.getStorageInfoSync();
      console.log('getStorageInfoSync success', info);
    } catch (error) {
      console.error('getStorageInfoSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
