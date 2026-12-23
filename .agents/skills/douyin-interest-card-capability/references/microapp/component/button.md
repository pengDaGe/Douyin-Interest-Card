# button

按钮，用于强调操作并引导用户去点击。

## 能力信息

- 原生标签：`<button>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/button

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `open-type` | string | 是 | - | 2.92.0 | 用于调用开放能力，此场景下需要设置为 navigateToVideoView |
| `data-video-id` | string | 否 | - | 2.92.0 | 被分享视频的 id。开发者通过指定 Page.onShareAppMessage 中返回值的 extra.withVideoId 字段为 true ，就可在用户分享成功的回调参数中获取到视频的 id。详情请参考 onShareAppMessage - “拓展参数 extra 说明”部分及下方代码示例 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindnavigatetovideoview` | function/event | 否 | - | 2.92.0 | 监听跳转的回调 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 147501 | im:fail service error : ${errMsg} | - | - |
| 147502 | launchApp:fail app json config error | - | - |

## Taro 代码示例

```tsx
import { Button } from '@tarojs/components'

export default function ButtonDemo() {
  return <Button>能力示例</Button>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
