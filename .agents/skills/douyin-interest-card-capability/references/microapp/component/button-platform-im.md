# button-platformIm

通过 Button 拉起抖音平台官方客服。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="platformIm"`
- 能力分类：`open-capacity`
- 最低基础库：`2.89.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-platform-im

## 使用前检查

- 使用限制：小程序一级类目需为餐饮、酒店旅游或生活服务。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | platformIm | 2.89.0 | 固定为 platformIm。 |
| `dataOrderId` | string | 否 | - | 2.89.0 | 交易 2.0 订单 id。 |
| `dataPlatformImType` | 'group_buy' | 是 | group_buy | 2.89.0 | 平台客服类型，当前固定为 group_buy。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onPlatformIm` | function/event | 否 | - | 2.89.0 | 跳转成功事件，输出 event.detail。 |
| `onError` | function/event | 否 | - | 2.89.0 | 跳转失败事件；event.detail 包含 errMsg 和 errNo。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 20000 | invalid params %s, code=%s | 开发者参数错误。 | 检查 dataPlatformImType 和订单参数。 |
| 10401 | host cannot open schema / internal error | 打开 schema 失败或内部错误。 | 记录完整错误并提供降级路径。 |
| 10301 | feature is not supported in app | 宿主未实现。 | 提示用户升级客户端或提供降级路径。 |

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function PlatformImButton() {
  return (
    <Button
      openType='platformIm'
      dataPlatformImType='group_buy'
      onPlatformIm={(event: OpenTypeEvent) => {
        console.log('打开平台客服成功', event.detail)
      }}
      onError={(event: OpenTypeEvent) => {
        console.error('打开平台客服失败', event.detail)
      }}
    >
      联系平台客服
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
