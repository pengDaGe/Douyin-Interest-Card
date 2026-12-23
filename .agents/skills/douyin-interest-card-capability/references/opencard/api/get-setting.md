# tt.getSetting

获取用户已经授权过的配置。

## 能力信息

- 原生 API：`tt.getSetting`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getSetting`
- 能力分类：`open-interface/set`
- 最低基础库：`1.3.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/set/tt-get-setting

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getSetting(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `withSubscriptions` | boolean | 否 | false | 2.69.0 | 是否同时获取用户订阅消息的订阅状态，默认不获取。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function SettingDemo() {
  useCardTaro((taro) => {
    void taro.getSetting({ withSubscriptions: true })
      .then((result) => console.log('getSetting success', result))
      .catch((error) => console.error('getSetting fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
