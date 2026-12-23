# ad

广告组件。请按照 流量主 进行接入。

## 能力信息

- 原生标签：`<ad>`
- 能力分类：`open-capacity`
- 最低基础库：`1.19.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/ad

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unit-id` | string | 是 | - | 1.19.0 | 广告位 id，必填。需要预先在「小程序管理后台 > 流量主模块」配置生成。 |
| `ad-intervals` | number | 否 | - | 1.32.1 | 广告自动刷新的间隔时间，只对 banner 型广告生效。单位为秒，参数值必须大于等于 30（该参数不传入时 banner 广告不会自动刷新） |
| `fixed` | boolean | 否 | - | 1.34.0 | 广告是否在屏幕中固定展示 |
| `type` | enum | 否 | banner | 1.41.0 | 广告的类型，详见 type 的合法值 |
| `scale` | number | 否 | 100 | 1.41.0 | 广告的缩放比例，100 为标准尺寸 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindload` | function/event | 否 | - | 1.19.0 | 广告加载成功的回调方法 |
| `binderror` | function/event | 否 | - | 1.26.2 | 广告加载失败的回调方法，具体的错误信息可以参考 广告错误码说明 |
| `bindclose` | function/event | 否 | - | 1.31.0 | 广告关闭的回调方法 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 162102 | The adUnitId is empty | adUnitId为空，传入正确的adUnitId | - |
| 162102 | The adUnitId is closed | adUnitId已关闭，请检查是否已关闭adUnitId | - |
| 162102 | The adUnitId is prohibit | adUnitId被封禁，oncall处理 | - |
| 162103 | request ad failed:%s, serverCode=%ld | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 162101 | invalid template size | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 162107 | Host app does not support csj banner ad | 宿主未支持该广告类型 | - |
| 162104 | The banner advertisement for current adUnitId doesn't exist | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 162102 | The adUnitId is invalid | adUnitId非法 | - |

## Taro 代码示例

```tsx
import { Ad } from '@tarojs/components'

type DemoProps = { unitId: string }

export default function AdDemo({ unitId }: DemoProps) {
  return <Ad unitId={unitId} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
