# tt.createSceneActivityContext

调用该 API 可以获取调用复访营销活动 SceneActivityContext 实例对象，接入详见 侧边栏复访营销 。

## 能力信息

- 调用入口：`tt.createSceneActivityContext`
- 调用形式：同步
- 能力分类：`sidebar`
- 最低基础库：`3.27.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/sidebar/scene-activity-context

## 使用前检查

- 前置条件：请确认已通过开发者平台控制台中或通过 OpenAPI 创建小程序券模板和小程序营销活动，接入方式详见： 侧边栏复访营销
- 使用限制：暂不支持抖音开发者工具调试，真机调试请参考 小程序线上调试彩蛋

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `SceneActivityContext` | object | 未标注 | - | 3.27.0 | 复访营销活动 SceneActivityContext 对象 |

## 返回实例：`SceneActivityContext`

### 实例方法

| 方法 | 说明 |
| --- | --- |
| `bind` | 绑定侧边栏复访福利活动并返回已配置的复访福利活动信息 |
| `checkScene` | 该接口用于判断用户是否通过首页侧边栏或非首页侧边栏入口访问小程序。 |
| `jump` | 绑定复访活动后，可用于跳转至首页侧边栏页面 |
| `on` | 监听复访营销活动状态变更 |
| `query` | 查询复访福利活动id列表 |
| `receive` | 领取侧边栏复访营销活动 |

## 回调

无元数据。
## 错误码

无元数据。

## 使用限制

- 先在控制台或 OpenAPI 创建复访营销活动，引流方式选“小程序内组件调用”，弹窗样式选“自定义样式”。
- 实例提供 `query`、`checkScene`、`bind`、`jump`、`receive`、`on`。建议在 `App.onLaunch` 中先用 `Taro.canIUse('createSceneActivityContext')` 检查，再创建一次并注册监听。
- 调用顺序：先 `checkScene`；非侧边栏场景执行 `bind`，成功后才能 `jump`；侧边栏场景执行 `receive`。
- `21001` / `21011` 表示活动配置不符合前置要求；未 `bind` 直接 `jump` 会返回 `21041`；错误场景调用 `receive` 会返回 `21021`。
- `bind` 返回 `mainTitle`、`subTitle`、`imageUrl`、`leftButtonText`、`rightButtonText` 和 `extra`；`on` 回调包含 `eventType`、`data.welfareId`，可监听 `bind`、`receive`，基础库 3.32.0 起还支持 `autoReceive`、`toUse`。
- 开发者工具不支持调试，必须真机验证。

## Taro 代码示例

```ts
const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== 'undefined' ? tt : undefined

const activityContext = ttRuntime?.createSceneActivityContext?.()

activityContext?.on(({ eventType, data }) => {
  console.log('scene activity event', eventType, data?.welfareId)
})

export function bindSceneActivity() {
  if (!activityContext?.checkScene({ scene: 'bind' })) return

  activityContext.bind({
    activityId: '',
    success: (result) => console.log('bind success', result),
    fail: (error) => console.error('bind fail', error),
  })
}

export function receiveSceneActivity() {
  if (!activityContext?.checkScene({ scene: 'receive' })) return

  activityContext.receive({
    success: (result) => console.log('receive success', result),
    fail: (error) => console.error('receive fail', error),
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
