# tt.getLocation

获取设备当前的地理位置。模糊定位

## 能力信息

- 原生 API：`tt.getLocation`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getLocation`
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-get-location

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getLocation(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | enum | 否 | wgs84 | 1.0.0 | 指定坐标系类型，可以是 wgs84 或 gcj02 |
| `isHighAccuracy` | boolean | 否 | false | 2.26.0 | 开启高精度定位（具体信息见 高精度定位运营规范 ） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110501 | getLocation:fail locate fail, ${reason} | - | - |

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function LocationDemo() {
  useCardTaro((taro) => {
    void taro.getLocation({ type: 'gcj02', isHighAccuracy: true })
      .then((result) => console.log('getLocation success', result))
      .catch((error) => console.error('getLocation fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
