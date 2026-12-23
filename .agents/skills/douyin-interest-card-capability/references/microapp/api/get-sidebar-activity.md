# tt.getSidebarActivity

获取生效中侧边栏活动 id 列表，可结合 tt.navigateToScene 一起使用。

## 能力信息

- 调用入口：`tt.getSidebarActivity`
- 调用形式：异步
- 能力分类：`sidebar`
- 最低基础库：`3.6.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/sidebar/tt-get-sidebar-activity

## 使用前检查

- 使用限制：支持宿主：抖音

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.6.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.6.0 | "getSidebarActivity:ok" |
| `res.activityList` | array | 未标注 | - | 3.6.0 | 生效中活动 id 数组 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.6.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.6.0 | "getSidebarActivity:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 172991 | server error | 服务端错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## 使用限制

- `activityList` 可能为空，调用 `navigateToScene` 前必须判空。
- `172991` 是框架服务端异常，可稍后重试；持续出现时提交工单。
- 本接口只查询生效活动 id，不用于 `createSceneActivityContext` 的绑定、领取流程。

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/ide/minicode/i2Byxdaq)

```ts
const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== 'undefined' ? tt : undefined

export function openSidebarActivity() {
  ttRuntime?.getSidebarActivity?.({
    success: ({ activityList }) => {
      if (!activityList?.length) return

      ttRuntime?.navigateToScene?.({
        scene: 'sidebar',
        activity: activityList[0],
        fail: (error) => console.error('tt.navigateToScene fail', error),
      })
    },
    fail: (error) => console.error('tt.getSidebarActivity fail', error),
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
