# tt.clearStorageSync

清理本地数据缓存的同步接口。

## 能力信息

- 原生 API：`tt.clearStorageSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.clearStorageSync`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-clear-storage-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.clearStorageSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 118201 | clearStorageSync:fail clear storage fail | - | - |

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function ClearStorageSyncDemo() {
  useCardTaro((taro) => {
    try {
      taro.clearStorageSync();
      console.log('clearStorageSync success');
    } catch (error) {
      console.error('clearStorageSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
