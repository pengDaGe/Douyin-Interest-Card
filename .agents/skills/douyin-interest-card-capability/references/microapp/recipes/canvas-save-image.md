# Canvas V2 生成图片并保存到相册

适用于普通小程序和兴趣卡落地页（`microapp`）的抖音真机和工作台 PCSDK Web 模拟器。将纪念卡、海报或长图导出为 PNG，真机写入系统相册，模拟器触发浏览器下载。标准 Taro H5 项目使用浏览器的 Canvas 导出和下载能力。

Flow ID：`microapp-canvas-save-image`。先阅读 [Canvas 初始化流程](canvas-init.md) 和 Flow 索引中 `capability_ids` 对应的能力详情；下载图片或持久保存临时文件时，再读取相应的可选能力。

## 选择图片来源

| 图片来源 | 保存步骤 |
| --- | --- |
| Canvas V2 | 完成绘制 → `toDataURL('image/png')` 导出 → 去除 Data URI 前缀 → `writeFile` 按 base64 写入用户目录 → 保存相册 |
| 本地图片 | 确认文件可读后，直接保存相册 |
| 网络图片 | 通过工程网络封装下载，取得 `tempFilePath` 后保存相册 |

## Canvas V2 保存示例

`toDataURL` 适用于 Canvas V2，最低基础库为 1.78.0。Canvas V1 与 V2 使用各自的绘制和导出接口。

`canvas` 是通过 `Taro.createSelectorQuery()` 获取且已完成绘制的 V2 节点，`userDataPath` 取当前运行时的 `tt.env.USER_DATA_PATH`。如需保留「我的纪念卡」，传入 `registerCard`。记录持久化成功后返回，登记失败时抛出异常。使用照片、字体等素材时，等待资源加载和绘制完成后再调用。

```ts
import Taro from '@tarojs/taro'

type CanvasV2 = { toDataURL: (type: string) => string }

// 将回调结果转为 Promise，同时捕获 Taro 返回的 Promise 异常。
function invoke<T>(start: (
  success: (value: T) => void,
  fail: (error: unknown) => void,
) => unknown): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    try {
      const returned = start(resolve, reject)
      Promise.resolve(returned).catch(reject)
    } catch (error) {
      reject(error)
    }
  })
}

export async function exportAndSave(
  canvas: CanvasV2,
  userDataPath: string,
  registerCard?: (filePath: string) => void | Promise<void>,
) {
  const dataUrl = canvas.toDataURL('image/png')
  const prefix = 'data:image/png;base64,'
  if (!dataUrl.startsWith(prefix) || dataUrl.length === prefix.length) {
    throw new Error('Canvas 未生成有效 PNG')
  }
  if (!userDataPath) throw new Error('缺少用户目录')
  const filePath = `${userDataPath}/keepsake-${Date.now()}-${Math.random().toString(36).slice(2)}.png`
  const fs = Taro.getFileSystemManager()
  let written = false
  let keepFile = false
  try {
    await invoke((success, fail) => fs.writeFile({
      filePath, data: dataUrl.slice(prefix.length), encoding: 'base64', success, fail,
    }))
    written = true
    await invoke((success, fail) => Taro.saveImageToPhotosAlbum({ filePath, success, fail }))
    if (!registerCard) return

    try {
      await registerCard(filePath)
    } catch (error) {
      throw Object.assign(new Error('图片已保存，纪念卡登记失败'), { cause: error })
    }
    keepFile = true
    return filePath
  } finally {
    if (!keepFile) {
      await invoke((success, fail) => fs.unlink({ filePath, success, fail })).catch(error => {
        if (written) console.warn('清理导出图片失败', error)
      })
    }
  }
}
```

页面接入时：

1. 点击保存后设为处理中，等待 `exportAndSave(...)` 完成，期间禁用重复点击。
2. 在 `catch` 中显示失败原因和重试入口，在 `finally` 中恢复按钮并清理计时器。
3. 按环境显示「已保存到相册」或「图片已下载」。登记成功后再显示「已存入我的纪念卡」。

## 接入隐私授权

`onNeedPrivacyAuthorization` 监听函数的第一个参数是授权结果回调。React 页面用 `ref` 收集待处理的回调。多个隐私接口同时等待时，复用同一个弹窗，用户作出选择后处理队列中的所有请求。

```tsx
type PrivacyResult =
  | { event: 'agree'; buttonId: string }
  | { event: 'disagree' }
type PrivacyResolve = (result: PrivacyResult) => void
const pendingPrivacyResolves = useRef<PrivacyResolve[]>([])
const [privacyVisible, setPrivacyVisible] = useState(false)

useEffect(() => {
  Taro.onNeedPrivacyAuthorization((resolve) => {
    pendingPrivacyResolves.current.push(resolve)
    setPrivacyVisible(true)
  })
}, [])

function finishPrivacy(result: PrivacyResult) {
  const callbacks = pendingPrivacyResolves.current.splice(0)
  setPrivacyVisible(false)
  for (const resolve of callbacks) resolve(result)
}

<Button onClick={() => finishPrivacy({ event: 'disagree' })}>暂不授权</Button>
<Button id='privacy-agree' openType='agreePrivacyAuthorization'
  onAgreePrivacyAuthorization={() => finishPrivacy({
    event: 'agree', buttonId: 'privacy-agree',
  })}>阅读并同意</Button>
```

同意或拒绝后，原 `saveImageToPhotosAlbum` 调用才会继续成功或失败；保存入口仍需通过 `catch` / `finally` 恢复按钮并允许重试。

## 管理文件路径

- `writeFile` 已将图片写入用户目录，后续直接使用该路径。
- `saveFile` 将临时文件移入用户目录，原 `tempFilePath` 随即失效；等待完成后，使用返回的 `savedFilePath` 读取、登记或保存相册。
- 保存结束后清理本次导出的文件。登记成功的记录依赖该路径，需保留文件。失败重试时重新生成，已有业务记录中的文件可直接再次保存。

## 处理保存失败

根据 `saveImageToPhotosAlbum` 返回的错误码处理：

| 错误码或情况 | 处理方式 |
| --- | --- |
| `112001` / `112003` / `112099` | 检查路径和文件可读性；文件移动后使用新路径 |
| `112079` | 在平台隐私声明中补充图片保存能力 |
| `112080` | 完成小程序隐私授权后重试 |
| `112090` | 引导用户恢复小程序授权后重试 |
| `112089` | 引导用户恢复宿主的系统相册权限后重试 |
| 用户取消 | 恢复按钮，保留重新保存的入口 |

隐私声明、隐私授权与系统相册权限分别检查。需要用户在平台后台操作时，提供操作入口、配置内容和后续验证步骤。

## 验证保存结果

- **图片文件**：读回生成的 PNG，核对格式、尺寸以及照片、文字等内容。
- **保存操作**：执行首次保存、重复保存、拒绝或取消后的重试，检查按钮恢复和错误处理。
- **目标环境**：工作台 PCSDK Web 模拟器检查浏览器实际下载的 PNG，抖音真机检查系统相册里的图片。分别核对图片能打开且内容完整。
- **业务记录**：需要保留作品记录时，确认记录指向的图片仍可读取，登记成功后显示保存提示。

## 参考文档

- [Canvas.toDataURL](https://partner.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/canvas/v2/Canvas/canvas-todataurl)
- [tt.saveFile](https://partner.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/tt-save-file)
- [tt.saveImageToPhotosAlbum](https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-save-image-to-photos-album)
