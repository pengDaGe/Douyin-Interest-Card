# tt.arrayBufferToBase64

将 arraybuffer 对象转成 base64 字符串。​

## 能力信息

- 原生 API：`tt.arrayBufferToBase64`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.arrayBufferToBase64`
- 能力分类：`foundation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-array-buffer-to-base-64

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.arrayBufferToBase64(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `arraybuffer` | ArrayBuffer | 是 | - | 1.0.0 | 要转化成 base64 字符串的 arraybuffer 对象 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | string | 未标注 | - | 1.0.0 | base64 字符串​ |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

示例字节和输出值均取自官方示例。

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function ArrayBufferToBase64Demo() {
  useCardTaro((taro) => {
    try {
      const bytes = new Uint8Array([98, 121, 116, 101, 100, 97, 110, 99, 101]);
      const base64 = taro.arrayBufferToBase64(bytes);
      console.log('arrayBufferToBase64 result', base64); // Ynl0ZWRhbmNl
    } catch (error) {
      console.error('arrayBufferToBase64 fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
