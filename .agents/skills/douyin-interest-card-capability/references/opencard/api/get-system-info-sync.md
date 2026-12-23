# tt.getSystemInfoSync

获取系统信息。如果在页面渲染时，需要通过调用 API 获取到的信息来设置节点宽高，建议在 Page.onReady 或者更后的时机调用，调用过早可能出现获取的宽高信息不准确。

## 能力信息

- 原生 API：`tt.getSystemInfoSync`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getSystemInfoSync`
- 能力分类：`device/system-information`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/system-information/tt-get-system-info-sync

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getSystemInfoSync(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `useCache` | boolean | 否 | false | 2.67.0 | 是否使用缓存中的系统信息（默认不使用） |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `SystemInfo` | object | 未标注 | - | 1.0.0 | 无 |
| `SystemInfo.system` | string | 未标注 | - | 1.0.0 | 操作系统版本 |
| `SystemInfo.platform` | string | 未标注 | - | 1.0.0 | 操作系统类型，详情见 操作系统说明 |
| `SystemInfo.brand` | string | 未标注 | - | 1.0.0 | 手机品牌 |
| `SystemInfo.model` | string | 未标注 | - | 1.0.0 | 手机型号 |
| `SystemInfo.version` | string | 未标注 | - | 1.0.0 | 宿主 App 版本号（宿主指今日头条、抖音等） |
| `SystemInfo.appName` | string | 未标注 | - | 1.0.0 | 宿主 APP 名称，详情见 appName 说明 |
| `SystemInfo.SDKVersion` | string | 未标注 | - | 1.0.0 | 客户端基础库版本 |
| `SystemInfo.screenWidth` | number | 未标注 | - | 1.0.0 | 屏幕宽度 |
| `SystemInfo.screenHeight` | number | 未标注 | - | 1.0.0 | 屏幕高度 |
| `SystemInfo.windowWidth` | number | 未标注 | - | 1.0.0 | 可使用窗口宽度 |
| `SystemInfo.windowHeight` | number | 未标注 | - | 1.0.0 | 可使用窗口高度 |
| `SystemInfo.fullScreenWindowHeight` | number | 未标注 | - | 1.0.0 | 无 |
| `SystemInfo.statusBarHeight` | number | 未标注 | - | 1.0.0 | 状态栏的高度，单位 px |
| `SystemInfo.safeArea` | object | 未标注 | - | 1.51.0 | 在竖屏正方向下的安全区域，详情见 SafeArea 类型说明 |
| `SystemInfo.safeArea.left` | number | 未标注 | - | 1.51.0 | 安全区域左上角横坐标 |
| `SystemInfo.safeArea.right` | number | 未标注 | - | 1.51.0 | 安全区域右下角横坐标 |
| `SystemInfo.safeArea.top` | number | 未标注 | - | 1.51.0 | 安全区域左上角纵坐标 |
| `SystemInfo.safeArea.bottom` | number | 未标注 | - | 1.51.0 | 安全区域右下角纵坐标 |
| `SystemInfo.safeArea.width` | number | 未标注 | - | 1.51.0 | 安全区域的宽度，单位逻辑像素 |
| `SystemInfo.safeArea.height` | number | 未标注 | - | 1.51.0 | 安全区域的高度，单位逻辑像素 |
| `SystemInfo.pixelRatio` | number | 未标注 | - | 1.0.0 | 设备像素比 |
| `SystemInfo.fontSizeSetting` | number | 未标注 | - | 2.53.0 | 字体大小 |
| `SystemInfo.battery` | number | 未标注 | - | 2.53.0 | 电池电量 |
| `SystemInfo.language` | string | 未标注 | - | 2.53.0 | 系统语言 |
| `SystemInfo.screenRatio` | number | 未标注 | - | 2.75.0 | 分屏参数，即 X 分屏状态下，分屏占全屏幕的比例 |
| `SystemInfo.orientation` | enum | 未标注 | - | 3.63.0 | 当前设备的屏幕方向 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function SystemInfoSyncDemo() {
  useCardTaro((taro) => {
    try {
      const systemInfo = taro.getSystemInfoSync();
      console.log('getSystemInfoSync success', systemInfo);
    } catch (error) {
      console.error('getSystemInfoSync fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
