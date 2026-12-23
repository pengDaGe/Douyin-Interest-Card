# tt.pageScrollTo

滚动当前展示页面（页面栈处于最上层）到目标位置，支持滚动距离和选择器两种方式定位，滚动距离优先级高于选择器。

## 能力信息

- 调用入口：`tt.pageScrollTo`
- 调用形式：异步
- 能力分类：`interface/page-location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/page-location/tt-page-scroll-to

## 使用前检查

- 使用限制：如果页面元素没有超过一屏，无法实现页面滚动。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `selector` | string | 否 | - | 2.62.0 | 选择器，用于定位要滚动到的目标元素，支持标准 css 选择器语法 |
| `offsetTop` | number | 否 | 0 | 2.62.0 | 偏移距离，需要和 selector 参数搭配使用，可以滚动到 selector 加偏移距离的位置，单位 px |
| `duration` | number | 否 | 200 | 1.0.0 | 动画的执行时长，单位 ms |
| `scrollTop` | number | 否 | - | 1.0.0 | 滚动到页面的目标位置，单位 px |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "pageScrollTo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "pageScrollTo:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 154001 | pageScrollTo:fail cannot scroll in current page | 开发者设置禁止滚动 | - |
| 154002 | pageScrollTo:fail element '#xxx' is not exist | 页面不存在该节点，无法滚动 | - |
| 154091 | pageScrollTo:fail current page not exist | 页面不存在 | - |
| 154099 | pageScrollTo:fail params.offsetTop should be number or undefined,pageScrollTo:fail params.selector should be string or undefined | 参数校验未通过 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.91&entry=pages/API/tt-page-scroll-to&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  selector?: string
  offsetTop?: number
  duration?: number
  scrollTop?: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  pageScrollTo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callPageScrollTo(options: CapabilityOptions) {
  const result = taroRuntime.pageScrollTo({
    ...options,
    success: (value) => {
      console.log('tt.pageScrollTo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.pageScrollTo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.pageScrollTo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
