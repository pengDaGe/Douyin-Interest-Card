# tt.RecorderManager.resume

继续录音。在调用暂停录音之后，可以调用 resume 继续录音，继续录音的内容会拼接到上一次暂停录音之后。

## 能力信息

- 调用入口：`tt.RecorderManager.resume`
- 调用形式：同步
- 能力分类：`media/record/recorder-manager`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/record/recorder-manager/recorder-manager-resume

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.91&sdk_version=1.0.0.57&entry=pages/API/recorder-manager-resume&codes_select=js,ttml,ttss)

先通过 `Taro.getRecorderManager()` 取得 `RecorderManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type RecorderManagerInstance = { resume: (...args: unknown[]) => unknown }

export function callRecorderManagerResume(
  instance: RecorderManagerInstance,
  ...args: unknown[]
) {
  const result = instance.resume(...args)
  console.log('tt.RecorderManager.resume result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
