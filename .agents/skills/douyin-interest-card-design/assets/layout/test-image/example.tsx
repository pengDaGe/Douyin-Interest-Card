import { useEffect, useRef } from 'react';
import { View, Text, Image } from '@tarojs/components';
import './example.css';

type Option = { id: string; label: string; image: string; subtitle?: string };
type Explanation = { tag?: string; text?: string; count?: string };
type Analysis = { selectedLabel: string; correctLabel: string; text: string; showNext?: boolean };
type Props = {
  question: string;
  options: Option[];
  selectedId?: string;
  correctId?: string;
  answerResult?: 'idle' | 'correct' | 'wrong';
  onSelect: (id: string) => void;
  labelMode?: 'overlay' | 'below';
  imageRatio?: '3-4' | '1-1' | '4-3';
  questionTextMode?: 'short' | 'long';
  explanation?: Explanation;
  analysis?: Analysis;
  onAnalysisNext?: () => void;
  current?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
};

function AnalysisPanel({ analysis, showNext, onNext }: { analysis: Analysis; showNext: boolean; onNext?: () => void }) {
  return (
    <View className="answer-analysis">
      <View className="answer-summary">
        <View className="answer-summary-item">
          <Text className="recipe-text answer-summary-value is-wrong">{`回答错误：${analysis.selectedLabel}`}</Text>
        </View>
        <View className="answer-summary-item">
          <Text className="recipe-text answer-summary-value is-correct">{`正确答案：${analysis.correctLabel}`}</Text>
        </View>
      </View>
      <Text className="recipe-text answer-analysis-text">{analysis.text}</Text>
      {showNext ? (
        <View className="answer-analysis-next" onClick={onNext}>
          <Text className="recipe-text answer-analysis-next-text">下一题</Text>
        </View>
      ) : null}
    </View>
  );
}

function resolveImageRatio(count: number, labelMode: 'overlay' | 'below', imageRatio: '3-4' | '1-1' | '4-3') {
  if (count >= 4 && labelMode === 'below') return '4-3';
  if (count >= 4 && imageRatio === '3-4') return '1-1';
  return imageRatio;
}

export default function ImageTest({
  question,
  options,
  selectedId,
  correctId,
  answerResult = 'idle',
  onSelect,
  labelMode = 'overlay',
  imageRatio = '3-4',
  questionTextMode = 'short',
  explanation,
  analysis,
  onAnalysisNext,
  current,
  total,
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
}: Props) {
  const correctAdvanceScheduled = useRef(false);
  const optionCount = options.length >= 4 ? 4 : 2;
  const fourBelow = optionCount === 4 && labelMode === 'below';
  const resolvedRatio = resolveImageRatio(optionCount, labelMode, imageRatio);
  const showFooter = current != null && total != null && !fourBelow;
  const disablePrev = prevDisabled ?? current === 1;
  const disableNext = nextDisabled ?? !selectedId;
  const showAnalysis = Boolean(analysis) && answerResult === 'wrong';
  const showCount = Boolean(explanation?.count) && !showFooter;
  const showHeader = Boolean(explanation && (explanation.tag || explanation.text || showCount));
  const showAnalysisNext = showAnalysis && !showFooter && analysis?.showNext !== false;
  const ratioClass =
    resolvedRatio === '1-1' ? 'is-ratio-1-1' : resolvedRatio === '4-3' ? 'is-ratio-4-3' : 'is-ratio-3-4';
  const labelRootClass = labelMode === 'below' ? 'image-label-below' : 'image-label-overlay';
  const answerResultClass =
    answerResult === 'wrong' ? 'answer-result-wrong' : answerResult === 'correct' ? 'answer-result-correct' : '';
  const showOptionChrome = answerResult === 'wrong' || answerResult === 'correct';

  useEffect(() => {
    if (answerResult !== 'correct') {
      correctAdvanceScheduled.current = false;
      return;
    }
    if (!onNext || correctAdvanceScheduled.current) return;
    correctAdvanceScheduled.current = true;
    const timer = setTimeout(onNext, 400);
    return () => clearTimeout(timer);
  }, [answerResult, onNext]);

  return (
    <View
      className={`widget-root option-count-${optionCount} ${labelRootClass} ${questionTextMode === 'long' ? 'question-text-long' : ''} ${answerResultClass} ${showHeader ? 'has-explanation' : ''} ${showAnalysis ? 'show-answer-analysis' : ''}`}
    >
      {showHeader ? (
        <View className="widget-header">
          <View className="test-explanation">
            {explanation?.tag ? <Text className="recipe-text test-explanation-tag">{explanation.tag}</Text> : null}
            {explanation?.text ? <Text className="recipe-text test-explanation-text">{explanation.text}</Text> : null}
            {showCount ? <Text className="recipe-text test-explanation-count">{explanation?.count}</Text> : null}
          </View>
        </View>
      ) : null}
      <View className="widget-body" __lynx_timing_flag="__lynx_timing_actual_fmp">
        <View className="test-content-area">
          <Text className="recipe-text question-title">{question}</Text>
          <View className={`image-option-grid ${ratioClass} is-label-${labelMode}`}>
            {options.map((option) => {
              const selected = selectedId === option.id;
              const isCorrect = showOptionChrome && correctId === option.id;
              const isWrong = showOptionChrome && selected && answerResult === 'wrong';
              return (
                <View
                  key={option.id}
                  className={`image-option ${selected ? 'is-selected' : ''} ${isCorrect ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}`}
                  onClick={() => onSelect(option.id)}
                >
                  <View className="image-option-media">
                    <Image className="image-option-media-content" src={option.image} mode="aspectFill" />
                  </View>
                  <View className="image-option-copy">
                    <Text className="recipe-text image-option-label">{option.label}</Text>
                    {labelMode !== 'overlay' && option.subtitle ? (
                      <Text className="recipe-text image-option-subtitle">{option.subtitle}</Text>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
          {showAnalysis && analysis ? <AnalysisPanel analysis={analysis} showNext={showAnalysisNext} onNext={onAnalysisNext} /> : null}
        </View>
      </View>
      {showFooter ? (
        <View className="widget-footer">
          <View className="question-navigation">
            <View
              className={`question-nav-link${disablePrev ? ' is-disabled' : ''}`}
              onClick={() => {
                if (disablePrev) return;
                onPrev?.();
              }}
            >
              <Text className="recipe-text">上一题</Text>
            </View>
            <Text className="recipe-text question-nav-index">{`${current}/${total}`}</Text>
            <View
              className={`question-nav-link${disableNext ? ' is-disabled' : ''}`}
              onClick={() => {
                if (disableNext) return;
                onNext?.();
              }}
            >
              <Text className="recipe-text">下一题</Text>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}
