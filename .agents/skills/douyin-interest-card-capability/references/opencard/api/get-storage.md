# tt.getStorage

获取本地缓存数据。

## 能力信息

- 原生 API：`tt.getStorage`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getStorage`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-get-storage

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getStorage(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `key` | string | 是 | - | 1.0.0 | 键名 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.data` | string \| object \| number \| boolean \| null \| array | 未标注 | - | 1.0.0 | 键名对应的数据，如无数据或数据类型不支持会返回空字符串 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getStorage:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getStorage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 100401 | getStorage:fail data not found | 传入一个没有存储过的 key | - |
| 100499 | key is illegal | key值不合法 | - |
| 100499 | getStorage:fail the length of params.key should be greater than or equal to 1,getStorage:fail params.key should be string | 参数校验未通过 | - |
| 100492 | getStorage:fail native exception java.lang.OutOfMemoryError: Failed to allocate a 24 byte allocation with 2750264 free bytes and 2685KB until OOM | - | - |

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function GetStorageDemo() {
  useCardTaro((taro) => {
    void taro.getStorage({ key: 'interest-card-state' })
      .then((result) => console.log('getStorage success', result.data))
      .catch((error) => console.error('getStorage fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
