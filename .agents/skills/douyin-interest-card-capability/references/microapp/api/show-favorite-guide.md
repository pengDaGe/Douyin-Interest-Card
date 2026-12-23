# tt.showFavoriteGuide

在小程序内调起收藏小程序的引导组件,用于引导用户收藏小程序。查看文档

## 能力信息

- 调用入口：`tt.showFavoriteGuide`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-show-favorite-guide

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | string | 否 | bar | 1.41.0 | 引导组件类型，可以是 bar（底部弹窗）、tip（顶部气泡） |
| `content` | string | 否 | 一键添加到我的小程序 | 1.41.0 | 弹窗文案，最多显示 12 个字符 |
| `position` | string | 否 | bottom | 1.41.0 | 弹窗类型为 bar 时的位置参数，可以是 bottom（贴近底部）、overtab（悬于页面 tab 区域上方） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 106407 | showFavoriteGuide:fail invalid toolbar position | ToolBar当前不可见或者没有toolbar，请检查 | - |
| 106402 | showFavoriteGuide:fail box app not support | 盒子类小程序不支持该功能 | - |
| 106402 | showFavoriteGuide:fail favorites function offline | 当前收藏功能已下线，请检查平台配置 | - |
| 106403 | showFavoriteGuide:fail launch from feed not support favorites tip | 当前启动场景不支持该功能，请在其他场景下调用 | - |
| 106405 | showFavoriteGuide:fail unreach the minimum show time interval limit | 两次展示之间事件间隔过短 | - |
| 106404 | showFavoriteGuide:fail reach the maximum show count limit | 展示总次数已到达上限 | - |
| 106406 | showFavoriteGuide:fail had added to favorites list | 当前小程序已经在收藏状态 | - |
| 106491 | showFavoriteGuide:fail Internal error: common env error | - | - |
| 106410 | showFavoriteGuide:fail get appId error | - | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  type?: string
  content?: string
  position?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showFavoriteGuide: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowFavoriteGuide(options: CapabilityOptions) {
  const result = taroRuntime.showFavoriteGuide({
    ...options,
    success: (value) => {
      console.log('tt.showFavoriteGuide success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showFavoriteGuide fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showFavoriteGuide return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
