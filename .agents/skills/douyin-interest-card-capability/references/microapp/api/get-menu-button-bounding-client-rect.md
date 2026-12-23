# tt.getMenuButtonBoundingClientRect

获取菜单按钮（右上角胶囊按钮）的布局位置信息，不包括反馈按钮。坐标信息以屏幕左上角为原点。

## 能力信息

- 调用入口：`tt.getMenuButtonBoundingClientRect`
- 调用形式：同步
- 能力分类：`interface/menu`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/menu/tt-get-menu-button-bounding-client-rect

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `Layout` | object | 未标注 | - | 1.25.0 | 无 |
| `Layout.width` | number | 未标注 | - | 1.25.0 | 宽度，单位：px |
| `Layout.height` | number | 未标注 | - | 1.25.0 | 高度，单位：px |
| `Layout.top` | number | 未标注 | - | 1.25.0 | 上边界坐标，单位：px |
| `Layout.right` | number | 未标注 | - | 1.25.0 | 右边界坐标，单位：px |
| `Layout.bottom` | number | 未标注 | - | 1.25.0 | 下边界坐标，单位：px |
| `Layout.left` | number | 未标注 | - | 1.25.0 | 左边界坐标，单位：px |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110692 | getMenuButtonBoundingClientRect:fail native exception android.content.res.Resources$NotFoundException: Resources#Assets: [/system/framework/framework-res.apk | - | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-get-menu-button-bounding-client-rect&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Fmenu%2Ftt-get-menu-button-bounding-client-rect)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getMenuButtonBoundingClientRect: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetMenuButtonBoundingClientRect(...args: unknown[]) {
  const result = taroRuntime.getMenuButtonBoundingClientRect(...args)
  console.log('tt.getMenuButtonBoundingClientRect result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
