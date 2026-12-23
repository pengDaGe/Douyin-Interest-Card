# tt.createBytennEngineContext

提供小程序检查指定 App 是否安装的能力

## 能力信息

- 调用入口：`tt.createBytennEngineContext`
- 调用形式：同步
- 能力分类：`ai-ar/native-neural-network`
- 最低基础库：`2.29.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ai-ar/native-neural-network/create-bytenn-engine-context

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `modelName` | string | 是 | - | 2.29.0 | 需要加载的神经网络名称 |
| `engineConfig` | object | 否 | - | 2.29.0 | 加载网络的配置 |

## 返回值

返回 `BytennEngineContext` 实例。实例属性和方法见下方说明。

## 返回实例：`BytennEngineContext`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `load` | 加载配置好的神经网络引擎。 | 2.29.0 | [原子能力说明](bytenn-engine-context-load.md) |
| `onError` | 设置当前 context 的加载失败回调。 | unknown | - |
| `onLoad` | 设置当前 context 的加载成功回调。 | unknown | - |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  modelName: string
  engineConfig?: Record<string, unknown>
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  createBytennEngineContext: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateBytennEngineContext(options: CapabilityOptions) {
  const result = taroRuntime.createBytennEngineContext({
    ...options,
  })
  console.log('tt.createBytennEngineContext return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
