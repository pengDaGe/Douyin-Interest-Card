# tt.createCanvasContext

根据 canvas 组件 canvas-id 创建可以控制组件的上下文 CanvasContext 对象。

## 能力信息

- 调用入口：`tt.createCanvasContext`
- 调用形式：同步
- 能力分类：`canvas/v1`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/canvas/v1/create-canvas-context

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `canvasId` | string | 是 | - | - | 组件的 canvas-id 属性 |

## 返回值

返回 `CanvasContext` 实例。实例属性和方法见下方说明。

## 返回实例：`CanvasContext`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `arc` | 根据指定方向（默认顺时针）从起始点开始创建一条弧线 | 1.0.0 | [原子能力说明](canvas-context-arc.md) |
| `beginPath` | 开始创建一个新的路径 | 1.0.0 | [原子能力说明](canvas-context-begin-path.md) |
| `bezierCurveTo` | 创建三次方贝塞尔曲线路径。该方法需要三个点。 第一、第二个点是控制点，第三个点是结束点 | 1.0.0 | [原子能力说明](canvas-context-bezier-curve-to.md) |
| `clearRect` | 清除画布上在该矩形区域内的内容 | 1.0.0 | [原子能力说明](canvas-context-clear-rect.md) |
| `clip` | 从原始画布中剪切任意形状和尺寸，一旦剪切了某个区域，则所有之后的绘图都会被限制在被剪切的区域内 | 1.0.0 | [原子能力说明](canvas-context-clip.md) |
| `closePath` | 关闭一个路径，会连接起点和终点 | 1.0.0 | [原子能力说明](canvas-context-close-path.md) |
| `createLinearGradient` | 创建一个线性的渐变颜色，返回的 CanvasGradient 对象 | 1.0.0 | [原子能力说明](canvas-context-create-linear-gradient.md) |
| `draw` | 将之前在绘图上下文中的描述（路径、变形、样式）画到 canvas 中 | 1.0.0 | [原子能力说明](canvas-context-draw.md) |
| `drawImage` | 绘制图像到画布 | 1.0.0 | [原子能力说明](canvas-context-draw-image.md) |
| `fill` | 对当前路径中的内容进行填充，默认的填充色为黑色 | 1.0.0 | [原子能力说明](canvas-context-fill.md) |
| `fillRect` | 填充一个矩形，默认颜色为黑色，可通过 CanvasContext.setFillStyle 设置矩形颜色。 | 1.0.0 | [原子能力说明](canvas-context-fill-rect.md) |
| `fillText` | 在画布上填充指定文本 | 1.0.0 | [原子能力说明](canvas-context-fill-text.md) |
| `lineTo` | 增加一个新点，然后创建一条从上次指定点到目标点的线 | 1.0.0 | [原子能力说明](canvas-context-line-to.md) |
| `measureText` | 测量文本尺寸信息。目前仅返回文本宽度 | 1.0.0 | [原子能力说明](canvas-context-measure-text.md) |
| `moveTo` | 将一个新的子路径的起始点移动到指定点 | 1.0.0 | [原子能力说明](canvas-context-move-to.md) |
| `quadraticCurveTo` | 创建二次贝塞尔曲线路径。需要 2 个点。 第一个点是控制点，第二个点是终点 | 1.0.0 | [原子能力说明](canvas-context-quadratic-curve-to.md) |
| `rect` | 创建一个矩形路径 | 1.0.0 | [原子能力说明](canvas-context-rect.md) |
| `restore` | 恢复之前保存的绘图上下文。包括变换矩阵、剪切区域、虚线列表等 | 1.0.0 | [原子能力说明](canvas-context-restore.md) |
| `rotate` | 以原点为中心顺时针旋转当前坐标轴。多次调用旋转的角度会叠加。原点可以用 CanvasContext.translate 方法修改 | 1.0.0 | [原子能力说明](canvas-context-rotate.md) |
| `save` | 保存绘图上下文，保存当前的绘制状态，包括变换矩阵、剪切区域、虚线列表等 | 1.0.0 | [原子能力说明](canvas-context-save.md) |
| `scale` | 在调用后，之后创建的路径其横纵坐标会被缩放。多次调用倍数会相乘 | 1.0.0 | [原子能力说明](canvas-context-scale.md) |
| `setFillStyle` | 设置填充的颜色 | 1.0.0 | [原子能力说明](canvas-context-set-fill-style.md) |
| `setFontSize` | 设置字体的字号 | 1.0.0 | [原子能力说明](canvas-context-set-font-size.md) |
| `setGlobalAlpha` | 设置全局画笔透明度 | 1.0.0 | [原子能力说明](canvas-context-set-global-alpha.md) |
| `setLineCap` | 设置线条的端点样式 | 1.0.0 | [原子能力说明](canvas-context-set-line-cap.md) |
| `setLineDash` | 设置线条虚线样式的间距和长度 | 1.0.0 | [原子能力说明](canvas-context-set-line-dash.md) |
| `setLineJoin` | 设置线条的交点样式。不设置时默认为尖角样式 | 1.0.0 | [原子能力说明](canvas-context-set-line-join.md) |
| `setLineWidth` | 设置线条的宽度。不设置时线条宽度默认为 1px | 1.0.0 | [原子能力说明](canvas-context-set-line-width.md) |
| `setMiterLimit` | 设置最大斜接长度。斜接长度指的是在两条线交汇处内角和外角之间的距离 | 1.0.0 | [原子能力说明](canvas-context-set-miter-limit.md) |
| `setStrokeStyle` | 设置边框颜色 | 1.0.0 | [原子能力说明](canvas-context-set-stroke-style.md) |
| `setTextAlign` | 设置文字的对齐方式 | 1.0.0 | [原子能力说明](canvas-context-set-text-align.md) |
| `setTextBaseline` | 设置文字垂直方向的对齐方式。不设置时表现默认为 alphabetic | 1.0.0 | [原子能力说明](canvas-context-set-text-baseline.md) |
| `setTransform` | 将一个新的子路径的起始点移动到指定点 | 1.0.0 | [原子能力说明](canvas-context-set-transform.md) |
| `stroke` | 用于画出当前路径的边框，默认颜色为黑色 | 1.0.0 | [原子能力说明](canvas-context-stroke.md) |
| `strokeRect` | 设置线条颜色 | 1.0.0 | [原子能力说明](canvas-context-stroke-rect.md) |
| `transform` | 使用矩阵多次叠加当前变换的方法，矩阵由方法的参数进行描述。可以缩放、旋转、移动和倾斜上下文 | 1.0.0 | [原子能力说明](canvas-context-transform.md) |
| `translate` | 变换当前坐标系的原点 (0, 0) 。默认的坐标系原点为页面左上角 | 1.0.0 | [原子能力说明](canvas-context-translate.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  canvasId: string
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  createCanvasContext: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateCanvasContext(options: CapabilityOptions) {
  const result = taroRuntime.createCanvasContext({
    ...options,
  })
  console.log('tt.createCanvasContext return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
