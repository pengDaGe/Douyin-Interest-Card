import { useState } from 'react';
import { View, Text } from '@tarojs/components';
import './example.css';

type TarotLayout = 'auto' | 'horizontal' | 'grid' | 'cross' | 'arc';
type TarotTheme = 'dark' | 'light';
type TarotOrientation = 'mixed' | 'upright';
type TarotRevealMode = 'single' | 'overall';
type TarotCard = {
  id: string;
  position: string;
  keyword: string;
  reading: string;
  frontImage?: string;
  reversed?: boolean;
};
type TarotCount = 3 | 4 | 5;
type Props = {
  count?: TarotCount;
  layout?: TarotLayout;
  theme?: TarotTheme;
  orientation?: TarotOrientation;
  question?: string;
  cardBackImage?: string;
  lightCardBackImage?: string;
  revealMode?: TarotRevealMode;
  overallReading?: string;
  selectedId?: string;
  onSelect?: (id: string, card?: TarotCard) => void;
  onReset?: () => void;
  onRevealAll?: () => void;
  cards?: TarotCard[];
};

const defaultCards: Record<TarotCount, TarotCard[]> = {
  3: [
    { id: 'past', position: '过去', keyword: '根源', reading: '这张牌指向问题形成的起点。先承认已经发生的经验，再把真正有用的部分留下。' },
    { id: 'present', position: '现在', keyword: '核心', reading: '这张牌代表当下最需要看清的核心。把注意力放回正在发生的选择，答案会更明确。' },
    { id: 'future', position: '未来', keyword: '走向', reversed: true, reading: '这张牌提示接下来的趋势会先经过调整。放慢节奏，避免让旧判断牵引新的决定。' },
  ],
  4: [
    { id: 'issue', position: '问题', keyword: '现状', reading: '这张牌说明问题的表层与实际状态。先确认自己真正想解决的是什么，再推进下一步。' },
    { id: 'block', position: '阻碍', keyword: '张力', reversed: true, reading: '这张牌显示阻力来自节奏不一致。不要急着证明结论，先拆掉让你反复犹豫的限制。' },
    { id: 'resource', position: '资源', keyword: '助力', reading: '这张牌代表可以依靠的资源。你已经具备推进所需的条件，只需要重新排列优先级。' },
    { id: 'advice', position: '建议', keyword: '行动', reading: '这张牌给出行动建议。选择一个最小但确定的动作，会比继续等待完整答案更有效。' },
  ],
  5: [
    { id: 'above', position: '上方', keyword: '意识', reading: '这张牌回应你心里已经知道、但还没有说出口的部分。把它说清楚，判断会更稳定。' },
    { id: 'left', position: '左侧', keyword: '过去', reversed: true, reading: '这张牌提醒过去的模式正在影响选择。先从旧经验里抽离出来，再看当前关系。' },
    { id: 'center', position: '中心', keyword: '答案', reading: '这张牌落在牌阵核心，说明答案不在外部确认里，而在你愿意承担的那个选择里。' },
    { id: 'right', position: '右侧', keyword: '趋势', reading: '这张牌显示趋势正在打开。保持清晰边界，机会会以更可操作的方式出现。' },
    { id: 'below', position: '下方', keyword: '落点', reversed: true, reading: '这张牌指向最终落点。先处理没有落地的承诺，再让新的计划进入执行。' },
  ],
};

const defaultSingleQuestion = '心中默念问题，凭直觉任抽一张牌';
const defaultOverallQuestion = '心中默念问题，翻开下方塔罗牌';

function normalizeCount(value?: number): TarotCount {
  if (!value || value <= 3) return 3;
  if (value >= 5) return 5;
  return 4;
}

function normalizeCountForMode(value: number | undefined, revealMode: TarotRevealMode): TarotCount {
  const normalized = normalizeCount(value);
  return revealMode === 'overall' && normalized === 5 ? 4 : normalized;
}

function layoutFor(count: TarotCount, layout: TarotLayout) {
  if (count === 3) return 'horizontal';
  if (count === 4) return 'grid';
  if (count === 5) return layout === 'arc' ? 'arc' : 'cross';
  if (layout === 'arc') return 'arc';
  if (layout === 'horizontal') return 'horizontal';
  return 'cross';
}

function orientationLabel(card: TarotCard, orientation: TarotOrientation) {
  return orientation === 'mixed' && card.reversed ? '逆位' : '正位';
}

function cssUrl(value: string) {
  return `url("${value.replace(/"/g, '')}")`;
}

function TarotCardView({ card, index, orientation, onSelect }: {
  card: TarotCard;
  index: number;
  orientation: TarotOrientation;
  onSelect: (card: TarotCard) => void;
}) {
  const reversed = orientation === 'mixed' && card.reversed;
  const wrapClassName = ['tarot-card-wrap', `tarot-slot-${index + 1}`].join(' ');
  const className = ['tarot-card', reversed ? 'is-reversed' : ''].filter(Boolean).join(' ');
  return (
    <View className={wrapClassName} onClick={() => onSelect(card)}>
      <View className={className}>
        <View className="tarot-card-inner">
          <View className="tarot-card-face tarot-card-back" />
        </View>
      </View>
    </View>
  );
}

function TarotFlippedCardView({ card, index, orientation, animate, onSelect }: {
  card: TarotCard;
  index: number;
  orientation: TarotOrientation;
  animate?: boolean;
  onSelect?: (card: TarotCard) => void;
}) {
  const reversed = orientation === 'mixed' && card.reversed;
  const wrapClassName = ['tarot-card-wrap', `tarot-slot-${index + 1}`].join(' ');
  const className = ['tarot-card', 'is-flipped', animate ? 'is-new-flip' : '', reversed ? 'is-reversed' : ''].filter(Boolean).join(' ');
  const frontClassName = ['tarot-card-face', 'tarot-card-front', 'tarot-result-art', card.frontImage ? 'has-front-image' : ''].filter(Boolean).join(' ');
  const frontStyle = card.frontImage ? { '--tarot-card-front-image': cssUrl(card.frontImage) } as Record<string, string> : undefined;
  return (
    <View className={wrapClassName} onClick={() => onSelect?.(card)}>
      <View className={className}>
        <View className="tarot-card-inner">
          <View className="tarot-card-face tarot-card-back" />
          <View className={frontClassName} style={frontStyle}>
            <View className="tarot-front-orbit" />
            <View className="tarot-front-symbol" />
          </View>
        </View>
      </View>
    </View>
  );
}

function TarotResultView({ card, orientation, onReset }: { card: TarotCard; orientation: TarotOrientation; onReset: () => void }) {
  const frontClassName = ['tarot-card-face', 'tarot-card-front', 'tarot-result-art', card.frontImage ? 'has-front-image' : ''].filter(Boolean).join(' ');
  const frontStyle = card.frontImage ? { '--tarot-card-front-image': cssUrl(card.frontImage) } as Record<string, string> : undefined;
  return (
    <View className="tarot-result-page">
      <View className="tarot-result-title">
        <Text className="recipe-text tarot-result-name">{card.position}</Text>
        <Text className="recipe-text tarot-result-orientation">{orientationLabel(card, orientation)}</Text>
      </View>
      <View className="tarot-result-card-image">
        <View className="tarot-card tarot-card-result is-picked is-flipped is-new-flip">
          <View className="tarot-card-inner">
            <View className="tarot-card-face tarot-card-back" />
            <View className={frontClassName} style={frontStyle}>
              <View className="tarot-front-orbit" />
              <View className="tarot-front-symbol" />
            </View>
          </View>
        </View>
      </View>
      <Text className="recipe-text tarot-result-reading">{card.reading}</Text>
      <View className="tarot-redraw-button" onClick={onReset}>
        <Text className="recipe-text tarot-redraw-text">再抽一次</Text>
      </View>
    </View>
  );
}

function overallText(cards: TarotCard[], custom?: string) {
  if (custom) return custom;
  const positions = cards.map((card) => card.position).join('、');
  return `这组牌的总体讯息集中在${positions}之间的联动。先看清当下真正的阻力，再把可执行的选择落到一个具体行动上。`;
}

function TarotOverallView({ cards, orientation, reading, onReset }: {
  cards: TarotCard[];
  orientation: TarotOrientation;
  reading?: string;
  onReset: () => void;
}) {
  return (
    <View className="tarot-overall-panel">
      <View className="tarot-overall-title">
        <Text className="recipe-text tarot-overall-name">总体解读</Text>
        <Text className="recipe-text tarot-overall-meta">
          {cards.map((card) => `${card.position}${orientationLabel(card, orientation)}`).join(' · ')}
        </Text>
      </View>
      <Text className="recipe-text tarot-overall-reading">{overallText(cards, reading)}</Text>
      <View className="tarot-redraw-button" onClick={onReset}>
        <Text className="recipe-text tarot-redraw-text">再抽一次</Text>
      </View>
    </View>
  );
}

export default function TarotSpread({
  count,
  layout = 'auto',
  theme = 'dark',
  orientation = 'mixed',
  question = defaultSingleQuestion,
  cardBackImage,
  lightCardBackImage,
  revealMode = 'single',
  overallReading,
  selectedId,
  onSelect,
  onReset,
  onRevealAll,
  cards,
}: Props) {
  const [internalSelectedId, setInternalSelectedId] = useState<string | undefined>(selectedId);
  const [overallFlippedIds, setOverallFlippedIds] = useState<string[]>([]);
  const [lastFlippedId, setLastFlippedId] = useState<string | undefined>();
  const isOverallMode = revealMode === 'overall';
  const cardCount = normalizeCountForMode(count, revealMode);
  const resolvedLayout = layoutFor(cardCount, layout);
  const items = (cards && cards.length ? cards : defaultCards[cardCount]).slice(0, cardCount);
  const allOverallRevealed = isOverallMode && overallFlippedIds.length >= items.length;
  const pickedId = selectedId !== undefined ? selectedId : internalSelectedId;
  const validPickedId = items.some((item) => item.id === pickedId) ? pickedId : undefined;
  const selectedCard = !isOverallMode && validPickedId ? items.find((item) => item.id === validPickedId) : undefined;
  const instructionText = isOverallMode && question === defaultSingleQuestion ? defaultOverallQuestion : question;
  const handleSelect = (card: TarotCard) => {
    if (isOverallMode) return;
    setLastFlippedId(card.id);
    setInternalSelectedId(card.id);
    onSelect?.(card.id, card);
  };
  const handleOverallSelect = (card: TarotCard) => {
    if (!isOverallMode || overallFlippedIds.includes(card.id)) return;
    setLastFlippedId(card.id);
    const nextIds = [...overallFlippedIds, card.id];
    setOverallFlippedIds(nextIds);
    if (nextIds.length >= items.length) onRevealAll?.();
  };
  const handleReset = () => {
    setInternalSelectedId(undefined);
    setOverallFlippedIds([]);
    setLastFlippedId(undefined);
    onSelect?.('');
    onReset?.();
  };
  const rootStyle = {
    '--tarot-card-back-image-dark': cssUrl(cardBackImage || './tarot-card-back.png'),
    '--tarot-card-back-image-light': cssUrl(lightCardBackImage || './tarot-card-back-light.png'),
  } as Record<string, string>;
  const resultActive = Boolean(selectedCard || allOverallRevealed);
  return (
    <View className={`widget-root tarot-${theme} option-count-${cardCount}${resultActive ? ' is-result' : ''}${allOverallRevealed ? ' is-overall-result' : ''}${isOverallMode ? ' is-overall-play' : ' is-single-play'}`} style={rootStyle}>
      <View className="widget-header">
        <View className="tarot-header-copy">
          {resultActive ? null : <Text className="recipe-text tarot-question">{instructionText}</Text>}
        </View>
      </View>
      <View className="widget-body" __lynx_timing_flag="__lynx_timing_actual_fmp">
        <View className="tarot-root">
          <View className="tarot-stage">
            <View className={`tarot-spread tarot-count-${cardCount} tarot-layout-${resolvedLayout}${selectedCard ? ' tarot-picked' : ''}${allOverallRevealed ? ' tarot-overall-picked' : ''}`}>
              {selectedCard ? (
                <TarotResultView card={selectedCard} orientation={orientation} onReset={handleReset} />
              ) : allOverallRevealed ? (
                <>
                  <View className={`tarot-overall-spread tarot-count-${cardCount} tarot-layout-${resolvedLayout}`}>
                    {items.map((card, index) => (
                      <TarotFlippedCardView card={card} index={index} orientation={orientation} animate={card.id === lastFlippedId} />
                    ))}
                  </View>
                  <TarotOverallView cards={items} orientation={orientation} reading={overallReading} onReset={handleReset} />
                </>
              ) : isOverallMode ? (
                <>
                  {items.map((card, index) => {
                    const flipped = overallFlippedIds.includes(card.id);
                    return flipped ? (
                      <TarotFlippedCardView card={card} index={index} orientation={orientation} animate={card.id === lastFlippedId} />
                    ) : (
                      <TarotCardView
                        card={card}
                        index={index}
                        orientation={orientation}
                        onSelect={handleOverallSelect}
                      />
                    );
                  })}
                  <View className="tarot-overall-hint">
                    <Text className="recipe-text tarot-overall-hint-text">逐张翻开全部塔罗牌后查看总体解读</Text>
                  </View>
                </>
              ) : (
                <>
                  {items.map((card, index) => (
                    <TarotCardView
                      card={card}
                      index={index}
                      orientation={orientation}
                      onSelect={handleSelect}
                    />
                  ))}
                </>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
