# web-view

该组件是一个用于承载网页的容器，将 H5 切入到小程序内部，铺满整个页面。使用该组件要进行 业务域名配置 ，仅支持添加开发者可控制(能放置校验文件到域名根目录)的域名。个人类型的小程序暂不支持使用。

## 能力信息

- 原生标签：`<web-view>`
- 能力分类：`open-capacity`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/web-view

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 是 | - | 1.0.0 | 组件指向网页的链接。网页链接需登录字节小程序开发者平台 配置业务域名 。只支持 https 和 wss 协议。 |
| `progressbar-color` | unknown | 否 | #51a0d8 | 1.0.0 | webview 的进度条颜色 |
| `type` | string | 否 | default | 2.72.0 | 若使用web-view组件引入第三方客服，必须填写type=im。 业务域名配置 流程及注意事项与普通H5页面接入一致 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindmessage` | function/event | 否 | - | 1.17.0 | 当网页通过 tt.miniProgram.postMessage 向小程序 postMessage 时，bindmessage 绑定的方法会在小程序的特定时机（小程序后退、组件销毁、分享）触发并收到消息。 |
| `bindload` | function/event | 否 | - | 1.28.0 | 当网页加载完成时触发的消息 |
| `binderror` | function/event | 否 | - | 1.0.0 | 当网页加载失败时触发的消息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 151792 | Please execute in H5 / Native-App runtime environment. | 非 WKWebView | - |
| 151701 | fail Internal error: Can't find web view render with web view id {componentID}fail invalid id {componentID} | 组件 ID 无效通过 componentID 找不到 webview 实例找不到 WebView Component 实例 | - |
| 151799 | src parameter format error | src 参数非法，URL 实例构造失败 | - |
| 151705 | domain %@ is not in allow list | 域名不在白名单内 | - |
| 151706 | not support protocol: %@ | 域名协议不支持 | - |
| 151707 | host does not support schema: %@ | 域名为空 | - |
| 151709 | load url error: errMsg: %@, errCode: %ld | 域名加载失败 | - |
| 151791 | internal error : unknow | 未知错误 | - |
| 151791 | Internal error: parse render type errorInternal error: context has been destroyedInternal error: Can't find web view render with web view id $webViewIdInternal error: Can't create component webHtmlInternal error: Can't find available absolute layout for webHtml | 同层渲染类型不对调用时小程序上下文已经销毁无法通过webviewId获取component 实例无法创建组件webHtml无法从实例获取布局信息 | - |
| 151791 | Internal error: invalid id %s | 找不到 component 实例 | - |
| 151787 | fail feature is not supported in app | 组件工厂无法创建对应类型的实例 | - |
| 151701 | component id is invalid | 找不到componetId | - |
| 151701 | fail url not in domain list, url == ${url} | 域名不在白名单 | - |

## Taro 代码示例

```tsx
import { WebView } from '@tarojs/components'

type DemoProps = { src: string }

const handleEvent = (event: { detail?: unknown }) => {
  console.log('web-view event', event.detail)
}

export default function WebViewDemo({ src }: DemoProps) {
  return <WebView src={src} onMessage={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
