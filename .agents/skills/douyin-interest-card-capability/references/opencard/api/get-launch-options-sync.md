# tt.getLaunchOptionsSync

获取小程序冷启动时的参数，其值与 App.onLaunch 方法传入的参数一致，并且不会随着小程序使用而发生变化。

## 能力信息

- 原生 API：`tt.getLaunchOptionsSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getLaunchOptionsSync`
- 能力分类：`foundation/lifecycle`
- 最低基础库：`1.12.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/lifecycle/tt-get-launch-options-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getLaunchOptionsSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `LaunchOptions` | object | 未标注 | - | 1.12.0 | 无 |
| `LaunchOptions.query` | object | 未标注 | - | 1.12.0 | 小程序启动参数 |
| `LaunchOptions.path` | string | 未标注 | - | 1.12.0 | 小程序启动页面路径 |
| `LaunchOptions.scene` | string | 未标注 | - | 1.12.0 | 小程序启动 场景值 |
| `LaunchOptions.refererInfo` | object | 未标注 | - | 1.12.0 | 来源信息，从另一个小程序进入小程序时会有具体信息，否则返回 {} |
| `LaunchOptions.refererInfo.appId` | string | 未标注 | - | 1.15.0 | 来源小程序的 appId |
| `LaunchOptions.refererInfo.extraData` | object | 未标注 | - | 1.15.0 | 来源小程序传过来的数据，场景值为 "011009" 或 "011010" 时支持 |
| `LaunchOptions.showFrom` | enum | 未标注 | - | 1.90.0 | 唤起小程序的方式，目前取值固定为 10，表示通过 schema 唤起 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function LaunchOptionsDemo() {
  useCardTaro((taro) => {
    try {
      const options = taro.getLaunchOptionsSync();
      console.log('getLaunchOptionsSync success', options);
    } catch (error) {
      console.error('getLaunchOptionsSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
