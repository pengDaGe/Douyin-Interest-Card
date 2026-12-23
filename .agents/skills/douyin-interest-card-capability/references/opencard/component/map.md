# map

地图组件。相关 API tt.createMapContext 。

## 能力信息

- Taro 组件：`Map`
- 能力分类：`map`
- 最低基础库：`1.63.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/map/map

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Map`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 设置明确的 `longitude`、`latitude` 和容器尺寸，通过组件事件响应标记点击和区域变化。
- `Map` 用于展示中心点和轻量标注；业务交互通过组件事件和离散状态切换实现。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `longitude` | number | 是 | - | 1.63.0 | 中心经度 |
| `latitude` | number | 是 | - | 1.63.0 | 中心纬度 |
| `scale` | number | 否 | 16 | 1.63.0 | 缩放级别，取值范围为 3-19 |
| `markers` | unknown | 否 | - | 1.63.0 | 标记点 |
| `circles` | unknown | 否 | - | 1.63.0 | 圆 |
| `showLocation` | boolean | 否 | false | 1.63.0 | 是否显示当前位置 |
| `polyline` | unknown | 否 | - | 1.71.0 | 路线数组 |
| `includePoints` | unknown | 否 | - | 1.71.0 | 缩放视野以包含所有给定的坐标点；示例：[{latitude: 0, longitude: 0}] |
| `rotate` | number | 否 | 0 | 2.34.0 | 顺时针旋转角度，范围 0 ~ 360，旋转原点为地图容器中心点 |
| `skew` | number | 否 | 0 | 2.34.0 | 倾斜角度，范围 0 ~ 40 , 关于 z 轴的倾角 |
| `polygons` | unknown | 否 | - | 2.34.0 | 多边形 |
| `showCompass` | boolean | 否 | false | 2.34.0 | 显示指南针 |
| `enableOverlooking` | boolean | 否 | false | 2.34.0 | 开启俯视手势支持，双指上下滑调整俯仰角 |
| `enableRotate` | boolean | 否 | false | 2.34.0 | 开启旋转手势支持，双指旋转调整旋转角度 |
| `minScale` | number | 否 | 3 | 2.42.0 | 最小缩放级别，取值范围为 3 - max-scale |
| `maxScale` | number | 否 | 19 | 2.42.0 | 最大缩放级别，取值范围为 min-scale - 19 |
| `enable3D` | boolean | 否 | false | 2.42.0 | 是否展示 3D 楼块，该属性 IOS 不支持 |
| `showScale` | boolean | 否 | false | 2.42.0 | 是否显示比例尺 |
| `enableZoom` | boolean | 否 | true | 2.42.0 | 是否支持缩放 |
| `enableScroll` | boolean | 否 | true | 2.42.0 | 是否支持拖动 |
| `enableSatellite` | boolean | 否 | false | 2.42.0 | 是否开启卫星图 |
| `enableTraffic` | boolean | 否 | false | 2.42.0 | 是否开启实时路况，在该属性为 true 时，enable- building 和 enable-3D 无效 |
| `enablePoi` | boolean | 否 | true | 2.42.0 | 是否显示地名 |
| `enableBuilding` | boolean | 否 | true | 2.42.0 | 是否展示建筑物 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onClick` | function/event | 否 | - | 1.71.0 | 点击地图时触发，e.detail = { latitude, longitude} |
| `onMarkerTap` | function/event | 否 | - | 1.71.0 | 点击标记点时触发，e.detail = {markerId, latitude, longitude} |
| `onCalloutTap` | function/event | 否 | - | 1.71.0 | 点击标记点对应的气泡时触发, e.detail = {markerId} |
| `onRegionChange` | function/event | 否 | - | 1.71.0 | 视野发生变化时触发 |
| `onLabelTap` | function/event | 否 | - | 2.42.0 | 点击 label 时触发，e.detail = {markerId} |
| `onUpdated` | function/event | 否 | - | 2.42.0 | 在地图渲染更新完成时触发 |
| `onAnchorPointTap` | function/event | 否 | - | 2.42.0 | 点击定位标时触发，e.detail = {longitude, latitude} |

## 错误码

无元数据。

## Taro 代码示例

经纬度和 marker 取自官方地图示例。

```tsx
import { Map } from '@tarojs/components';

const center = { latitude: 39.907957, longitude: 116.397493 };

export default function MapDemo() {
  return (
    <Map
      className='card-map'
      longitude={center.longitude}
      latitude={center.latitude}
      scale={15}
      markers={[{ id: 1, ...center, title: '这是地标1' }]}
      circles={[{ ...center, radius: 400 }]}
      onMarkerTap={(event) => console.log('marker tap', event.detail)}
      onRegionChange={(event) => console.log('region change', event.detail)}
    />
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
