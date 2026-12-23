# tt.createAnimation

创建一个动画实例 Animation。

## 能力信息

- 调用入口：`tt.createAnimation`
- 调用形式：同步
- 能力分类：`interface/animation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/animation/tt-create-animation

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `params` | object | 否 | - | 1.0.0 | 配置项 |
| `params.duration` | number | 否 | 400 | 1.0.0 | 指定一个动画周期的时长，单位 ms |
| `params.delay` | number | 否 | 0 | 1.0.0 | 定义动画于何时开始 |
| `params.transformOrigin` | string | 否 | "50% 50% 0" | 1.0.0 | 指定元素变形的原点 |
| `params.timingFunction` | string | 否 | "linear" | 1.0.0 | 定义动画在每一动画周期中执行的节奏， 参考文档 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `Animation` | object | 未标注 | - | 1.0.0 | 返回一个 Animation 对象，该对象具有如下方法： |
| `Animation.step` | function/event | 未标注 | - | 1.0.0 | 调用 step 方法来标示一个 动画组 。一组动画内的所有视觉变换会同时发生，同时结束。 可以给动画组添加和 创建动画时相同类型的属性 来实现自定义动画组。如不指定则沿用创建动画时指定的属性值。 |
| `Animation.export` | function/event | 未标注 | - | 1.0.0 | 调用 export 方法会把 动画组 导出为可以传递给 animation 属性应用的数据结构。 |
| `Animation.scale` | function/event | 未标注 | - | 1.0.0 | 缩放 |
| `Animation.scale.sx` | number | 未标注 | - | 1.0.0 | X缩放 |
| `Animation.scale.sy` | number | 未标注 | - | 1.0.0 | Y缩放 |
| `Animation.matrix` | function/event | 未标注 | - | 1.0.0 | 矩阵变形 ， 参考 |
| `Animation.matrix3d` | function/event | 未标注 | - | 1.0.0 | 参考 |
| `Animation.rotate` | function/event | 未标注 | - | 1.0.0 | 旋转, 等效 rotateZ |
| `Animation.rotateX` | function/event | 未标注 | - | 1.0.0 | X 轴旋转 |
| `Animation.rotateY` | function/event | 未标注 | - | 1.0.0 | Y 轴旋转 |
| `Animation.rotateZ` | function/event | 未标注 | - | 1.0.0 | Z 轴旋转 |
| `Animation.rotate3d` | function/event | 未标注 | - | 1.0.0 | 从 固定轴 顺时针旋转一个角度 |
| `Animation.scaleX` | function/event | 未标注 | - | 1.0.0 | X 轴缩放 |
| `Animation.scaleY` | function/event | 未标注 | - | 1.0.0 | Y 轴缩放 |
| `Animation.scaleZ` | function/event | 未标注 | - | 1.0.0 | Z 轴缩放 |
| `Animation.scale3d` | function/event | 未标注 | - | 1.0.0 | XYZ 轴缩放 |
| `Animation.translate` | function/event | 未标注 | - | 1.0.0 | XY 轴平移 |
| `Animation.translateX` | function/event | 未标注 | - | 1.0.0 | X 轴平移 |
| `Animation.translateY` | function/event | 未标注 | - | 1.0.0 | Y 轴平移 |
| `Animation.translateZ` | function/event | 未标注 | - | 1.0.0 | Z 轴平移 |
| `Animation.translateZ.x` | number | 未标注 | - | 1.0.0 | '' |
| `Animation.translateZ.y` | number | 未标注 | - | 1.0.0 | '' |
| `Animation.translateZ.z` | number | 未标注 | - | 1.0.0 | '' |
| `Animation.translateZ.a` | number | 未标注 | - | 1.0.0 | '' |
| `Animation.translate3d` | function/event | 未标注 | - | 1.0.0 | XYZ 轴平移 |
| `Animation.skew` | function/event | 未标注 | - | 1.0.0 | XY 轴倾斜 |
| `Animation.skewX` | function/event | 未标注 | - | 1.0.0 | X 轴倾斜 |
| `Animation.skewY` | function/event | 未标注 | - | 1.0.0 | Y 轴倾斜 |
| `Animation.opacity` | function/event | 未标注 | - | 1.0.0 | 透明度 |
| `Animation.backgroundColor` | function/event | 未标注 | - | 1.0.0 | 背景色 |
| `Animation.width` | function/event | 未标注 | - | 1.0.0 | 宽度 |
| `Animation.height` | function/event | 未标注 | - | 1.0.0 | 高度 |
| `Animation.top` | function/event | 未标注 | - | 1.0.0 | 顶部距离 |
| `Animation.bottom` | function/event | 未标注 | - | 1.0.0 | 底部距离 |
| `Animation.left` | function/event | 未标注 | - | 1.0.0 | 左侧距离 |
| `Animation.right` | function/event | 未标注 | - | 1.0.0 | 右侧距离 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.19&entry=pages/API/tt-create-animation&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Fanimation%2Ftt-create-animation%2F)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createAnimation: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateAnimation(...args: unknown[]) {
  const result = taroRuntime.createAnimation(...args)
  console.log('tt.createAnimation result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
