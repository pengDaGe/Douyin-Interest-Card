# tt.saveImageToPhotosAlbum

保存图片到系统相册。

## 能力信息

- 原生 API：`tt.saveImageToPhotosAlbum`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.saveImageToPhotosAlbum`
- 能力分类：`media/picture`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-save-image-to-photos-album

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.saveImageToPhotosAlbum(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 否 | - | 1.0.0 | 图片文件路径，可以是临时文件路径，如调用 tt.downloadFile 或 tt.compressImage 等 API 返回的路径。也可以是永久文件路径，不支持网络路径。其中安卓仅支持以下格式：image/jpeg", "image/png", "image/bmp", "image/gif", "image/webp。 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "saveImageToPhotosAlbum:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "saveImageToPhotosAlbum:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 112090 | saveImageToPhotosAlbum:fail auth deny | 拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 112089 | saveImageToPhotosAlbum:fail system auth deny | 用户拒绝授权系统权限 | 用户未授予系统权限，请引导用户按需授权 |
| 112002 | saveImageToPhotosAlbum:fail can't support this image format | 不支持的图片格式 | 检查格式 |
| 112099 | saveImageToPhotosAlbum:fail filePath is invalid | filePath为空 | 检查文件路径 |
| 112079 | saveImageToPhotosAlbum:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 112001 | saveImageToPhotosAlbum:fail no such file or directory ${ttFilePath} | 路径错误 | 检查文件/文件夹路径 |
| 112080 | saveImageToPhotosAlbum:fail privacy permission is not authorized | 隐私协议未授权 | 用户未授权隐私协议，请引导用户按需授权 |
| 112093 | saveImageToPhotosAlbum:fail unknown error xxx | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 112003 | saveImageToPhotosAlbum:fail permission denied, read xxx | 无读权限 | 检查文件/文件夹路径 |
| 112095 | cancel | 用户取消 | - |

## Taro 代码示例

`filePath` 使用下载或图片选择能力返回的真实本地路径，并由用户点击触发保存。

```tsx
import { useRef } from 'react';
import { Button } from '@tarojs/components';
import { useCardTaro } from '@tarojs/taro';

export default function SaveImageDemo({ filePath }: { filePath: string }) {
  const taroRef = useRef<openCardTaro>();
  useCardTaro((taro) => { taroRef.current = taro; });

  const saveImage = async () => {
    try {
      const result = await taroRef.current?.saveImageToPhotosAlbum({ filePath });
      console.log('saveImageToPhotosAlbum success', result);
    } catch (error) {
      console.error('saveImageToPhotosAlbum fail', error);
    }
  };

  return <Button onClick={() => void saveImage()}>保存图片</Button>;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
