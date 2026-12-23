# tt.createMapContext

创建 组件上下文 MapContext 对象。

## 能力信息

- 原生 API：`tt.createMapContext`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.createMapContext`
- 能力分类：`map`
- 最低基础库：`1.63.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/map/tt-create-map-context

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.createMapContext(...)` 使用当前卡片实例。
- 调用语义：返回当前卡片实例对应的上下文对象；后续能力通过该对象的方法调用。
- 将返回的上下文对象保存在 `useRef` 或当前组件作用域中，再由用户事件调用对象方法。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `id` | string | 是 | - | 1.63.0 | Map 组件 的 id |
| `component` | object | 否 | - | 1.63.0 | 在自定义组件下，当前组件实例的 this ，以操作组件内的  Map 组件 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `MapContext` | object | 未标注 | - | 1.63.0 | MapContext |

## 返回实例：`MapContext`

### 实例方法

| 方法 | 说明 | 最低基础库 |
| --- | --- | --- |
| `addGroundOverlay` | 创建自定义图片图层，图片会随着地图缩放而缩放 | 2.42.0 |
| `getCenterLocation` | 获取当前地图中心的经纬度，返回的是 gcj02 坐标系，可以用于 tt.openLocation() | 1.63.0 |
| `getRegion` | 获取当前地图的视野范围 | 1.63.0 |
| `getRotate` | 获取当前地图的旋转角 | 2.34.0 |
| `getScale` | 获取当前地图的缩放级别 | 1.63.0 |
| `getSkew` | 获取当前地图的倾斜角 | 2.34.0 |
| `includePoints` | 缩放视野展示所有经纬度 | 1.63.0 |
| `mapToScreen` | 用于将地图经纬度坐标系转换成屏幕坐标系 | 2.34.0 |
| `moveAlong` | 沿指定路径移动 marker，用于轨迹回放等场景。动画完成时触发回调事件，若动画进行中，对同一 marker 再次调用 moveAlong 方法，前一次的动画将被打断。 | 2.34.0 |
| `moveToLocation` | 将地图中心移动到定位点 | 1.63.0 |
| `openMapApp` | 拉起地图 APP 选择导航 | 2.42.0 |
| `removeGroundOverlay` | 移除自定义图片图层 | 2.42.0 |
| `screenToMap` | 用于将屏幕坐标系转换成地图经纬度坐标系 | 2.34.0 |
| `setCenterOffset` | 设置地图中心点偏移，未设置时默认偏移为 [0.5, 0.5] | 2.42.0 |
| `setLocMarkerIcon` | 设置定位点图标，支持网络路径、本地路径、代码包路径 | 2.42.0 |
| `translateMarker` | 平移 marker，带动画 | 2.34.0 |
| `updateGroundOverlay` | 更新自定义图片图层 | 2.42.0 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 165391 | createMapContext:fail try creating map-context within non-exist page | 请在小程序页面存在的生命周期内调用 | - |

## Taro 代码示例

经纬度和 marker 取自官方地图示例。

```tsx
import { Map } from '@tarojs/components';
import { useCardTaro } from '@tarojs/taro';
import { useRef } from 'react';

export default function MapContextDemo() {
  const mapContextRef = useRef<ReturnType<openCardTaro['createMapContext']>>();

  useCardTaro((taro) => {
    mapContextRef.current = taro.createMapContext('card-map');
    console.log('createMapContext success', mapContextRef.current);
  });

  return (
    <Map
      id='card-map'
      longitude={116.397493}
      latitude={39.907957}
      scale={15}
      markers={[{ id: 1, longitude: 116.397493, latitude: 39.907957 }]}
      onMarkerTap={(event) => console.log('marker tap', event.detail)}
    />
  );
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
