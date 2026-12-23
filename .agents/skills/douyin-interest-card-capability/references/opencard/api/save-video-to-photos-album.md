# tt.saveVideoToPhotosAlbum

保存视频到系统相册。

## 能力信息

- 原生 API：`tt.saveVideoToPhotosAlbum`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.saveVideoToPhotosAlbum`
- 能力分类：`media/video`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-save-video-to-photos-album

## 使用前检查

- 使用限制：该 API 需要用户授权方可调用，详细信息可参考 用户授权 。

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.saveVideoToPhotosAlbum(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 1.0.0 | 视频文件路径。 不支持网络地址 ， 网络资源需要先通过 tt.downloadFile 下载。可通过 tt.chooseVideo 获取相册或相机拍摄的视频文件路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "saveVideoToPhotosAlbum:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "saveVideoToPhotosAlbum:fail" + 错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119890 | saveVideoToPhotosAlbum:fail auth deny | 用户拒绝 | - |
| 119802 | saveVideoToPhotosAlbum:fail can't support this video format | 非视频类型 | 检查文件路径是否为视频资源 |
| 119889 | saveVideoToPhotosAlbum:fail system auth deny | 用户拒绝授权系统权限 | 用户未授予系统权限，请引导用户按需授权 |
| 119899 | saveVideoToPhotosAlbum:fail params filePath is required | filePath为空 | 检查filePath入参 |
| 119892 | saveVideoToPhotosAlbum:fail native exception | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 119801 | saveVideoToPhotosAlbum:fail no such file or directory xxx | 文件或目录不存在 | 检查文件/文件夹路径 |
| 119895 | cancel | 用户取消 | - |
| 119880 | saveVideoToPhotosAlbum:fail privacy permission is not authorized | 隐私协议未授权 | 用户未授权隐私协议，请引导用户按需授权 |
| 119879 | saveVideoToPhotosAlbum:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 119803 | saveVideoToPhotosAlbum:fail permission denied, read xxx | 无读权限 | 检查文件/文件夹路径 |

## Taro 代码示例

`filePath` 使用下载或视频选择能力返回的真实本地路径，并由用户点击触发保存。

```tsx
import { useRef } from 'react';
import { Button } from '@tarojs/components';
import { useCardTaro } from '@tarojs/taro';

export default function SaveVideoDemo({ filePath }: { filePath: string }) {
  const taroRef = useRef<openCardTaro>();
  useCardTaro((taro) => { taroRef.current = taro; });

  const saveVideo = async () => {
    try {
      const result = await taroRef.current?.saveVideoToPhotosAlbum({ filePath });
      console.log('saveVideoToPhotosAlbum success', result);
    } catch (error) {
      console.error('saveVideoToPhotosAlbum fail', error);
    }
  };

  return <Button onClick={() => void saveVideo()}>保存视频</Button>;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
