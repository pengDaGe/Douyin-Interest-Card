# tt.getCustomButtonBoundingClientRect

获取自定义导航栏下不可改变的元素（比如左上角 logo/返回位置+ 右上角反馈+more+close）的位置信息。坐标信息以屏幕左上角为原点。

## 能力信息

- 调用入口：`tt.getCustomButtonBoundingClientRect`
- 调用形式：同步
- 能力分类：`interface/menu`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/menu/tt-get-custom-button-bounding-client-rect

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `props` | object | 否 | - | 2.42.0 | 1 |
| `props.measurementUnit` | enum | 否 | - | 2.42.0 | 设置返回值的单位，支持px、rpx |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `capsule` | object | 未标注 | - | 2.42.0 | 右上角反馈+more+close 的位置信息 |
| `leftIcon` | object | 未标注 | - | 2.42.0 | 左上角 logo/返回的位置信息 |
| `customNavigation` | object | 未标注 | - | 2.42.0 | 自定义导航栏可绘制区域 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110101 | getCustomButtonBoundingClientRect:fail Can't use with default navigation bar | 在默认导航栏页面调用了该api | 在自定义导航栏页面调用该api |
| 110192 | getCustomButtonBoundingClientRect:fail native exception java.lang.IndexOutOfBoundsException: Index: 1 | - | - |

## 使用限制

- 仅 `navigationStyle: 'custom'` 时返回真实数据；默认导航栏下调用会失败。
- 在 `useReady` / `useDidShow` 或更晚时调用。元素未显示时，`leftIcon`、`capsule` 可能为 `undefined`。
- 可选配置对象通过 `measurementUnit` 指定 `px` 或 `rpx`。
- `leftIcon`、`capsule` 包含 `width`、`height`、`top`、`right`、`bottom`、`left`；`customNavigation` 包含 `width`、`height`、`marginLeft`、`marginRight`、`marginTop` 和 `centerLineToTop`。
- 分屏场景返回按全屏还原后的布局；本接口同步返回结果，没有 `success` / `fail` 回调。

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-get-custom-button-bounding-client-rect&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```tsx
import { useReady } from '@tarojs/taro'
import { useState } from 'react'

const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== 'undefined' ? tt : undefined

export function useCustomNavigationRect() {
  const [capsuleTop, setCapsuleTop] = useState(0)

  useReady(() => {
    const rect = ttRuntime?.getCustomButtonBoundingClientRect?.({
      measurementUnit: 'px',
    })
    if (rect?.capsule) setCapsuleTop(rect.capsule.top)
  })

  return { capsuleTop }
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
