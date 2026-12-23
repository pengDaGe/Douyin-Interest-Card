# tt.setStorageSync

以「键值对」的形式设置本地缓存数据，是 tt.setStorage 的同步版本。

## 能力信息

- 原生 API：`tt.setStorageSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.setStorageSync`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-set-storage-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.setStorageSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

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

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function SetStorageSyncDemo() {
  useCardTaro((taro) => {
    try {
      taro.setStorageSync('interest-card-state', { activeViewId: 'overview' });
      console.log('setStorageSync success');
    } catch (error) {
      console.error('setStorageSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
