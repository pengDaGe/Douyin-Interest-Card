# tt.VideoContext.seek

视频点播。

## 能力信息

- 调用入口：`tt.VideoContext.seek`
- 调用形式：同步
- 能力分类：`media/video/video-context`
- 最低基础库：`1.18.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/video-context/video-context-seek

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `position` | number | 是 | - | 1.18.0 | 跳转到指定位置，单位为秒 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/pg_tt-create-video-context&codes_select=ttml,ttss,js)

先通过 `Taro.createVideoContext(componentId)` 取得 `VideoContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  position: number
  [key: string]: unknown
}

type VideoContextInstance = {
  seek: (options: CapabilityOptions) => unknown
}

export function callVideoContextSeek(
  instance: VideoContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.seek({
    ...options,
  })
  console.log('tt.VideoContext.seek return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
