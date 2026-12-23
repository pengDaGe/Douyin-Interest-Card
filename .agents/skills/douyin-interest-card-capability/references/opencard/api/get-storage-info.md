# tt.getStorageInfo

获取本地缓存数据的相关信息。

## 能力信息

- 原生 API：`tt.getStorageInfo`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getStorageInfo`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-get-storage-info

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getStorageInfo(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.keys` | array | 未标注 | - | 1.0.0 | 本地数据缓存中的所有键名列表，如无本地数据则返回空数组 |
| `res.currentSize` | number | 未标注 | - | 1.0.0 | 当前占用的空间大小，以 KB 为单位 |
| `res.limitSize` | number | 未标注 | - | 1.0.0 | 存储空间上限，以 KB 为单位，一般来说会返回 10240 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getStorageInfo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.28.0 | "getStorageInfo:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function GetStorageInfoDemo() {
  useCardTaro((taro) => {
    void taro.getStorageInfo()
      .then((result) => console.log('getStorageInfo success', result))
      .catch((error) => console.error('getStorageInfo fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
