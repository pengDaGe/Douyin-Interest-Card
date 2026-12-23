import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import './example.css';

type FlipMode = 'single' | 'combo';
type OptionRatio = '1-1' | '3-4';
type OptionLayout = 'horizontal' | 'vertical';
type RevealState = 'idle' | 'partial' | 'complete';
type FlipCount = 1 | 2 | 3 | 4 | 5 | 6 | 9 | 12 | 16;
type FlipItem = {
  id: string;
  category: string;
  result: string;
  image?: string;
};
type FlipRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};
type FlipVars = {
  x: number;
  y: number;
  scale: number;
};
type Props = {
  count?: number;
  mode?: FlipMode;
  optionRatio?: OptionRatio;
  optionLayout?: OptionLayout;
  layoutMode?: OptionLayout;
  revealState?: RevealState;
  instruction?: string;
  items?: FlipItem[];
  selectedIds?: string[];
  onSelect?: (id: string, item?: FlipItem) => void;
  onReset?: () => void;
  onRevealAll?: () => void;
};

function answerImage(result: string) {
  return `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`realistic appetizing food photo, ${result}, clean plate, soft natural light, simple background, high detail`)}&image_size=square`;
}

const singleItems: FlipItem[] = [
  { id: 'noodle', category: '午饭', result: '番茄鸡蛋面', image: answerImage('番茄鸡蛋面') },
  { id: 'rice', category: '午饭', result: '照烧鸡腿饭', image: answerImage('照烧鸡腿饭') },
  { id: 'salad', category: '午饭', result: '牛油果沙拉', image: answerImage('牛油果沙拉') },
  { id: 'dumpling', category: '午饭', result: '鲜虾云吞', image: answerImage('鲜虾云吞') },
  { id: 'curry', category: '午饭', result: '南瓜咖喱饭', image: answerImage('南瓜咖喱饭') },
  { id: 'soup', category: '午饭', result: '菌菇汤粉', image: answerImage('菌菇汤粉') },
  { id: 'sandwich', category: '午饭', result: '烤鸡三明治', image: answerImage('烤鸡三明治') },
  { id: 'bento', category: '午饭', result: '鳗鱼便当', image: answerImage('鳗鱼便当') },
  { id: 'wrap', category: '午饭', result: '墨西哥卷', image: answerImage('墨西哥卷') },
  { id: 'sushi', category: '午饭', result: '三文鱼寿司', image: answerImage('三文鱼寿司') },
  { id: 'steak', category: '午饭', result: '黑椒牛排', image: answerImage('黑椒牛排') },
  { id: 'taco', category: '午饭', result: '牛肉塔可', image: answerImage('牛肉塔可') },
  { id: 'paella', category: '午饭', result: '海鲜烩饭', image: answerImage('海鲜烩饭') },
  { id: 'ramen', category: '午饭', result: '豚骨拉面', image: answerImage('豚骨拉面') },
  { id: 'risotto', category: '午饭', result: '蘑菇烩饭', image: answerImage('蘑菇烩饭') },
  { id: 'pasta', category: '午饭', result: '青酱意面', image: answerImage('青酱意面') },
];

const comboItems: FlipItem[] = [
  { id: 'staple', category: '主食', result: '软米饭' },
  { id: 'vegetable', category: '蔬菜', result: '西兰花' },
  { id: 'protein', category: '蛋白质', result: '鸡肉泥' },
  { id: 'fruit', category: '水果', result: '苹果泥' },
  { id: 'drink', category: '汤水', result: '南瓜羹' },
  { id: 'snack', category: '加餐', result: '山药条' },
  { id: 'grain', category: '谷物', result: '燕麦粥' },
  { id: 'bean', category: '豆类', result: '豆腐碎' },
  { id: 'oil', category: '油脂', result: '核桃油' },
  { id: 'dairy', category: '乳制品', result: '原味酸奶' },
  { id: 'nut', category: '坚果', result: '腰果碎' },
  { id: 'seafood', category: '海鲜', result: '鳕鱼块' },
  { id: 'mushroom', category: '菌菇', result: '香菇丁' },
  { id: 'seasoning', category: '调味', result: '芝麻酱' },
  { id: 'root', category: '根茎', result: '红薯泥' },
  { id: 'dessert', category: '甜点', result: '银耳羹' },
];

function normalizeCount(value?: number, optionRatio: OptionRatio = '1-1', mode: FlipMode = 'single'): FlipCount {
  const count = Math.round(value || 1);
  if (mode === 'combo' && count < 2) return 2;
  if (count < 1) return 1;
  if (optionRatio === '3-4') {
    if (count === 4) return 3;
    if (count >= 9) return 6;
  }
  if (count >= 16) return 16;
  if (count >= 12) return 12;
  if (count >= 9) return 9;
  if (count > 6) return 6;
  return count as FlipCount;
}

function normalizeRatio(count: number | undefined, optionRatio: OptionRatio, mode: FlipMode = 'single'): OptionRatio {
  const roundedCount = Math.round(count || 1);
  const effectiveCount = mode === 'combo' && roundedCount < 2 ? 2 : roundedCount;
  return effectiveCount === 2 || effectiveCount === 3 ? '3-4' : optionRatio;
}

function defaultCopy(mode: FlipMode) {
  return mode === 'combo'
    ? {
        instruction: '逐张翻开分类牌，组合一份搭配建议。',
      }
    : {
        instruction: '随便翻开一张，决定今天吃什么。',
      };
}

function categoryIconLabel(item: FlipItem) {
  const byId: Record<string, string> = {
    staple: '🍚',
    vegetable: '🥬',
    protein: '🥩',
    fruit: '🍎',
    drink: '🥣',
    snack: '🍠',
    grain: '🌾',
    bean: '🫘',
    oil: '🫒',
    dairy: '🥛',
    nut: '🥜',
    seafood: '🐟',
    mushroom: '🍄',
    seasoning: '🧂',
    root: '🍠',
    dessert: '🍮',
  };
  const byCategory: Record<string, string> = {
    主食: '🍚',
    蔬菜: '🥬',
    蛋白质: '🥩',
    水果: '🍎',
    汤水: '🥣',
    加餐: '🍠',
    谷物: '🌾',
    豆类: '🫘',
    油脂: '🫒',
    乳制品: '🥛',
    坚果: '🥜',
    海鲜: '🐟',
    菌菇: '🍄',
    调味: '🧂',
    根茎: '🍠',
    甜点: '🍮',
  };
  return byId[item.id] || byCategory[item.category] || '✨';
}

function idsForReveal(items: FlipItem[], mode: FlipMode, revealState: RevealState) {
  if (revealState === 'idle') return [];
  if (mode === 'single') return items[0] ? [items[0].id] : [];
  if (revealState === 'complete') return items.map((item) => item.id);
  const revealCount = Math.max(1, Math.ceil(items.length / 2));
  return items.slice(0, revealCount).map((item) => item.id);
}

function ratioClass(optionRatio: OptionRatio) {
  return optionRatio === '3-4' ? 'random-flip-ratio-portrait' : 'random-flip-ratio-square';
}

function layoutClass(optionLayout: OptionLayout, count: number) {
  return optionLayout === 'vertical' && (count === 2 || count === 3)
    ? 'random-flip-layout-vertical'
    : 'random-flip-layout-horizontal';
}

function rowPlacementClass(count: number, index: number) {
  if (count === 5 && index === 3) return ' is-row-center-left';
  if (count === 5 && index === 4) return ' is-row-center-right';
  return '';
}

function readRect(node: unknown): FlipRect | null {
  const target = node as { getBoundingClientRect?: () => FlipRect } | null;
  if (!target || typeof target.getBoundingClientRect !== 'function') return null;
  const rect = target.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

function FlipCardView({
  item,
  mode,
  displayIndex,
  flipped,
  animateFlip,
  imageResult,
  showImageCaption,
  locked,
  exiting,
  cardRef,
  placementClass,
  onFlip,
}: {
  item: FlipItem;
  mode: FlipMode;
  displayIndex: number;
  flipped: boolean;
  animateFlip: boolean;
  imageResult: boolean;
  showImageCaption: boolean;
  locked: boolean;
  exiting: boolean;
  cardRef?: (node: unknown) => void;
  placementClass?: string;
  onFlip: (item: FlipItem) => void;
}) {
  const backNumber = String(displayIndex + 1).padStart(2, '0');
  const backLabel = mode === 'combo' ? item.category : backNumber;
  const backMarkClass = mode === 'combo' ? ' random-flip-back-category-mark' : '';
  const backLabelClass = mode === 'combo' ? ' random-flip-back-category' : '';
  const frontImage = item.image || answerImage(item.result);

  return (
    <View
      ref={cardRef}
      className={`random-flip-card-button${placementClass || ''}${flipped ? ' is-flipped' : ''}${animateFlip ? ' is-flip-animating' : ''}${locked ? ' is-locked' : ''}${exiting ? ' is-single-exiting' : ''}`}
      onClick={() => {
        if (locked) return;
        onFlip(item);
      }}
    >
      <View className="random-flip-card">
        <View className="random-flip-card-face random-flip-card-back">
          <View className="random-flip-back-frame" />
          <View className={`random-flip-back-mark${backMarkClass}`}>
            {mode === 'combo' ? (
              <Text className="recipe-text random-flip-category-icon">{categoryIconLabel(item)}</Text>
            ) : null}
            <Text className={`recipe-text random-flip-back-number${backLabelClass}`}>{backLabel}</Text>
          </View>
        </View>
        <View className={`random-flip-card-face random-flip-card-front${imageResult ? ' is-image-result' : ''}`}>
          {imageResult ? (
            <>
              <Image className="random-flip-front-image" src={frontImage} mode="aspectFill" />
              {showImageCaption ? (
                <View className="random-flip-front-caption">
                  <Text className="recipe-text random-flip-front-category">{item.category}</Text>
                  <Text className="recipe-text random-flip-front-result">{item.result}</Text>
                </View>
              ) : null}
            </>
          ) : (
            <>
              <Text className="recipe-text random-flip-front-category">{item.category}</Text>
              <Text className="recipe-text random-flip-front-result">{item.result}</Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

export default function RandomFlipDecision({
  count = 4,
  mode = 'single',
  optionRatio = '1-1',
  optionLayout = 'horizontal',
  layoutMode,
  revealState = 'idle',
  instruction,
  items,
  selectedIds,
  onSelect,
  onReset,
  onRevealAll,
}: Props) {
  const resolvedOptionRatio = normalizeRatio(count, optionRatio, mode);
  const cardCount = normalizeCount(count, resolvedOptionRatio, mode);
  const fallbackItems = mode === 'combo' ? comboItems : singleItems;
  const cards = (items && items.length ? items : fallbackItems).slice(0, cardCount);
  const [internalFlippedIds, setInternalFlippedIds] = useState<string[]>(idsForReveal(cards, mode, revealState));
  const [animatingFlipIds, setAnimatingFlipIds] = useState<string[]>([]);
  const [singleExitId, setSingleExitId] = useState<string | null>(null);
  const [singleFocusId, setSingleFocusId] = useState<string | null>(null);
  const [singleCopyVisibleId, setSingleCopyVisibleId] = useState<string | null>(null);
  const [singleFocusSettledId, setSingleFocusSettledId] = useState<string | null>(null);
  const [singleFlipVars, setSingleFlipVars] = useState<FlipVars | null>(null);
  const singleSourceRect = useRef<FlipRect | null>(null);
  const cardRefs = useRef<Record<string, unknown>>({});
  const gridRef = useRef<unknown>(null);
  const flipAnimationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const singleExitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const singleFocusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const singleCopyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const singleSettleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const derivedIds = revealState === 'idle' ? internalFlippedIds : idsForReveal(cards, mode, revealState);
  const requestedIds = selectedIds || derivedIds;
  const validActiveIds = requestedIds.filter((id) => cards.some((item) => item.id === id));
  const activeIds = mode === 'single' && validActiveIds.length ? [validActiveIds[0]] : validActiveIds;
  const activeSet = new Set(activeIds);
  const animatingFlipSet = new Set(animatingFlipIds);
  const externalSinglePicked = mode === 'single' && activeSet.size > 0 && (revealState !== 'idle' || !!selectedIds);
  const singlePicked = mode === 'single' && activeSet.size > 0 && (externalSinglePicked || singleFocusId === activeIds[0]);
  const singleSourceIndex = activeIds[0] ? Math.max(0, cards.findIndex((item) => item.id === activeIds[0])) : 0;
  const singleCanGrow = cardCount > 1;
  const singleNeedsFlip = singleCanGrow && singlePicked && !externalSinglePicked && singleFocusSettledId !== activeIds[0];
  const singleMeasuring = singleNeedsFlip && !singleFlipVars;
  const singleEntering = singleNeedsFlip && !!singleFlipVars;
  const singleExitStarted = mode === 'single' && activeSet.size > 0 && !externalSinglePicked && singleExitId === activeIds[0];
  const singleCopyHidden = singleExitStarted && singleCopyVisibleId !== activeIds[0];
  const visibleCards = singlePicked ? cards.filter((item) => activeSet.has(item.id)).slice(0, 1) : cards;
  const visibleCount = normalizeCount(visibleCards.length || cardCount, resolvedOptionRatio, mode);
  const copy = defaultCopy(mode);
  const pickedItem = singlePicked ? visibleCards[0] : undefined;
  const singleLocked = mode === 'single' && activeSet.size > 0;
  const showReset = activeSet.size > 0 && (mode !== 'single' || singlePicked);
  const showRevealAll = mode === 'combo' && activeSet.size < cards.length;
  const reserveFooter = mode === 'single' && cardCount === 1;
  const showFooter = showReset || showRevealAll || reserveFooter;
  const resolvedLayoutClass = layoutClass(mode === 'single' ? 'horizontal' : layoutMode || optionLayout, visibleCount);
  const singleFlipStyle = singleFlipVars
    ? ({
        '--random-flip-enter-x': `${singleFlipVars.x}px`,
        '--random-flip-enter-y': `${singleFlipVars.y}px`,
        '--random-flip-enter-scale': String(singleFlipVars.scale),
      } as Record<string, string>)
    : undefined;

  useLayoutEffect(() => {
    if (!singleMeasuring || !activeIds[0]) return;
    const source = singleSourceRect.current;
    const target = readRect(gridRef.current);
    if (!source || !target) {
      setSingleFlipVars({ x: 0, y: 0, scale: 0.58 });
      return;
    }
    const sourceCenterX = source.left + source.width / 2;
    const sourceCenterY = source.top + source.height / 2;
    const targetCenterX = target.left + target.width / 2;
    const targetCenterY = target.top + target.height / 2;
    const scale = Math.max(0.2, Math.min(1, source.width / target.width));
    setSingleFlipVars({
      x: sourceCenterX - targetCenterX,
      y: sourceCenterY - targetCenterY,
      scale,
    });
  }, [activeIds, singleMeasuring]);

  useEffect(() => {
    return () => {
      if (flipAnimationTimer.current) clearTimeout(flipAnimationTimer.current);
      if (singleExitTimer.current) clearTimeout(singleExitTimer.current);
      if (singleFocusTimer.current) clearTimeout(singleFocusTimer.current);
      if (singleCopyTimer.current) clearTimeout(singleCopyTimer.current);
      if (singleSettleTimer.current) clearTimeout(singleSettleTimer.current);
    };
  }, []);

  const playFlipAnimation = (ids: string[]) => {
    if (flipAnimationTimer.current) clearTimeout(flipAnimationTimer.current);
    setAnimatingFlipIds(ids);
    flipAnimationTimer.current = setTimeout(() => {
      setAnimatingFlipIds([]);
    }, 280);
  };

  const handleFlip = (item: FlipItem) => {
    if (mode === 'single') {
      if (activeSet.size > 0) return;
      setSingleExitId(null);
      setSingleFocusId(null);
      setSingleCopyVisibleId(null);
      setSingleFocusSettledId(null);
      setSingleFlipVars(null);
      singleSourceRect.current = readRect(cardRefs.current[item.id]);
      if (singleExitTimer.current) clearTimeout(singleExitTimer.current);
      if (singleFocusTimer.current) clearTimeout(singleFocusTimer.current);
      if (singleCopyTimer.current) clearTimeout(singleCopyTimer.current);
      if (singleSettleTimer.current) clearTimeout(singleSettleTimer.current);
      setInternalFlippedIds([item.id]);
      playFlipAnimation([item.id]);
      singleExitTimer.current = setTimeout(() => {
        setSingleExitId(item.id);
      }, 30);
      singleFocusTimer.current = setTimeout(() => {
        setSingleFocusId(item.id);
        singleCopyTimer.current = setTimeout(() => {
          setSingleCopyVisibleId(item.id);
        }, 120);
        singleSettleTimer.current = setTimeout(() => {
          setSingleFocusSettledId(item.id);
        }, 560);
      }, 320);
      onSelect?.(item.id, item);
      return;
    }
    if (activeSet.has(item.id)) return;
    const nextIds = activeSet.has(item.id) ? [...activeSet] : [...activeSet, item.id];
    setInternalFlippedIds(nextIds);
    playFlipAnimation([item.id]);
    onSelect?.(item.id, item);
  };

  const handleReset = () => {
    if (flipAnimationTimer.current) clearTimeout(flipAnimationTimer.current);
    if (singleExitTimer.current) clearTimeout(singleExitTimer.current);
    if (singleFocusTimer.current) clearTimeout(singleFocusTimer.current);
    if (singleCopyTimer.current) clearTimeout(singleCopyTimer.current);
    if (singleSettleTimer.current) clearTimeout(singleSettleTimer.current);
    setAnimatingFlipIds([]);
    setSingleExitId(null);
    setSingleFocusId(null);
    setSingleCopyVisibleId(null);
    setSingleFocusSettledId(null);
    setSingleFlipVars(null);
    singleSourceRect.current = null;
    setInternalFlippedIds([]);
    onReset?.();
  };

  const handleRevealAll = () => {
    const nextIds = cards.map((item) => item.id);
    playFlipAnimation(cards.filter((item) => !activeSet.has(item.id)).map((item) => item.id));
    setInternalFlippedIds(nextIds);
    onRevealAll?.();
  };

  return (
    <View
      className={`widget-root random-flip-count-${visibleCount} ${ratioClass(resolvedOptionRatio)} ${resolvedLayoutClass}${singlePicked ? ' random-flip-single-picked' : ''}${singleCopyHidden ? ' random-flip-single-copy-hidden' : ''}${singleMeasuring ? ' random-flip-single-measuring' : ''}${singleEntering ? ` random-flip-single-entering random-flip-source-count-${cardCount} random-flip-enter-from-${singleSourceIndex}` : ''}${showFooter ? ' has-widget-footer' : ''}`}
    >
      <View className="widget-header">
        <View className="random-flip-header-copy">
          {pickedItem ? (
            <View className="random-flip-answer-copy">
              <Text className="recipe-text random-flip-answer-category">{pickedItem.category}</Text>
              <Text className="recipe-text random-flip-answer-result">{pickedItem.result}</Text>
            </View>
          ) : (
            <Text className="recipe-text random-flip-instruction">{instruction || copy.instruction}</Text>
          )}
        </View>
      </View>
      <View className="widget-body" __lynx_timing_flag="__lynx_timing_actual_fmp">
        <View className="random-flip-root">
          <View className="random-flip-stage">
            <View ref={gridRef} className={`random-flip-grid random-flip-count-${visibleCount} ${resolvedLayoutClass}`} style={singleFlipStyle}>
              {visibleCards.map((item, index) => (
                <FlipCardView
                  key={item.id}
                  item={item}
                  mode={mode}
                  displayIndex={index}
                  flipped={activeSet.has(item.id)}
                  animateFlip={revealState === 'idle' && animatingFlipSet.has(item.id)}
                  imageResult={activeSet.has(item.id)}
                  showImageCaption={mode === 'combo' && activeSet.has(item.id)}
                  locked={singleLocked && !activeSet.has(item.id)}
                  exiting={singleExitStarted && !singlePicked && !activeSet.has(item.id)}
                  cardRef={(node) => {
                    if (node) cardRefs.current[item.id] = node;
                    else delete cardRefs.current[item.id];
                  }}
                  placementClass={rowPlacementClass(visibleCount, index)}
                  onFlip={handleFlip}
                />
              ))}
            </View>
          </View>
        </View>
      </View>
      {showFooter ? (
        <View className="widget-footer">
          <View className="random-flip-action-row">
            {showReset ? (
              <View className="random-flip-action" onClick={handleReset}>
                <Text className="recipe-text random-flip-action-text">重新抽一次</Text>
              </View>
            ) : null}
            {showRevealAll ? (
              <View className="random-flip-action is-primary" onClick={handleRevealAll}>
                <Text className="recipe-text random-flip-action-text">全部揭晓</Text>
              </View>
            ) : null}
          </View>
        </View>
      ) : null}
    </View>
  );
}
