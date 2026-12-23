# canvas

画布。可使用 JS 操作 Canvas 上下文进行绘制。

## 能力信息

- 原生标签：`<canvas>`
- 能力分类：`canvas`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/canvas/canvas

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `canvas-id` | string | 是 | - | 1.0.0 | [v1]canvas 组件的标识 |
| `type` | string | 是 | - | 1.78.0 | [v2]指定 canvas 类型，有效值为 2d 和 webgl |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindtouchstart` | function/event | 否 | - | 1.78.0 | [v2]手指触摸动作开始 |
| `bindtouchmove` | function/event | 否 | - | 1.78.0 | [v2]手指触摸后移动 |
| `bindtouchend` | function/event | 否 | - | 1.78.0 | [v2]手指触摸动作结束 |
| `bindtouchcancel` | function/event | 否 | - | 1.78.0 | [v2]手指触摸动作被打断 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 148199 | update canvas-id attribute is undefined | 参数错误 | canvas-id 在 CanvasV1 中为必填 |

## Taro 代码示例

示例在首屏挂载后获取 Canvas V2 节点，绘制白色背景并导出 PNG Data URI。条件渲染的 Canvas 在节点挂载后的 effect 中初始化。写入图片文件和保存相册的步骤见 `microapp-canvas-save-image` Flow。

```tsx
import Taro, { useReady } from '@tarojs/taro'
import { Canvas } from '@tarojs/components'

type CanvasV2 = {
  width: number
  height: number
  getContext: (type: '2d') => {
    fillStyle: string
    fillRect: (x: number, y: number, w: number, h: number) => void
  }
  toDataURL: (type: string) => string
}

export default function CanvasDemo() {
  useReady(() => {
    const query = Taro.createSelectorQuery()
    query.select('#poster').fields({ node: true, size: true })
    query.select('#poster').boundingClientRect()
    query.exec((results) => {
      const canvas = results[0]?.node as CanvasV2 | undefined
      if (!canvas || !results[1]?.width || !results[1]?.height) {
        console.error('Canvas 节点或尺寸无效', results)
        return
      }
      try {
        canvas.width = 750
        canvas.height = 1200
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        // 业务图片须等待加载和绘制完成后再导出。
        const dataUrl = canvas.toDataURL('image/png')
        console.log('Canvas V2 已导出', { width: canvas.width, height: canvas.height, length: dataUrl.length })
      } catch (error) {
        console.error('Canvas V2 绘制或导出失败', error)
      }
    })
  })
  return <Canvas id="poster" type="2d" style={{ width: '300px', height: '480px' }} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
