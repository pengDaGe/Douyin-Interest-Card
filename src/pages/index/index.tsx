import { View, Text } from '@tarojs/components'
import { Button } from '@open-dy/vibecoding-sdk-taro/ui/button'
import Taro, { useRouter, useShareAppMessage } from '@tarojs/taro'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CustomNavSpace } from '@/components/custom-nav-space'
import { canExit, type ArrowItem, type LevelDef } from '@/game/engine'
import levels from '@/game/levels.json'
import './index.css'

type FollowStateChangedCallback = (event: { followed: boolean }) => void

declare const tt: {
  followInterestCardAuthor?: (options?: {
    success?: (result: { errMsg: string; followed: boolean }) => void
    fail?: (error: { errMsg: string; errNo: number }) => void
    complete?: () => void
  }) => void
  onInterestCardAuthorFollowStateChanged?: (callback: FollowStateChangedCallback) => void
  offInterestCardAuthorFollowStateChanged?: (callback: FollowStateChangedCallback) => void
} | undefined

type FavoriteRuntime = typeof Taro & {
  showFavoriteGuide?: (options: {
    type?: string
    content?: string
    position?: string
    success?: (result: unknown) => void
    fail?: (error: { errMsg?: string; errNo?: number }) => void
  }) => void
}

const ALL_LEVELS = levels as LevelDef[]
const DIR_CLASS = ['arrow-up', 'arrow-right', 'arrow-down', 'arrow-left']

function clampStart(raw: string | undefined) {
  const value = Number(raw)
  if (!Number.isInteger(value) || value < 1 || value > 12) return 1
  return value
}

export default function Index() {
  const router = useRouter()
  const startLevel = useMemo(() => clampStart(router.params.start), [router.params.start])
  const lockRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [levelNo, setLevelNo] = useState(startLevel)
  const level = ALL_LEVELS[levelNo - 1]
  const [arrows, setArrows] = useState<ArrowItem[]>(level.arrows)
  const [lives, setLives] = useState(3)
  const [riteStars, setRiteStars] = useState(3)
  const [riteReady, setRiteReady] = useState(false)
  const [flyingId, setFlyingId] = useState('')
  const [shakeId, setShakeId] = useState('')
  const [missId, setMissId] = useState('')
  const [phase, setPhase] = useState<'play' | 'win' | 'fail' | 'done'>('play')
  const [followed, setFollowed] = useState(false)
  const [followHidden, setFollowHidden] = useState(false)
  const [actionHint, setActionHint] = useState('')
  const followPendingRef = useRef(false)

  useEffect(() => {
    setLevelNo(startLevel)
  }, [startLevel])

  useEffect(() => {
    const current = ALL_LEVELS[levelNo - 1]
    lockRef.current = false
    setArrows(current.arrows)
    setLives(3)
    setRiteStars(3)
    setRiteReady(false)
    setFlyingId('')
    setShakeId('')
    setMissId('')
    setPhase('play')
  }, [levelNo])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const onFollowStateChanged = useCallback<FollowStateChangedCallback>((event) => {
    console.log('followStateChanged', event.followed)
    setFollowed(event.followed)
    setActionHint(event.followed ? '已关注作者' : '已取消关注')
  }, [])

  useEffect(() => {
    if (followHidden) return
    const ttRuntime = typeof tt === 'undefined' ? undefined : tt
    if (
      !Taro.canIUse?.('onInterestCardAuthorFollowStateChanged') ||
      !Taro.canIUse?.('offInterestCardAuthorFollowStateChanged') ||
      typeof ttRuntime?.onInterestCardAuthorFollowStateChanged !== 'function' ||
      typeof ttRuntime.offInterestCardAuthorFollowStateChanged !== 'function'
    ) return
    ttRuntime.onInterestCardAuthorFollowStateChanged(onFollowStateChanged)
    return () => ttRuntime.offInterestCardAuthorFollowStateChanged?.(onFollowStateChanged)
  }, [followHidden, onFollowStateChanged])

  useShareAppMessage(({ from }) => from === 'button' ? {
    title: '箭头挑战',
    targetType: 2,
    path: '/pages/index/index',
    success: () => {
      console.log('分享成功')
      setActionHint('分享已完成')
    },
    fail: (error) => {
      console.error('分享失败', error)
      setActionHint('分享没有完成，请再试一次')
    },
  } : {})

  const onFollowAuthor = () => {
    const ttRuntime = typeof tt === 'undefined' ? undefined : tt
    if (followPendingRef.current) return
    if (
      !Taro.canIUse?.('followInterestCardAuthor') ||
      typeof ttRuntime?.followInterestCardAuthor !== 'function'
    ) {
      setActionHint('请升级抖音至 41.6.0 或以上版本后使用关注功能')
      return
    }
    followPendingRef.current = true
    ttRuntime.followInterestCardAuthor({
      success: ({ followed: alreadyFollowed }) => {
        console.log('followed', alreadyFollowed)
        setFollowed(true)
        setActionHint(alreadyFollowed ? '你已关注作者' : '已关注作者')
      },
      fail: (error) => {
        console.error('followInterestCardAuthor', error)
        if (error.errNo === 10301) {
          setFollowHidden(true)
          setActionHint('当前无法使用关注功能')
          return
        }
        if (error.errNo === 10502) {
          setActionHint('已取消本次关注')
          return
        }
        if (error.errNo === 21106) {
          setActionHint('不能关注自己')
          return
        }
        setActionHint('关注没有完成，请再试一次')
      },
      complete: () => {
        followPendingRef.current = false
      },
    })
  }

  const onFavorite = () => {
    const taroRuntime = Taro as FavoriteRuntime
    if (typeof taroRuntime.showFavoriteGuide !== 'function') {
      setActionHint('当前无法使用收藏功能')
      return
    }
    taroRuntime.showFavoriteGuide({
      type: 'bar',
      content: '收藏箭头挑战',
      position: 'bottom',
      success: (result) => {
        console.log('showFavoriteGuide', result)
        setActionHint('请点添加，完成收藏')
      },
      fail: (error) => {
        console.error('showFavoriteGuide', error)
        if (error.errNo === 106406) {
          setActionHint('已经收藏过了')
          return
        }
        setActionHint('收藏没有完成，请再试一次')
      },
    })
  }

  const loadLevel = (next: number) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    const current = ALL_LEVELS[next - 1]
    lockRef.current = false
    setLevelNo(next)
    setArrows(current.arrows)
    setLives(3)
    setRiteStars(3)
    setRiteReady(false)
    setFlyingId('')
    setShakeId('')
    setMissId('')
    setPhase('play')
  }

  const onArrow = (arrow: ArrowItem) => {
    if (lockRef.current || phase !== 'play' || flyingId) return
    if (canExit(arrows, level.size, arrow)) {
      lockRef.current = true
      setFlyingId(arrow.id)
      timerRef.current = setTimeout(() => {
        const next = arrows.filter((item) => item.id !== arrow.id)
        setArrows(next)
        setFlyingId('')
        if (next.length === 0) {
          setPhase(levelNo >= 12 ? 'done' : 'win')
          setRiteStars(lives)
          setRiteReady(false)
          timerRef.current = setTimeout(() => {
            setRiteReady(true)
            timerRef.current = setTimeout(() => {
              if (levelNo >= 12) {
                lockRef.current = false
              } else {
                setLevelNo(levelNo + 1)
              }
              }, 2800)
          }, 700)
        } else {
          lockRef.current = false
        }
      }, 280)
      return
    }

    lockRef.current = true
    setShakeId(arrow.id)
    setMissId(arrow.id)
    const nextLives = lives - 1
    setLives(nextLives)
    timerRef.current = setTimeout(() => {
      setShakeId('')
      if (nextLives <= 0) {
        setMissId('')
        setPhase('fail')
        setRiteStars(3)
        setRiteReady(false)
        const step = (left: number) => {
          timerRef.current = setTimeout(() => {
            setRiteStars(left)
            if (left > 0) {
              step(left - 1)
              return
            }
            setRiteReady(true)
            lockRef.current = false
          }, 280)
        }
        step(2)
      } else {
        lockRef.current = false
        timerRef.current = setTimeout(() => setMissId(''), 1600)
      }
    }, 320)
  }

  return (
    <View
      className="game-page flex flex-col"
      style={{
        backgroundImage: 'linear-gradient(rgba(8,14,28,0.46), rgba(8,14,28,0.22) 36%, rgba(8,14,28,0.12) 62%, rgba(8,14,28,0.08)), url(https://lf-aihub.douyinpic.com/obj/developer/card_7722321921304103743_ext/b16d73410fdc.png)',
        backgroundSize: 'auto 280%',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <CustomNavSpace />
      <View className="game-top" style={{ marginTop: '12px', marginLeft: '16px', marginRight: '16px', paddingLeft: '4px', paddingRight: '4px', height: '46px', backgroundColor: 'transparent' }}>
        <Text className="game-level text-xl">第 {levelNo} 关</Text>
        <View className="star-row">
          {[0, 1, 2].map((index) => {
            const lit = index < (phase === 'fail' ? riteStars : lives)
            return (
              <View
                key={index}
                className={`${lit ? 'star-chip' : 'star-chip star-chip-off'} ${phase === 'win' || phase === 'done' ? 'star-pulse' : ''}`}
              >
                <Text className={lit ? 'star-mark star-on text-lg' : 'star-mark star-off text-lg'}>★</Text>
              </View>
            )
          })}
        </View>
        <Text className="game-remain text-xl">剩余 {arrows.length}</Text>
      </View>

      <View className="game-board-wrap" style={{ width: '343px', height: '343px', marginTop: '18px', marginLeft: '16px' }}>
        <View className="board" style={{ width: '327px', height: '327px' }}>
          {Array.from({ length: level.size * level.size }).map((_, index) => {
            const r = Math.floor(index / level.size)
            const c = index % level.size
            const arrow = arrows.find((item) => item.r === r && item.c === c)
            const flying = arrow && flyingId === arrow.id
            const shaking = arrow && shakeId === arrow.id
            return (
              <View
                key={`${levelNo}-${r}-${c}`}
                className="cell"
                style={{ width: `${100 / level.size}%`, height: `${100 / level.size}%`, padding: level.size >= 7 ? '3px' : level.size >= 6 ? '4px' : '7px' }}
                onClick={() => {
                  if (arrow) onArrow(arrow)
                }}
              >
                {arrow ? (
                  <View className={`${shaking ? 'tile tile-shake' : 'tile'}${missId === arrow.id ? ' tile-miss' : ''}`}>
                    <View className={`arrow-glyph ${DIR_CLASS[arrow.dir]} ${flying ? 'tile-fly' : ''}`}>
                      <View className="arrow-head" />
                      <View className="arrow-shaft" />
                    </View>
                  </View>
                ) : (
                  <View className="cell-empty" />
                )}
              </View>
            )
          })}
        </View>

        {phase !== 'play' && riteReady ? (
          <View className={phase === 'fail' ? 'rite rite-fail' : 'rite rite-win'}>
            <View className="star-row">
              {[0, 1, 2].map((index) => {
                const lit = phase === 'fail' ? index < riteStars : index < lives
                return (
                  <View key={index} className={lit ? 'star-chip star-chip-rite' : 'star-chip star-chip-rite star-chip-off'}>
                    <Text className={lit ? 'star-mark star-on text-2xl' : 'star-mark star-off text-2xl'}>★</Text>
                  </View>
                )
              })}
            </View>
            <View className="rite-rule" />
            <Text className="rite-title text-3xl">
              {phase === 'fail' ? '挑战失败' : phase === 'done' ? '十二关全部完成' : `第 ${levelNo} 关通过`}
            </Text>
            <Text className="rite-sub text-base">
              {phase === 'fail' ? `停在第 ${levelNo} 关` : phase === 'done' ? '十二关都已清盘' : levelNo >= 12 ? `还剩${['零', '一', '二', '三'][lives]}颗星` : `还剩${['零', '一', '二', '三'][lives]}颗星，即将进入第 ${levelNo + 1} 关`}
            </Text>
            {phase === 'fail' ? (
              <View className="rite-actions">
                <View className="rite-btn" style={{ marginTop: '14px' }} onClick={() => loadLevel(levelNo)}>
                  <Text className="rite-btn-text text-sm">重试本关</Text>
                </View>
                <View className="rite-btn rite-btn-ghost" style={{ marginTop: '14px' }} onClick={() => loadLevel(1)}>
                  <Text className="rite-btn-text rite-btn-text-ghost text-sm">从第1关开始</Text>
                </View>
              </View>
            ) : null}
            {phase === 'done' ? (
              <View className="rite-btn" onClick={() => loadLevel(1)}>
                <Text className="rite-btn-text text-sm">再挑战一次</Text>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>
      <View className="action-row">
        {followHidden ? null : (
          <View className="action-btn" onClick={onFollowAuthor}>
            <Text className="action-btn-text text-sm">{followed ? '已关注' : '关注作者'}</Text>
          </View>
        )}
        <Button
          className="action-share h-10 w-[104px] rounded-full border-0 bg-[#E8C47A] text-[#1A140C]"
          variant="outline"
          size="lg"
          openType="share"
          hideBorder
        >
          <Text className="action-btn-text action-btn-text-strong text-sm">分享</Text>
        </Button>
        <View className="action-btn" onClick={onFavorite}>
          <Text className="action-btn-text text-sm">收藏</Text>
        </View>
      </View>
      {actionHint ? <Text className="action-hint text-sm">{actionHint}</Text> : null}
      <View className="scene-floor flex-1">
        <View className="scene-floor-fade" />
      </View>
    </View>
  )
}
