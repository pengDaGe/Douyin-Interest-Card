# tt.getStorageSync

获取本地缓存数据。

## 能力信息

- 原生 API：`tt.getStorageSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getStorageSync`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-get-storage-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getStorageSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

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

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function GetStorageSyncDemo() {
  useCardTaro((taro) => {
    try {
      const state = taro.getStorageSync('interest-card-state');
      console.log('getStorageSync success', state);
    } catch (error) {
      console.error('getStorageSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
