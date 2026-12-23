# tt.getImageInfo

获取图片信息。

## 能力信息

- 原生 API：`tt.getImageInfo`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.getImageInfo`
- 能力分类：`media/picture`
- 最低基础库：`1.10.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-get-image-info

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.getImageInfo(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 是 | - | 1.10.0 | 图片路径，可以是相对路径、临时文件路径或存储文件路径，如果是网络图片请参考 获取网络图片信息 ，可通过 tt.chooseImage 获取相册或相机拍摄的图片路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.10.0 | 无 |
| `res.path` | string | 未标注 | - | 1.10.0 | 返回图片的本地路径，若为网络图片则该 API 首先会下载图片再返回下载到本地后的临时路径 |
| `res.type` | string | 未标注 | - | 1.10.0 | 图片格式 |
| `res.width` | number | 未标注 | - | 1.10.0 | 图片宽度，单位 px |
| `res.height` | number | 未标注 | - | 1.10.0 | 图片高度，单位 px |
| `res.orientation` | FieldType=12 | 未标注 | - | 2.29.0 | 拍照时设备方向，合法值参考 orientation 的合法值 。orientation 的介绍请参考 链接 |
| `res.errMsg` | string | 未标注 | - | 2.29.0 | "getImageInfo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.10.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.10.0 | "getImageInfo:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110499 | params src is require | src 数组为空 | - |
| 110404 | sandbox is nil | 沙盒为空 | - |
| 110403 | permission denied, read {filePath} | 传入了非法路径 | - |
| 110401 | no such file or directory {filePath} | 传入了不存在的路径 | - |
| 110402 | decode image fail | 传入的路径非图片 | - |
| 110491 | Internal error: Failed to get image info.internal error | 获取图片信息兜底异常内部兜底异常 | - |
| 110405 | download image fail | 图片下载失败 | - |

## Taro 代码示例

`src` 使用业务数据中的图片地址或图片选择能力返回的本地路径。

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function ImageInfoDemo({ src }: { src: string }) {
  useCardTaro((taro) => {
    void taro.getImageInfo({ src })
      .then((result) => console.log('getImageInfo success', result))
      .catch((error) => console.error('getImageInfo fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
