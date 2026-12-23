# map

地图组件。相关 API tt.createMapContext 。

## 能力信息

- 原生标签：`<map>`
- 能力分类：`map`
- 最低基础库：`1.63.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/map/map

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `longitude` | number | 是 | - | 1.63.0 | 中心经度 |
| `latitude` | number | 是 | - | 1.63.0 | 中心纬度 |
| `scale` | number | 否 | 16 | 1.63.0 | 缩放级别，取值范围为 3-19 |
| `markers` | unknown | 否 | - | 1.63.0 | 标记点 |
| `circles` | unknown | 否 | - | 1.63.0 | 圆 |
| `show-location` | boolean | 否 | false | 1.63.0 | 是否显示当前位置 |
| `polyline` | unknown | 否 | - | 1.71.0 | 路线数组 |
| `include-points` | unknown | 否 | - | 1.71.0 | 缩放视野以包含所有给定的坐标点；示例：[{latitude: 0, longitude: 0}] |
| `rotate` | number | 否 | 0 | 2.34.0 | 顺时针旋转角度，范围 0 ~ 360，旋转原点为地图容器中心点 |
| `skew` | number | 否 | 0 | 2.34.0 | 倾斜角度，范围 0 ~ 40 , 关于 z 轴的倾角 |
| `polygons` | unknown | 否 | - | 2.34.0 | 多边形 |
| `show-compass` | boolean | 否 | false | 2.34.0 | 显示指南针 |
| `enable-overlooking` | boolean | 否 | false | 2.34.0 | 开启俯视手势支持，双指上下滑调整俯仰角 |
| `enable-rotate` | boolean | 否 | false | 2.34.0 | 开启旋转手势支持，双指旋转调整旋转角度 |
| `min-scale` | number | 否 | 3 | 2.42.0 | 最小缩放级别，取值范围为 3 - max-scale |
| `max-scale` | number | 否 | 19 | 2.42.0 | 最大缩放级别，取值范围为 min-scale - 19 |
| `enable-3D` | boolean | 否 | false | 2.42.0 | 是否展示 3D 楼块，该属性 IOS 不支持 |
| `show-scale` | boolean | 否 | false | 2.42.0 | 是否显示比例尺 |
| `enable-zoom` | boolean | 否 | true | 2.42.0 | 是否支持缩放 |
| `enable-scroll` | boolean | 否 | true | 2.42.0 | 是否支持拖动 |
| `enable-satellite` | boolean | 否 | false | 2.42.0 | 是否开启卫星图 |
| `enable-traffic` | boolean | 否 | false | 2.42.0 | 是否开启实时路况，在该属性为 true 时，enable- building 和 enable-3D 无效 |
| `enable-poi` | boolean | 否 | true | 2.42.0 | 是否显示地名 |
| `enable-building` | boolean | 否 | true | 2.42.0 | 是否展示建筑物 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindtap` | function/event | 否 | - | 1.71.0 | 点击地图时触发，e.detail = { latitude, longitude} |
| `bindmarkertap` | function/event | 否 | - | 1.71.0 | 点击标记点时触发，e.detail = {markerId, latitude, longitude} |
| `bindcallouttap` | function/event | 否 | - | 1.71.0 | 点击标记点对应的气泡时触发, e.detail = {markerId} |
| `bindregionchange` | function/event | 否 | - | 1.71.0 | 视野发生变化时触发 |
| `bindlabeltap` | function/event | 否 | - | 2.42.0 | 点击 label 时触发，e.detail = {markerId} |
| `bindupdated` | function/event | 否 | - | 2.42.0 | 在地图渲染更新完成时触发 |
| `bindanchorpointtap` | function/event | 否 | - | 2.42.0 | 点击定位标时触发，e.detail = {longitude, latitude} |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Map } from '@tarojs/components'

type DemoProps = { latitude: number; longitude: number }

const handleEvent = (event: { detail?: unknown }) => {
  console.log('map event', event.detail)
}

export default function MapDemo({ latitude, longitude }: DemoProps) {
  return <Map latitude={latitude} longitude={longitude} onError={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
