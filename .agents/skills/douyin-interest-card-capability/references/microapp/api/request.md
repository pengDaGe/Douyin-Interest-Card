# tt.request

发起 HTTPS 网络请求。网络相关的 API 在使用前需要配置域名白名单。请参考 网络请求 。

## 能力信息

- 调用入口：`tt.request`
- 调用形式：异步
- 能力分类：`network/http`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/tt-request

## 使用前检查

- 使用限制：线上版本只支持 HTTPS 协议的请求，测试版同时支持 HTTP 和 HTTPS 协议，请注意提审版本中的协议配置；

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `header` | object | 否 | - | 1.0.0 | HTTP 请求的 header，详情见 header 说明 |
| `data` | object \| arraybuffer \| array | 否 | - | 1.0.0 | 请求的参数，详情见 data 说明 |
| `method` | string | 否 | GET | 1.0.0 | 网络请求方法，详情见 method 的合法值 |
| `url` | string | 是 | - | 1.0.0 | 请求地址 |
| `timeout` | number | 否 | - | 2.31.0 | 超时时间，单位为毫秒（最大值 60000ms） |
| `enableCache` | boolean | 否 | false | 2.31.0 | 开启 cache |
| `dataType` | string | 否 | json | 1.0.0 | 期望返回的数据格式，支持 json、string |
| `responseType` | string | 否 | text | 1.0.0 | 期望响应的数据类型，支持 text 或 arraybuffer |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `RequestTask` | object | 未标注 | - | 1.0.0 | RequestTask |

## 返回实例：`RequestTask`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `abort` | 中断请求任务 | 1.0.0 | [原子能力说明](request-task-abort.md) |

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "request:ok" |
| `res.statusCode` | number | 未标注 | - | 1.0.0 | 返回的 HTTP 状态码 |
| `res.profile` | object | 未标注 | - | 2.31.0 | 网络请求过程中一些调试信息，详情见 Profile 类型说明 |
| `res.profile.domainLookupStart` | number | 未标注 | - | 2.31.0 | DNS 域名查询开始的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 requestStart 值相等 |
| `res.profile.domainLookupEnd` | number | 未标注 | - | 2.31.0 | DNS 域名查询完成的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 requestStart 值相等 |
| `res.profile.connectStart` | number | 未标注 | - | 2.31.0 | HTTP（TCP） 开始建立连接的时间，如果是持久连接，则与 requestStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接开始的时间 |
| `res.profile.connectEnd` | number | 未标注 | - | 2.31.0 | HTTP（TCP） 完成建立连接的时间（完成握手），如果是持久连接，则与 requestStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接完成的时间。注意这里握手结束，包括安全连接建立完成、SOCKS 授权通过 |
| `res.profile.sslConnectionStart` | number | 未标注 | - | 2.31.0 | SSL 建立连接的时间，如果不是安全连接，则值为 0 |
| `res.profile.sslConnectionEnd` | number | 未标注 | - | 2.31.0 | SSL 建立完成的时间，如果不是安全连接，则值为 0 |
| `res.profile.requestStart` | number | 未标注 | - | 2.31.0 | HTTP 请求读取真实文档开始的时间（完成建立连接），包括从本地读取缓存。连接错误重连时，这里显示的也是新建立连接的时间 |
| `res.profile.requestEnd` | number | 未标注 | - | 2.31.0 | HTTP 请求读取真实文档结束的时间 |
| `res.profile.rtt` | number | 未标注 | - | 2.31.0 | 当次请求连接过程中实时 rtt |
| `res.profile.estimateNetType` | string | 未标注 | - | 2.31.0 | 评估的网络状态 unknown, offline, slow 2g, 2g, 3g, 4g, last/0, 1, 2, 3, 4, 5, 6 |
| `res.profile.throughputKbps` | number | 未标注 | - | 2.31.0 | 当前网络的实际下载 kbps |
| `res.profile.port` | number | 未标注 | - | 2.31.0 | 当前请求的端口 |
| `res.profile.socketReused` | boolean | 未标注 | - | 2.31.0 | 是否复用连接 |
| `res.profile.sentBytesCount` | number | 未标注 | - | 2.31.0 | 发送的字节数 |
| `res.profile.receivedBytesCount` | number | 未标注 | - | 2.31.0 | 收到的字节数 |
| `res.data` | string \| object \| arraybuffer | 未标注 | - | 1.0.0 | 返回的数据，类型取决于 dataType 和 responseType 参数 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "request:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 100094 | app in background | 小程序已进入后台 | - |
| 100085 | network unavailable | 用户无网 | - |
| 100085 | network unavailable | 用户无网或抖音没有网络权限 | - |
| 100099 | method is invalid | 方法错误 | - |
| 100099 | url use invalid protocol, url == %s, url support protocol is %s | url协议无效 | - |
| 100099 | url is invalid, url == %s | url不合法 | - |
| 100001 | url not in domain list, url == %s | url域名不在request域名列表中 | - |
| 100003 | abort | 主动中断请求 | - |
| 100002 | invoke permission denied | 非内部小程序不能主动切换ttnet | - |
| 100020 | request time out | 请求超时 | - |
| 100021 | native buffer exceed size limit | 请求数据超出限制 | - |
| 100023 | network changed | 用户网络波动 | - |
| 100024 | dns error | 用户网络波动 | - |
| 100025 | ssl error | 用户网络波动 | - |
| 100026 | connection error | 用户网络波动 | - |
| 100027 | interrupted | 用户网络波动 | - |
| 100028 | certificate error | url证书错误 | - |
| 100029 | url error | url无效 | - |
| 100091 | server error : %s | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 100091 | response data convert to UTF8 fail | 请求内容无法被转换为UTF8字符 | - |
| 100091 | response data error, | 返回的类型不是二进制数据 | - |

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-request&codes_select=ttml,ttss,js)

当前工程通过 `Network.request` 调用该能力；`timeout` 最大为 `60000`。

```tsx
import { Network } from '@/network';

export async function requestDemo() {
  try {
    const response = await Network.request({
      url: 'https://microapp.bytedance.com/miniprogram-demo/invoke/tma_demo_request/',
      method: 'POST',
      data: { name: 'bytedance' },
      header: { 'content-type': 'application/json' },
      dataType: 'json',
      responseType: 'text',
      timeout: 60000,
    });
    console.log('request success', response.data);
    return response.data;
  } catch (error) {
    console.error('request fail', error);
    throw error;
  }
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
