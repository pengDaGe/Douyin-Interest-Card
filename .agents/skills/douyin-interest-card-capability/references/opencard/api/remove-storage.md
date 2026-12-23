# tt.removeStorage

从本地缓存数据中删除 key 对应的值。

## 能力信息

- 原生 API：`tt.removeStorage`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.removeStorage`
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-remove-storage

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.removeStorage(...)` 使用当前卡片实例。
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
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "removeStorage:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "removeStorage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 117999 | removeStorage:fail params.key should be string,removeStorage:fail the length of params.key should be greater than or equal to 1 | 参数校验未通过 | - |

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function RemoveStorageDemo() {
  useCardTaro((taro) => {
    void taro.removeStorage({ key: 'interest-card-state' })
      .then((result) => console.log('removeStorage success', result))
      .catch((error) => console.error('removeStorage fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
