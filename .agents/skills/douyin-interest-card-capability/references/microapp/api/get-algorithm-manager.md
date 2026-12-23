# tt.getAlgorithmManager

获取AI/AR算法管理器

## 能力信息

- 调用入口：`tt.getAlgorithmManager`
- 调用形式：异步
- 能力分类：`ai-ar/algorithm-manageralgorithm-manager`
- 最低基础库：`2.18.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ai-ar/algorithm-manageralgorithm-manager/algorithm-managerget-algorithm-manager

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `width` | number | 是 | - | 2.18.0 | 输入图像的宽度 |
| `height` | number | 是 | - | 2.18.0 | 输入图像的高度 |
| `useSyncMode` | boolean | 是 | - | 2.18.0 | 是否使用同步模式 |
| `requirements` | enum | 是 | - | 2.18.0 | 需要开启的算法类型，详情见 requirements 的合法值 |

## 返回值

返回 `AlgorithmManager` 实例。实例属性和方法见下方说明。

## 返回实例：`AlgorithmManager`

### 实例方法

| 方法 | 说明 |
| --- | --- |
| `doExecute` | 对输入的图像进行算法处理，获取所需算法结果数据 |

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  width: number
  height: number
  useSyncMode: boolean
  requirements: "[&apos;skeleton&apos;]" | "[&apos;face106&apos;]" | "[&apos;nail&apos;]" | "[&apos;foot&apos;]" | "[&apos;trackingAr&apos;]"
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getAlgorithmManager: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetAlgorithmManager(options: CapabilityOptions) {
  const result = taroRuntime.getAlgorithmManager({
    ...options,
    success: (value) => {
      console.log('tt.getAlgorithmManager success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getAlgorithmManager fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getAlgorithmManager return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
