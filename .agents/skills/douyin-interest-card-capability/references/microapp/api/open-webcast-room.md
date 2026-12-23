# tt.openWebcastRoom

"直播间
提供从小程序跳转到直播间的能力。仅支持抖音和抖音 Lite 应用。"

## 能力信息

- 调用入口：`tt.openWebcastRoom`
- 调用形式：异步
- 能力分类：`live`
- 最低基础库：`2.53.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/live/open-webcast-room

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `awemeId` | string | 是 | -- | 2.53.0 | 用户的抖音号 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  awemeId: string
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openWebcastRoom: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenWebcastRoom(options: CapabilityOptions) {
  const result = taroRuntime.openWebcastRoom({
    ...options,
  })
  console.log('tt.openWebcastRoom return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
