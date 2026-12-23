import { useEffect, useRef, useState } from "react";
import { View, Text } from "@tarojs/components";
import { useCardTaro, useDidShow, useReady } from "@tarojs/taro";
import { navigateToMiniProgram } from "@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard";
import { canExit, type ArrowItem, type LevelDef } from "../../game/engine";
import levels from "../../game/levels.json";
import "./index.css";

const LEVEL = (levels as LevelDef[])[0];
const miniAppPreloadAppList = [APP_ID].filter((id) => id.length > 0);
const DIR_CLASS = ["arrow-up", "arrow-right", "arrow-down", "arrow-left"];

export default function IndexPage() {
  const taroRef = useRef<openCardTaro>();
  const miniAppReadyRef = useRef(false);
  const miniAppShownRef = useRef(false);
  const miniAppPreloadAttemptedRef = useRef(false);
  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [arrows, setArrows] = useState<ArrowItem[]>(LEVEL.arrows);
  const [lives, setLives] = useState(3);
  const [riteStars, setRiteStars] = useState(3);
  const [riteReady, setRiteReady] = useState(false);
  const [flyingId, setFlyingId] = useState("");
  const [shakeId, setShakeId] = useState("");
  const [missId, setMissId] = useState("");
  const [phase, setPhase] = useState<"play" | "win" | "fail">("play");
  const [cleared, setCleared] = useState(false);

  const tryPreloadMiniApps = () => {
    if (miniAppPreloadAttemptedRef.current || !miniAppReadyRef.current || !miniAppShownRef.current) {
      return;
    }
    const taro = taroRef.current;
    if (!taro) return;
    miniAppPreloadAttemptedRef.current = true;
    if (miniAppPreloadAppList.length === 0) return;
    if (typeof taro?.preloadMiniApp !== "function") return;
    try {
      void Promise.resolve(taro.preloadMiniApp({ appList: miniAppPreloadAppList })).catch(() => undefined);
    } catch {
      // best-effort
    }
  };

  useCardTaro((taro) => {
    taroRef.current = taro;
    tryPreloadMiniApps();
  });

  useReady(() => {
    miniAppReadyRef.current = true;
    tryPreloadMiniApps();
  });

  useDidShow(() => {
    miniAppShownRef.current = true;
    tryPreloadMiniApps();
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const resetLevel = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    lockRef.current = false;
    setArrows(LEVEL.arrows);
    setLives(3);
    setRiteStars(3);
    setRiteReady(false);
    setFlyingId("");
    setShakeId("");
    setMissId("");
    setPhase("play");
    setCleared(false);
  };

  const finishWin = () => {
    setPhase("win");
    setRiteStars(lives);
    setRiteReady(false);
    setCleared(true);
    timerRef.current = setTimeout(() => {
      setRiteReady(true);
      lockRef.current = false;
    }, 900);
  };

  const finishFail = () => {
    setPhase("fail");
    setRiteStars(3);
    setRiteReady(false);
    const step = (left: number) => {
      timerRef.current = setTimeout(() => {
        setRiteStars(left);
        if (left > 0) {
          step(left - 1);
          return;
        }
        setRiteReady(true);
        lockRef.current = false;
      }, 280);
    };
    step(2);
  };

  const onArrow = (arrow: ArrowItem) => {
    if (lockRef.current || phase !== "play" || flyingId) return;
    if (canExit(arrows, LEVEL.size, arrow)) {
      lockRef.current = true;
      setFlyingId(arrow.id);
      timerRef.current = setTimeout(() => {
        const next = arrows.filter((item) => item.id !== arrow.id);
        setArrows(next);
        setFlyingId("");
        if (next.length === 0) {
          finishWin();
        } else {
          lockRef.current = false;
        }
      }, 280);
      return;
    }
    lockRef.current = true;
    setShakeId(arrow.id);
    setMissId(arrow.id);
    const nextLives = lives - 1;
    setLives(nextLives);
    timerRef.current = setTimeout(() => {
      setShakeId("");
      if (nextLives <= 0) {
        setMissId("");
        finishFail();
      } else {
        lockRef.current = false;
        timerRef.current = setTimeout(() => setMissId(""), 1600);
      }
    }, 320);
  };

  const openLanding = () => {
    const taro = taroRef.current;
    if (!taro || lockRef.current) return;
    const start = cleared ? 2 : 1;
    void navigateToMiniProgram(taro, {
      path: `pages/index/index?start=${start}`,
    });
  };

  return (
    <View className="widget-root arrow-root">
      <View className="widget-header arrow-header">
        <Text className="arrow-level">第 1 关</Text>
        <View className="star-row">
          {[0, 1, 2].map((index) => {
            const lit = index < (phase === "fail" ? riteStars : lives);
            return (
              <View
                key={index}
                className={`${lit ? "star-chip" : "star-chip star-chip-off"} ${phase === "win" && lit ? "star-pulse" : ""}`}
              >
                <Text className={lit ? "star-mark star-on" : "star-mark star-off"}>★</Text>
              </View>
            );
          })}
        </View>
        <Text className="arrow-remain">箭头 {arrows.length}</Text>
      </View>

      <View className="widget-body arrow-body" __lynx_timing_flag="__lynx_timing_actual_fmp">
        <View className="board">
          {Array.from({ length: LEVEL.size * LEVEL.size }).map((_, index) => {
            const r = Math.floor(index / LEVEL.size);
            const c = index % LEVEL.size;
            const arrow = arrows.find((item) => item.r === r && item.c === c);
            const flying = arrow && flyingId === arrow.id;
            const shaking = arrow && shakeId === arrow.id;
            return (
              <View
                key={`${r}-${c}`}
                className="cell"
                onClick={() => {
                  if (arrow) onArrow(arrow);
                }}
              >
                {arrow ? (
                  <View className={`${shaking ? "tile tile-shake" : "tile"}${missId === arrow.id ? " tile-miss" : ""}`}>
                    <View className={`arrow-glyph ${DIR_CLASS[arrow.dir]} ${flying ? "tile-fly" : ""}`}>
                      <View className="arrow-head" />
                      <View className="arrow-shaft" />
                    </View>
                  </View>
                ) : (
                  <View className="cell-empty" />
                )}
              </View>
            );
          })}
        </View>

        {phase !== "play" && riteReady ? (
          <View className={phase === "win" ? "rite rite-win" : "rite rite-fail"}>
            <View className="rite-stars">
              {[0, 1, 2].map((index) => {
                const lit = phase === "win" ? index < lives : index < riteStars;
                return (
                  <View key={index} className={lit ? "rite-chip" : "rite-chip rite-chip-off"}>
                    <Text className={lit ? "rite-star rite-star-on" : "rite-star rite-star-off"}>★</Text>
                  </View>
                );
              })}
            </View>
            <View className="rite-rule" />
            <Text className="rite-title">{phase === "win" ? "第 1 关通过" : "挑战失败"}</Text>
            <Text className="rite-sub">{phase === "win" ? `还剩${["零", "一", "二", "三"][lives]}颗星` : "三次机会已经用完"}</Text>
            {phase === "fail" ? (
              <View className="rite-retry" onClick={resetLevel}>
                <Text className="rite-retry-text">重试本关</Text>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>

      <View className="widget-footer">
        <View className="widget-primary-cta" onClick={openLanding}>
          <Text className="widget-primary-cta-text">进入十二关</Text>
        </View>
      </View>
    </View>
  );
}
