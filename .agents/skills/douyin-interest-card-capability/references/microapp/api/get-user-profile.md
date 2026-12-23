# tt.getUserProfile

获取用户的基本信息,只可在 tap 事件回调中调用,每次调用都会弹出授权提示窗,若用户同意,则会返回用户的真实数据。

## 能力信息

- 调用入口：`tt.getUserProfile`
- 调用形式：异步
- 能力分类：`open-interface/user-information`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/user-information/tt-get-user-profile

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `force` | boolean | 否 | false | 2.54.0 | 当宿主未登录时，是否强制拉起登录框 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.30.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.30.0 | "getUserProfile:ok" |
| `res.userInfo` | object | 未标注 | - | 2.30.0 | 用户信息 |
| `res.userInfo.avatarUrl` | string | 未标注 | - | 2.30.0 | 用户头像 |
| `res.userInfo.nickName` | string | 未标注 | - | 2.30.0 | 用户昵称 |
| `res.userInfo.gender` | number | 未标注 | - | 2.30.0 | 用户性别，0: 未知；1:男性；2:女性 |
| `res.userInfo.city` | string | 未标注 | - | 2.30.0 | 用户城市 |
| `res.userInfo.province` | string | 未标注 | - | 2.30.0 | 用户省份 |
| `res.userInfo.country` | string | 未标注 | - | 2.30.0 | 用户国家 |
| `res.userInfo.language` | string | 未标注 | - | 2.30.0 | 用户语言，目前为空 |
| `res.rawData` | string | 未标注 | - | 2.30.0 | userInfo 的 JSON 字符串形式 |
| `res.signature` | string | 未标注 | - | 2.30.0 | 用于校验用户信息是否被篡改，请参考 文档 |
| `res.encryptedData` | string | 未标注 | - | 2.30.0 | 已加密用户数据，不包含 openId、unionId，如需解密数据请参考 文档 |
| `res.iv` | string | 未标注 | - | 2.30.0 | 加密算法参数 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.30.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.30.0 | "getUserProfile:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 111690 | getUserProfile:fail auth deny | 拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 111601 | getUserProfile:fail must be invoked by user tap gesture | 没在点击事件回调中调用 | 在点击事件中调用 |
| 111696 | getUserProfile:fail not login | 用户未登录 | 用户未登录，可通过调用 tt.login 帮助用户登录 |
| 111698 | getUserProfile:fail invalid session | 获取平台登录 session 失败 | 通过 tt.checkSession 确认session存在再进行相关操作 |
| 111685 | getUserProfile:fail network unavailable | 用户错误 | 用户网络不佳，若此错误频繁出现建议加入超时重试逻辑 |
| 111679 | getUserProfile:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 111691 | getUserProfile:fail Internal error: xxx | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 111680 | getUserProfile:fail privacy permission is not authorized | 隐私协议未授权 | 用户未授权隐私协议，请引导用户按需授权 |

## 使用限制

- `getUserProfile` 必须在用户点击事件的同步调用栈中直接调用。只能放在 `Button` 等元素的 `onClick` / `onTap` 回调里同步触发，不能在页面加载、`useEffect`、定时器或 `await` 之后调用。
- 点击回调中如果先调用其他 API，再在其成功、失败回调或 Promise `.then` 中调用 `getUserProfile`，也会因脱离用户手势同步栈而失败。需要前置请求时，应先同步调用 `getUserProfile`，再处理后续逻辑。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/open-interface/user-information/tt-get-user-profile)

```tsx
import Taro from '@tarojs/taro'
import { Button } from '@/components/ui/button'

type CapabilityOptions = {
  force?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
}

type DouyinTaroRuntime = typeof Taro & {
  getUserProfile: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function UserProfileButton() {
  const handleClick = () => {
    // 必须在点击回调的同步调用栈中直接调用；此前不要 await，也不要套进其他回调。
    taroRuntime.getUserProfile({
      success: (result) => {
        console.log('tt.getUserProfile success', result)
      },
      fail: (error) => {
        console.error('tt.getUserProfile fail', error)
      },
    })
  }

  return <Button onClick={handleClick}>获取用户资料</Button>
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
