# tt.setSwipeBackMode

设置滑动返回的模式。

## 能力信息

- 调用入口：`tt.setSwipeBackMode`
- 调用形式：同步
- 能力分类：`interface/swipe-back`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/swipe-back/tt-set-swipe-back-mode

## 使用前检查

- 使用限制：由于 Android 平台不支持全屏手势返回，因此在 Android 中设置 mode = 1，在效果上与设置 mode = 2 相同。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `mode` | enum | 否 | 0 | 2.6.0 | 滑动返回的模式，含义参考下表 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 116999 | setSwipeBackMode:fail expect inputs[0] to be one of 0 | 参数校验错误 | - |
| 116992 | setSwipeBackMode:fail native exception java.lang.NullPointerException: null cannot be cast to non-null type com.tt.miniapp.base.ui.viewwindow.ViewWindow<* | - | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-set-swipe-back-mode)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { setSwipeBackMode: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetSwipeBackMode(...args: unknown[]) {
  const result = taroRuntime.setSwipeBackMode(...args)
  console.log('tt.setSwipeBackMode result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
