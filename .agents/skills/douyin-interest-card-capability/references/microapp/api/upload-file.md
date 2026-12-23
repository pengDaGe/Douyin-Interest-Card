# tt.uploadFile

将本地资源上传到服务器。客户端发起一个 HTTPS POST 请求，其中 content-type 为 multipart/form-data。网络相关的 API 在使用前需要配置域名白名单。请参考 网络请求 。

## 能力信息

- 调用入口：`tt.uploadFile`
- 调用形式：异步
- 能力分类：`network/http`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/tt-upload-file

## 使用前检查

- 使用限制：Tip：目前 tt.uploadFile 暂不支持多文件上传，一次只能上传一个文件；

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `header` | object | 否 | - | 1.0.0 | HTTP 请求的 header，详情见 header 说明 |
| `formData` | object | 否 | - | 1.0.0 | 请求额外参数 |
| `timeout` | number | 否 | - | 1.0.0 | 超时时间，单位为毫秒 |
| `url` | string | 是 | - | 1.0.0 | 开发者服务器地址 |
| `filePath` | string | 是 | - | 1.0.0 | 要上传文件资源的路径 (本地路径)，可通过 tt.chooseVideo 、 tt.chooseImage 、 tt.getSavedFileList 、 tt.saveFile 等API获取本地路径 |
| `name` | string | 是 | - | 1.0.0 | HTTP 请求的文件名 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `UploadTask` | object | 未标注 | - | 1.0.0 | UploadTask |

## 返回实例：`UploadTask`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `abort` | 中断上传任务 | 1.0.0 | [原子能力说明](upload-task-abort.md) |
| `offProgressUpdate` | 取消监听上传进度变化事件 | 1.0.0 | [原子能力说明](upload-task-off-progress-update.md) |
| `onProgressUpdate` | 监听上传进度变化事件 | 1.0.0 | [原子能力说明](upload-task-on-progress-update.md) |

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "uploadFile:ok" |
| `res.statusCode` | number | 未标注 | - | 1.0.0 | 返回 HTTP 状态码 |
| `res.profile` | object | 未标注 | - | 1.0.0 | 网络请求过程中一些调试信息，详情见 Profile 类型说明 |
| `res.profile.domainLookupStart` | number | 未标注 | - | 1.0.0 | DNS 域名查询开始的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 fetchStart 值相等 |
| `res.profile.domainLookupEnd` | number | 未标注 | - | 1.0.0 | DNS 域名查询完成的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 fetchStart 值相等 |
| `res.profile.connectStart` | number | 未标注 | - | 1.0.0 | HTTP（TCP） 开始建立连接的时间，如果是持久连接，则与 fetchStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接开始的时间 |
| `res.profile.connectEnd` | number | 未标注 | - | 1.0.0 | HTTP（TCP） 完成建立连接的时间（完成握手），如果是持久连接，则与 fetchStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接完成的时间。注意这里握手结束，包括安全连接建立完成、SOCKS 授权通过 |
| `res.profile.sslConnectionStart` | number | 未标注 | - | 1.0.0 | SSL 建立连接的时间，如果不是安全连接，则值为 0 |
| `res.profile.sslConnectionEnd` | number | 未标注 | - | 1.0.0 | SSL 建立完成的时间，如果不是安全连接，则值为 0 |
| `res.profile.requestStart` | number | 未标注 | - | 1.0.0 | HTTP 请求读取真实文档开始的时间（完成建立连接），包括从本地读取缓存。连接错误重连时，这里显示的也是新建立连接的时间 |
| `res.profile.requestEnd` | number | 未标注 | - | 1.0.0 | HTTP 请求读取真实文档结束的时间 |
| `res.profile.rtt` | number | 未标注 | - | 1.0.0 | 当次请求连接过程中实时 rtt |
| `res.profile.estimateNetType` | string | 未标注 | - | 1.0.0 | 评估的网络状态 unknown, offline, slow 2g, 2g, 3g, 4g, last/0, 1, 2, 3, 4, 5, 6 |
| `res.profile.throughputKbps` | number | 未标注 | - | 1.0.0 | 当前网络的实际下载 kbps |
| `res.profile.port` | number | 未标注 | - | 1.0.0 | 当前请求的端口 |
| `res.profile.socketReused` | boolean | 未标注 | - | 1.0.0 | 是否复用连接 |
| `res.profile.sentBytesCount` | number | 未标注 | - | 1.0.0 | 发送的字节数 |
| `res.profile.receivedBytesCount` | number | 未标注 | - | 1.0.0 | 收到的字节数 |
| `res.data` | string \| object \| arraybuffer | 未标注 | - | 1.0.0 | 返回数据 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "uploadFile:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 121999 | url use invalid protocol, url == %s, url support protocol is %s | url协议无效 | - |
| 121999 | url is invalid, url == %s | url不合法 | - |
| 121901 | url not in domain list, url == %s | url域名不在upload域名列表中 | - |
| 121902 | no file exist, filePath == %s | 文件不存在 | - |
| 121985 | network unavailable | 用户无网 | - |
| 121985 | network unavailable | 用户无网或抖音没有网络权限 | - |
| 121923 | network changed | 用户网络波动 | - |
| 121924 | dns error | 用户网络波动 | - |
| 121925 | ssl error | 用户网络波动 | - |
| 121926 | connection error | 用户网络波动 | - |
| 121927 | interrupted | 用户网络波动 | - |
| 121928 | certificate error | url证书错误 | - |
| 121929 | url error | url无效 | - |
| 121991 | network error:%s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 121920 | request time out | 请求超时 | - |
| 121905 | upload file abort | 主动中断请求 | - |
| 121906 | file path permission denied, open '%s' | 文件路径没有读权限 | - |
| 121992 | %s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 121994 | app in background | 小程序已进入后台 | - |

## 使用限制

- 业务文件 TOS 按 DEV、PROD 分别判断。仅当目标环境为 `Ready`（含共享老桶）且宿主支持时，才可生成托管上传代码。`NotOpened` 时不生成或推荐托管上传，也不通过预览代理或其他 API 绕过限制。
- 状态未知时先查询目标环境的 TOS 可用性，仍不明确时请用户确认。不要根据文件入口是否可见或预览是否成功推断。
- 当前工程统一使用 `Network.uploadFile`，不要直接调用 Taro / tt 的上传接口。
- 上传抖音云 TOS 时省略 `url`、`name`，传真实本地 `filePath` 和非空字符串 `fileName`；SDK 将 `fileName` 映射为 `cloudPath`。宿主不支持云上传时报告不支持，不以 `callContainer` 可用推定上传可用。
- 预览使用 `dev-tos` 时按 DEV 状态判断。使用沙箱代理时，文件暂存到 `/workspace/tmp/<fileName>`。缺少、空白或非字符串 `fileName` 在上传前失败。`name` 是 multipart 字段名，不能替代 `fileName`。
- 省略 `url`、传入空字符串或相对路径都走托管上传。自建上传接口使用完整 HTTP(S) URL、`filePath`、`name`，仍受服务域限制。上传成功只表示文件已存储。如需后续业务处理，另用项目 `Network.request` 并检查业务结果。
- H5 若遇到 service worker 拦截 blob，使用项目已有工具把原始 `File` 放入 `FormData`。

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-upload-file)

```ts
import { Network } from '@/network'

export async function uploadToServer(filePath: string) {
  try {
    const result = await Network.uploadFile({
      url: 'https://example.com/upload',
      filePath,
      name: 'file',
    })
    console.log('uploadFile success', result)
    return result
  } catch (error) {
    console.error('uploadFile fail', error)
    throw error
  }
}

// 仅限目标环境 TOS 为 Ready 且宿主支持托管上传时使用。
export function uploadToTos(filePath: string) {
  return Network.uploadFile({
    filePath,
    fileName: 'dir/image.png',
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
