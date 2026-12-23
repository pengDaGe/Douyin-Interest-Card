# tt.base64ToArrayBuffer

将 base64 字符串转成 arraybuffer 对象。

## 能力信息

- 原生 API：`tt.base64ToArrayBuffer`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.base64ToArrayBuffer`
- 能力分类：`foundation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-base-64-to-array-buffer

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.base64ToArrayBuffer(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `str` | string | 是 | - | 1.0.0 | 要转化成 arraybuffer 对象的 base64 字符串 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | ArrayBuffer | 未标注 | - | 1.0.0 | arraybuffer |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

`Ynl0ZWRhbmNl` 是官方示例中 `bytedance` 的 Base64 编码。

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function Base64ToArrayBufferDemo() {
  useCardTaro((taro) => {
    try {
      const buffer = taro.base64ToArrayBuffer('Ynl0ZWRhbmNl');
      console.log('base64ToArrayBuffer result', new Uint8Array(buffer));
    } catch (error) {
      console.error('base64ToArrayBuffer fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
