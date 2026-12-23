# 首屏资源预加载与 Actual TTI

主应用（普通小程序、兴趣卡落地页）和 OpenCard 卡片分别判断。只改本轮涉及的首屏。预加载看资源，TTI 看用户何时能操作，两者互不依赖。

| 场景 | 生成内容 |
| --- | --- |
| 卡片页面实际调用 `navigateToMiniProgram` | 按 `${SKILL_DIR}/references/opencard/api.md`「小程序跳转预加载」生成 `preloadMiniApp({ appList })`。只传实际目标 AppID，去重后等 ready 和首次 show 都到达，通过同一卡实例调用一次。无跳转不补调用，不改点击逻辑 |
| 主应用首屏依赖可提前确定的远端静态资源 | 将合格 URL 写入主应用 `preloadDataList`。即使卡片没有跳转代码，也要单独判断 |
| 主应用或卡片的首屏有明确的主交互 | 在各自页面真正就绪时上报 Actual TTI。没有合格预加载资源也要接入。纯展示页没有可验证的交互就绪点时，不伪造打点 |

只针对抖音小程序与 OpenCard 页面。不要给纯 H5、仅有 `game.json` 的小游戏或只有数据配置的卡片创建页面或注入运行时代码。

## 主应用首屏资源

1. 从实际加载代码反查首屏必需的素材，例如开场图集、首屏模型。只选公开、稳定、完整的 HTTPS URL，按首屏优先级保序去重，最多 30 条。排除本地文件、目录、通配符、动态签名、鉴权或个性化接口和后续场景素材。与 `ttfile://user/` 共享默认 10 MiB 配额，优先控制在 3 MB 内，给业务文件留空间。
2. 合并到主应用 `src/app.config.ts` 的 `defineAppConfig` 顶层（编译成 `app.json`），保留已有路由、窗口配置和其他有效资源。不要写入 `opencard/src/app.config.ts`、页面配置、分包 `preloadRule` 或编译产物。无合格资源就省略该字段。旧工程类型缺失时沿用 `${SKILL_DIR}/templates/taro/types/preload.d.ts` 的声明合并。
3. 下面仅示意插入的属性。替换成工程实际消费的 URL，禁止把示例域名写入项目。

```ts
preloadDataList: ['https://cdn.example.com/scene/atlas.webp?v=3'],
```

### 沿用现有消费路径

- 复用 `@/network` 的 `Network.request`（已有 GET 读取内容）或 `Network.downloadFile`（需要本地路径）。使用与清单逐字一致的完整 URL，包括 query、顺序和编码。内容变更时两处一起换版本。预取由宿主调度，未命中走正常请求，不额外发起一轮下载，不等预取成功才展示首屏。
- 同一文件的并发消费者复用一个 Promise 和有效的临时路径。下载失败清理缓存，回到原加载或重试逻辑。消费失败且确认临时路径已失效时，先调用 `invalidate(url)` 再重试，不跨会话持久化。下例在每个页面实例中创建一次，供确实需要本地路径的消费者使用。

```ts
import { Network } from '@/network'

function createFileLoader() {
  const files = new Map<string, Promise<string>>()
  function loadFile(url: string) {
    const cached = files.get(url)
    if (cached) return cached
    const pending = Network.downloadFile({ url }).then(({ statusCode, tempFilePath }) => {
      if (statusCode < 200 || statusCode >= 300 || !tempFilePath) throw new Error('素材下载失败')
      return tempFilePath
    }).catch(error => {
      files.delete(url)
      throw error
    })
    files.set(url, pending)
    return pending
  }
  return { loadFile, invalidate: (url: string) => files.delete(url) }
}
```

- 直接给 `Image` 传远端 `src`、交给 Canvas 或 Three.js 加载器，都不能据此宣称命中。先核实实际请求路径，只有加载器支持本地路径时才传入下载结果。保留标准加载器的解析、关联资源路径和失败处理。

## 首屏真正可交互时上报

在页面根组件汇总**关键内容已经画出、阻塞遮罩已经撤下、主操作已经能响应**三个条件。列表等到首屏有效内容呈现且能点击，试玩法等到首个可操作画面绘制并绑定输入。无需等待非关键素材、用户首次点击或所有后台请求。

- 用真实绘制、过渡结束和交互启用信号计算 `ready`。不能仅凭 `useReady`、挂载、首帧、下载完成、固定延时或设置了隐藏遮罩的状态就上报。
- OpenCard 预加载时可能已经触发首次 `useDidShow`，滑入视口不一定再触发。此事件只表示生命周期状态。卡片尺寸仍为 `0×0`、关键画面未绘制或输入未启用时，`ready` 必须保持 `false`。用实际视口、尺寸和绘制回调更新条件，不等第二次 show。例如在画布页面顶层调用 `useActualTti(inViewport && frameDrawn && !maskVisible && inputEnabled, 'card', 'game_ready')`。
- 页面首次渲染时缓存当前 `.page`，不要在异步回调中重新取当前页。向该实例单独调用 `setData`，将 `__lynx_timing_actual_tti` 放在顶层。不要与撤遮罩的更新合并，不预写占位对象，不让子组件抢先上报。保留原有 Actual FMP 标记，不把 TTI 写成 JSX 属性，不自行调用 JSB。
- 页面顶层调用下例 Hook，主应用传 `'page'`，卡片传 `'card'`。普通内容用 `content_ready`，实际可玩时可传 `game_ready`。隐藏期间不报，重新显示时以当前业务状态判断。小程序基础库按活跃路由去重，页面返回时可能复用实例，卡片按实例去重。

```tsx
import { useEffect, useRef, useState } from 'react'
import Taro, { useDidHide, useDidShow, useUnload } from '@tarojs/taro'

function useActualTti(ready: boolean, target: 'page' | 'card', stage = 'content_ready') {
  const pageRef = useRef(Taro.getCurrentInstance().page)
  const sent = useRef(false)
  const [shown, setShown] = useState(false)
  useDidShow(() => {
    if (target === 'page') sent.current = false
    setShown(true)
  })
  useDidHide(() => setShown(false))
  useUnload(() => { pageRef.current = null })

  useEffect(() => {
    const page = pageRef.current
    if (!shown || !ready || sent.current || typeof page?.setData !== 'function') return
    try {
      page.setData({ __lynx_timing_actual_tti: { stage } })
      sent.current = true
    } catch {
      // 观测能力异常不能阻断主交互。
    }
  }, [shown, ready, stage])
}
```

页面卸载时还要取消业务侧未完成的回调。已有等价的就绪打点时复用它，避免重复注册或在渲染循环里调用。

## 核验

- 检查编译后的主应用 `app-config.json` 是否保留清单，字段丢失时检查构建链是否支持透传（使用 rspuck 时核对 2.17.12 及以上版本）。实机可看 `na_resource_preload` 的 `config_count`、`ready_count`、`hit_count`，分别核对配置、预取完成和消费命中。未命中也应能正常进入。
- 刻意延后主操作解锁，确认遮罩期间无上报。解锁后检查同一路由 `mp_page_timeline` 的 `jsc_actual_tti` 和 `reportTimeline` 的 `actual_tti`，重复就绪不多报。没有实机事件时，只说明已做的代码或编译检查。
