import Taro, { useDidHide, useDidShow, useReady } from "@tarojs/taro"
import { useCallback, useLayoutEffect, useRef, useState } from "react"

import type { PointerPoint } from "@/lib/pointer"

export const GAME_ONE_SCREEN_CLASS = "game-one-screen"
export const GAME_STAGE_CLASS = "game-stage"
export const GAME_CANVAS_FILL_CLASS = "game-canvas-fill"
export const GAME_OVERLAY_PASSTHROUGH_CLASS = "game-overlay-pass-through"
export const GAME_OVERLAY_INTERACTIVE_CLASS = "game-overlay-interactive"

export type CanvasRect = {
  left: number
  top: number
  width: number
  height: number
}

export type CanvasFrameHost = {
  requestAnimationFrame?: (callback: FrameRequestCallback) => number
  cancelAnimationFrame?: (handle: number) => void
}

function hasPairedCanvasRaf(value: unknown): value is Required<CanvasFrameHost> {
  return (
    typeof value === "object"
    && value !== null
    && typeof (value as CanvasFrameHost).requestAnimationFrame === "function"
    && typeof (value as CanvasFrameHost).cancelAnimationFrame === "function"
  )
}

export type Canvas2DOptions = {
  canvasId: string
  logicalWidth: number
  logicalHeight: number
  retryLimit?: number
  retryDelayMs?: number
  /** Delayed children must receive visibility from their always-mounted page. */
  visible?: boolean
  /** Set true after a conditionally rendered Canvas enters the tree. */
  ready?: boolean
}

/** Call in the always-mounted page, before async/conditional child gates. */
export function useGameVisibility(initialVisible: boolean) {
  const [visible, setVisible] = useState(initialVisible)
  useDidShow(() => setVisible(true))
  useDidHide(() => setVisible(false))
  return visible
}

export function toCanvasPoint(
  point: PointerPoint,
  rect: CanvasRect,
  logicalWidth: number,
  logicalHeight: number,
) {
  return {
    x: ((point.clientX - rect.left) / rect.width) * logicalWidth,
    y: ((point.clientY - rect.top) / rect.height) * logicalHeight,
  }
}

/**
 * Canvas 2D 初始化通用 Hook。
 *
 * 约定：
 * - 统一使用 Taro.createSelectorQuery，不要使用浏览器 DOM API。
 * - 同时缓存 canvas node、ctx 与 bounding rect，供拖拽坐标换算使用。
 * - selectorQuery 允许有限重试，避免首次渲染时序导致黑屏。
 * - 隐藏时释放画布引用，再次显示重新查询；业务进度由页面保存。
 * - 每次初始化成功都会更新 canvasVersion，渲染循环用它作为 effect 依赖以恢复。
 * - 对应 `#canvasId` 的 Canvas 必须已经挂在树上。本 Hook 在 useReady 自动 init，条件渲染的画布不要依赖这次自动调用；等节点入树后再调用返回的 initCanvas。
 */
export function useCanvas2D(options: Canvas2DOptions) {
  const {
    canvasId,
    logicalWidth,
    logicalHeight,
    retryLimit = 8,
    retryDelayMs = 150,
    visible,
    ready,
  } = options
  const canvasRef = useRef<any>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)
  const canvasRectRef = useRef<CanvasRect>({
    left: 0,
    top: 0,
    width: logicalWidth,
    height: logicalHeight,
  })
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const generationRef = useRef(0)
  const visibleRef = useRef(visible ?? true)
  if (visible !== undefined) visibleRef.current = visible
  const mountedRef = useRef(true)
  const readyRef = useRef(false)
  const readyOptionRef = useRef(ready)
  readyOptionRef.current = ready
  const [canvasReady, setCanvasReady] = useState(false)
  const [canvasInitFailed, setCanvasInitFailed] = useState(false)
  const [canvasVersion, setCanvasVersion] = useState(0)

  const releaseCanvas = useCallback(() => {
    generationRef.current += 1
    if (retryTimerRef.current !== null) {
      clearTimeout(retryTimerRef.current)
      retryTimerRef.current = null
    }
    canvasRef.current = null
    ctxRef.current = null
  }, [])

  const initCanvas = useCallback((attempt = 0) => {
    // A manual initialization is also proof that the page/conditional node is ready.
    readyRef.current = readyOptionRef.current !== false
    releaseCanvas()
    if (!mountedRef.current) return
    setCanvasReady(false)
    setCanvasInitFailed(false)
    if (!visibleRef.current || !readyRef.current) return
    const generation = generationRef.current
    const isCurrent = () => mountedRef.current && visibleRef.current && readyOptionRef.current !== false
      && generation === generationRef.current

    const queryCanvas = (currentAttempt: number) => {
      if (!isCurrent()) return
      const retry = () => {
        if (!isCurrent()) return
        if (currentAttempt >= retryLimit) {
          setCanvasInitFailed(true)
          return
        }
        retryTimerRef.current = setTimeout(() => {
          retryTimerRef.current = null
          queryCanvas(currentAttempt + 1)
        }, retryDelayMs)
      }

      try {
        const query = Taro.createSelectorQuery()
        query.select(`#${canvasId}`).fields({ node: true, size: true })
        query.select(`#${canvasId}`).boundingClientRect()
        query.exec((res: any[]) => {
          // 隐藏、卸载或新一轮初始化后，旧查询不能再写回失效画布。
          if (!isCurrent()) return
          const canvasInfo = res?.[0]
          const rect = res?.[1]
          const canvas = canvasInfo?.node
          if (!canvas || !((rect?.width ?? canvasInfo?.width) > 0)
            || !((rect?.height ?? canvasInfo?.height) > 0)) {
            retry()
            return
          }

          let ctx: CanvasRenderingContext2D | null
          try {
            ctx = canvas.getContext("2d")
            if (ctx) {
              canvas.width = logicalWidth
              canvas.height = logicalHeight
            }
          } catch {
            // 宿主销毁旧节点后，等待新节点可用再获取 context。
            retry()
            return
          }
          if (!ctx) {
            retry()
            return
          }

          canvasRef.current = canvas
          ctxRef.current = ctx
          canvasRectRef.current = {
            left: rect?.left || 0,
            top: rect?.top || 0,
            width: rect?.width || canvasInfo?.width || logicalWidth,
            height: rect?.height || canvasInfo?.height || logicalHeight,
          }
          setCanvasInitFailed(false)
          setCanvasReady(true)
          setCanvasVersion(version => version + 1)
        })
      } catch {
        retry()
      }
    }
    queryCanvas(attempt)
  }, [canvasId, logicalHeight, logicalWidth, releaseCanvas, retryDelayMs, retryLimit])

  useReady(() => {
    if (ready === false) return
    readyRef.current = true
    if (visibleRef.current) initCanvas()
  })

  useDidHide(() => {
    // Native hide must cancel immediately, even before the parent's prop commits.
    visibleRef.current = false
    releaseCanvas()
    setCanvasReady(false)
    setCanvasInitFailed(false)
  })

  useDidShow(() => {
    visibleRef.current = visible ?? true
    if (visibleRef.current && readyRef.current && ready !== false) initCanvas()
  })

  useLayoutEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      releaseCanvas()
    }
  }, [releaseCanvas])

  useLayoutEffect(() => {
    if (ready !== undefined) readyRef.current = ready
    if (!visibleRef.current || ready === false) {
      releaseCanvas()
      setCanvasReady(false)
      setCanvasInitFailed(false)
    } else if (readyRef.current) {
      initCanvas()
    }
  }, [visible, ready, initCanvas, releaseCanvas])

  return {
    canvasRef,
    ctxRef,
    canvasRectRef,
    canvasReady,
    canvasInitFailed,
    canvasVersion,
    initCanvas,
  }
}

export function useFrameScheduler(
  visible?: boolean,
  canvasRef?: { readonly current: unknown },
) {
  const cancelPendingRef = useRef<(() => void) | null>(null)
  const canvasRefRef = useRef(canvasRef)
  canvasRefRef.current = canvasRef
  const generationRef = useRef(0)
  const visibleRef = useRef(visible ?? true)
  const mountedRef = useRef(true)
  if (visible !== undefined) visibleRef.current = visible

  const cancelScheduledFrame = useCallback(() => {
    generationRef.current += 1
    const cancelPending = cancelPendingRef.current
    cancelPendingRef.current = null
    cancelPending?.()
  }, [])

  const scheduleNextFrame = useCallback((callback: FrameRequestCallback) => {
    // 每个调度器只保留一条帧链；取消后晚到的回调也不能复活旧循环。
    cancelScheduledFrame()
    if (!mountedRef.current || !visibleRef.current) return
    const generation = generationRef.current
    let settled = false
    const run: FrameRequestCallback = timestamp => {
      if (settled || !mountedRef.current || !visibleRef.current || generation !== generationRef.current) return
      settled = true
      cancelPendingRef.current = null
      callback(typeof timestamp === "number" && Number.isFinite(timestamp) ? timestamp : Date.now())
    }
    const host = canvasRefRef.current?.current
    if (hasPairedCanvasRaf(host)) {
      const handle = host.requestAnimationFrame(run)
      if (!settled) {
        if (generation === generationRef.current) {
          cancelPendingRef.current = () => {
            host.cancelAnimationFrame(handle)
          }
        } else {
          host.cancelAnimationFrame(handle)
        }
      }
      return
    }
    if (typeof requestAnimationFrame === "function" && typeof cancelAnimationFrame === "function") {
      const handle = requestAnimationFrame(run)
      if (!settled) {
        if (generation === generationRef.current) {
          cancelPendingRef.current = () => {
            cancelAnimationFrame(handle)
          }
        } else {
          cancelAnimationFrame(handle)
        }
      }
      return
    }
    const timerId = setTimeout(() => run(Date.now()), 16)
    if (!settled) {
      if (generation === generationRef.current) {
        cancelPendingRef.current = () => {
          clearTimeout(timerId)
        }
      } else {
        clearTimeout(timerId)
      }
    }
  }, [cancelScheduledFrame])

  useDidHide(() => {
    visibleRef.current = false
    cancelScheduledFrame()
  })

  useDidShow(() => {
    visibleRef.current = visible ?? true
    // 页面在 canvasVersion 更新、首帧重绘后重新启动业务循环。
  })

  useLayoutEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      // Unmount is guarded separately; effect replay must preserve page visibility.
      cancelScheduledFrame()
    }
  }, [cancelScheduledFrame])

  useLayoutEffect(() => {
    if (!visibleRef.current) cancelScheduledFrame()
  }, [visible, cancelScheduledFrame])

  return {
    scheduleNextFrame,
    cancelScheduledFrame,
  }
}
