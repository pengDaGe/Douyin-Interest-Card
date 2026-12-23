# button-addShortcut

通过 Button 将小程序快捷方式添加到桌面。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="addShortcut"`
- 能力分类：`open-capacity`
- 最低基础库：`2.92.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-add-shortcut

## 使用前检查

- 前置条件：小程序已上线，并在小程序控制台申请添加到桌面能力。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | addShortcut | 2.92.0 | 固定为 addShortcut。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onAddShortcut` | function/event | 否 | - | 2.92.0 | 添加快捷方式结果事件；event.detail 包含 errMsg 和 errNo，errNo 为 0 时成功。 |

## 错误码

无公开错误码元数据。

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function AddShortcutButton() {
  const handleResult = (event: OpenTypeEvent) => {
    if (event.detail?.errNo) {
      console.error('添加到桌面失败', event.detail)
      return
    }
    console.log('添加到桌面成功', event.detail)
  }

  return (
    <Button openType='addShortcut' onAddShortcut={handleResult}>
      添加到桌面
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
