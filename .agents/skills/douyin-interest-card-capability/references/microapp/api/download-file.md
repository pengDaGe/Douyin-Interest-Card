# tt.downloadFile

下载文件资源到本地。客户端直接发起一个 HTTPS GET 请求，返回文件的本地临时路径 (本地路径）。​

## 能力信息

- 调用入口：`tt.downloadFile`
- 调用形式：异步
- 能力分类：`network/http`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/tt-download-file

## 使用前检查

- 使用限制：基础库 2.42.0 开始，单次下载允许的最大文件为 200MB，此前版本下载最大上限为 50MB。
网络相关的 API 在使用前需要配置域名白名单。请参考 网络请求 。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `header` | object | 否 | - | 1.0.0 | HTTP 请求的 header，详情见 header 说明 |
| `filePath` | string | 否 | - | 2.42.0 | 指定文件下载后存储的路径 (本地路径)，如果不传下载后的文件会存储到一个临时文件​ |
| `timeout` | number | 否 | - | 2.42.0 | 指的是连接和获取数据的超时时间，单位为毫秒​ |
| `url` | string | 是 | - | 1.0.0 | 下载资源的 url |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `DownloadTask` | object | 未标注 | - | 1.0.0 | DownloadTask |

## 返回实例：`DownloadTask`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `abort` | 中断下载任务 | 1.0.0 | [原子能力说明](download-task-abort.md) |
| `offProgressUpdate` | 取消监听下载进度变化事件 | 1.0.0 | [原子能力说明](download-task-off-progress-update.md) |
| `onProgressUpdate` | 监听下载进度变化事件 | 1.0.0 | [原子能力说明](download-task-on-progress-update.md) |

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.tempFilePath` | string | 未标注 | - | 1.0.0 | 临时文件路径 (本地路径)。只在没传入 filePath 指定文件存储路径时返回​ |
| `res.filePath` | string | 未标注 | - | 2.42.0 | 用户文件路径 (本地路径)。只有传入 filePath 时会返回，跟传入的 filePath 一致 |
| `res.header` | object | 未标注 | - | 1.0.0 | 开发者服务器返回的 HTTP Response Header​ |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "downloadFile:ok" |
| `res.statusCode` | string | 未标注 | - | 1.0.0 | 开发者服务器返回的 HTTP 状态码 |
| `res.profile` | object | 未标注 | - | 2.42.0 | 网络请求过程中一些调试信息，详情见 Profile 类型说明 |
| `res.profile.domainLookupStart` | number | 未标注 | - | 2.42.0 | DNS 域名查询开始的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 fetchStart 值相等​ |
| `res.profile.domainLookupEnd` | number | 未标注 | - | 2.42.0 | DNS 域名查询完成的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 fetchStart 值相等​ |
| `res.profile.connectStart` | number | 未标注 | - | 2.42.0 | HTTP（TCP） 开始建立连接的时间，如果是持久连接，则与 fetchStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接开始的时间​ |
| `res.profile.connectEnd` | number | 未标注 | - | 2.42.0 | HTTP（TCP） 完成建立连接的时间（完成握手），如果是持久连接，则与 fetchStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接完成的时间。注意这里握手结束，包括安全连接建立完成、SOCKS 授权通过​ |
| `res.profile.sslConnectionStart` | number | 未标注 | - | 2.42.0 | SSL 建立连接的时间，如果不是安全连接，则值为 0​ |
| `res.profile.sslConnectionEnd` | number | 未标注 | - | 2.42.0 | SSL 建立完成的时间，如果不是安全连接，则值为 0​ |
| `res.profile.requestStart` | number | 未标注 | - | 2.42.0 | HTTP 请求读取真实文档开始的时间（完成建立连接），包括从本地读取缓存。连接错误重连时，这里显示的也是新建立连接的时间​ |
| `res.profile.requestEnd` | number | 未标注 | - | 2.42.0 | HTTP 请求读取真实文档结束的时间​ |
| `res.profile.rtt` | number | 未标注 | - | 2.42.0 | 当次请求连接过程中实时 rtt​ |
| `res.profile.estimateNetType` | string | 未标注 | - | 2.42.0 | 评估的网络状态 unknown, offline, slow 2g, 2g, 3g, 4g, last/0, 1, 2, 3, 4, 5, 6​ |
| `res.profile.throughputKbps` | number | 未标注 | - | 2.42.0 | 当前网络的实际下载 kbps​ |
| `res.profile.port` | number | 未标注 | - | 2.42.0 | 当前请求的端口​ |
| `res.profile.socketReused` | boolean | 未标注 | - | 2.42.0 | 是否复用连接​ |
| `res.profile.sentBytesCount` | number | 未标注 | - | 2.42.0 | 发送的字节数 |
| `res.profile.receivedBytesCount` | number | 未标注 | - | 2.42.0 | 收到的字节数​ |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "downloadFile:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 121599 | url use invalid protocol, url == %s, url support protocol is %s | url协议无效 | - |
| 121599 | url is invalid, url == %s | url不合法 | - |
| 121591 | network error:%s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 121501 | url not in domain list, url == %s | url域名不在download域名列表中 | - |
| 121502 | no such file or directory, '%s' | 文件不存在 | - |
| 121530 | user dir saved file size limit exceeded | user目录超出限制 | - |
| 121521 | file size exceeds 200MB | 下载文件超出限制 | - |
| 121520 | request time out | 请求超时 | - |
| 121503 | file path permission denied, open '%s' | 文件路径没有写权限 | - |
| 121507 | %s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 121508 | destination path has error | 目标路经有误 | - |
| 121585 | network unavailable | 用户无网 | - |
| 121585 | network unavailable | 用户无网或抖音没有网络权限 | - |
| 121522 | download file abort | 主动中断请求 | - |
| 121523 | network changed | 用户网络波动 | - |
| 121524 | dns error | 用户网络波动 | - |
| 121525 | ssl error | 用户网络波动 | - |
| 121526 | connection error | 用户网络波动 | - |
| 121527 | interrupted | 用户网络波动 | - |
| 121528 | certificate error | url证书错误 | - |
| 121529 | url error | url无效 | - |
| 121594 | app in background | 小程序已进入后台 | - |
| 121592 | %s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 121503 | request:fail abort | 主动中断 | - |

## 使用限制

- 当前工程统一使用 `Network.downloadFile`，不要直接调用 Taro / tt 的下载接口。
- 下载普通服务文件时传 `url`；下载抖音云 TOS 文件时不要传 `url`，只传 TOS 的 `filePath`。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/network/http/tt-download-file&prevLink=)

```ts
import { Network } from '@/network'

export async function downloadFromServer() {
  try {
    const result = await Network.downloadFile({
      url: 'https://example.com/file.png',
    })
    console.log('downloadFile success', result.tempFilePath)
    return result
  } catch (error) {
    console.error('downloadFile fail', error)
    throw error
  }
}

export function downloadFromTos() {
  return Network.downloadFile({
    filePath: 'dir/image.png',
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
