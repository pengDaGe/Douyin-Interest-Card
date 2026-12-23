# button-share

通过 Button 触发分享；dataChannel=video 时调起拍抖音。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="share"`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/button

## 使用前检查

- 使用限制：分享必须由用户点击触发；拍抖音需同时注册 useShareAppMessage，并返回 channel=video。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | share | 1.0.0 | 固定为 share。 |
| `dataChannel` | string | 否 | share | 1.0.0 | 设置为 video 时调起视频发布器。 |

## 事件

无。

## 错误码

无公开错误码元数据。

## 使用限制

- 分享必须由用户点击触发。
- 页面通过 `useShareAppMessage` 配置分享时，在对应页面的 `index.config.ts` 中设置 `enableShareAppMessage: true`；不要依赖 SDK 自动开启。
- 兴趣卡落地页的按钮分享可在 `useShareAppMessage` 中返回 `targetType: 1 | 2`（列表或落地页）及携带业务参数的 `path`；官方菜单固定指向兴趣卡列表。
- “拍抖音”需要同时设置 `openType="share"`、`dataChannel="video"`，并通过 `useShareAppMessage` 返回 `channel: "video"`。
- `channel` 的类型由模板 `types/douyin-open-capabilities.d.ts` 补充，不要覆盖 `@tarojs/taro` 官方模块声明。

## Taro 代码示例

来源：[抖音开放平台视频拍摄器文档](https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/retweet/video)

```tsx
import { useShareAppMessage } from '@tarojs/taro'
import { Text } from '@tarojs/components'
import { Button } from '@/components/ui/button'

export default function ShareVideoButton() {
  useShareAppMessage(() => ({
    channel: 'video',
    success: () => console.log('分享成功'),
    fail: (error: unknown) => console.error('分享失败', error),
  }))

  return (
    <Button openType='share' dataChannel='video'>
      <Text>拍抖音</Text>
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
