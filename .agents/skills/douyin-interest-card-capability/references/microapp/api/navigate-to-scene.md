# tt.navigateToScene

调用该 API 可以跳转到某个小程序入口场景，目前仅支持跳转「侧边栏」场景。参考下图：​

## 能力信息

- 调用入口：`tt.navigateToScene`
- 调用形式：异步
- 能力分类：`open-interface/sidebar`
- 最低基础库：`3.6.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/sidebar/tt-navigate-to-scene

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `scene` | enum | 是 | - | 3.6.0 | 需要确认的入口场景（目前仅支持的入参为'sidebar'）​ |
| `activity` | string | 是 | - | 3.6.0 | 活动 id, 用于控制弹窗活动类型。​<br>​创建活动id：使用 OpenAPI 创建营销活动 或在小程序控制台-运营-营销-营销活动-复访营销中创建。​<br>​查询活动id：使用 JsAPI tt.getSidebarActivity 、或在小程序控制台-运营-营销-营销活动-复访营销中查询。 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.6.0 | object 类型，属性如下： |
| `res.code` | FieldType=12 | 未标注 | - | 3.6.0 | code |
| `res.errMsg` | string | 未标注 | - | 3.6.0 | "navigateToScene:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.6.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.6.0 | "navigateToScene:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 173086 | invoke too frequently | 调用频繁 | - |
| 173091 | internal error | 打开lynx容器错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 173099 | expect params.scene to be one of "sidebar" or params.activity should be string | 参数错误 | 请根据错误信息修改参数类型 |

## 使用限制

- `scene` 目前只能传 `sidebar`；`activity` 必填，但空串或无效 id 只会展示兜底样式。
- `success.code=0` 表示已跳转，`success.code=1` 表示用户取消。
- `173086` 需要节流；`173091` 是框架内部错误；`173099` 表示参数错误。

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/ide/minicode/i2ByjThP)

```ts
const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== 'undefined' ? tt : undefined

export function navigateToSidebar(activityId: string) {
  ttRuntime?.navigateToScene?.({
    scene: 'sidebar',
    activity: activityId,
    success: ({ code }) => {
      if (code === 0) console.log('已跳转到侧边栏')
      if (code === 1) console.log('用户取消跳转')
    },
    fail: (error) => console.error('tt.navigateToScene fail', error),
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
