import { useEffect, useRef } from 'react';
import { View, Text, Image } from '@tarojs/components';
import './example.css';

type Option = { id: string; label: string };
type Explanation = { tag?: string; text?: string; count?: string };
type Analysis = { selectedLabel: string; correctLabel: string; text: string; showNext?: boolean };
type Props = {
  optionLayout?: 'stack' | 'grid';
  questionLayout?: 'stack' | 'inline';
  question: string;
  image?: string;
  imageRatio?: '1-1' | '4-3';
  questionTextMode?: 'short' | 'long';
  options: Option[];
  selectedId?: string;
  correctId?: string;
  answerResult?: 'idle' | 'correct' | 'wrong';
  onSelect: (id: string) => void;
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

// Replace the page's visual return. Keep its data loading logic and app.css.
export default function IllustratedTest({
  question,
  image,
  imageRatio = '4-3',
  questionTextMode = 'short',
  options,
  selectedId,
  correctId,
  answerResult = 'idle',
  onSelect,
  explanation,
  analysis,
  onAnalysisNext,
  current,
  total,
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
  optionLayout,
  questionLayout,
}: Props) {
  const correctAdvanceScheduled = useRef(false);
  const showFooter = current != null && total != null;
  const disablePrev = prevDisabled ?? current === 1;
  const disableNext = nextDisabled ?? !selectedId;
  const showAnalysis = Boolean(analysis) && answerResult === 'wrong';
  const showCount = Boolean(explanation?.count) && !showFooter;
  const showHeader = Boolean(explanation && (explanation.tag || explanation.text || showCount));
  const hasLongLabel = options.some((option) => Array.from(option.label).length > 7);
  const stackOptions = optionLayout != null ? optionLayout === 'stack' : !image || hasLongLabel || options.length === 2;
  const useInlineQuestionLayout =
    questionLayout != null
      ? questionLayout === 'inline'
      : Boolean(image) && showHeader && showFooter && (questionTextMode === 'long' || (hasLongLabel && options.length === 4));
  const showAnalysisNext = showAnalysis && !showFooter && analysis?.showNext !== false;
  const imageRatioClass = image
    ? imageRatio === '1-1'
      ? 'content-image-ratio-1-1'
      : 'content-image-ratio-4-3'
    : '';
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
      className={`widget-root ${stackOptions ? 'illustrated-stack' : 'illustrated-grid'} ${image ? 'content-image' : 'content-text'} ${image && useInlineQuestionLayout ? 'question-layout-inline' : ''} ${questionTextMode === 'long' ? 'question-text-long' : ''} ${imageRatioClass} ${answerResultClass} ${showHeader ? 'has-explanation' : ''} ${showAnalysis ? 'show-answer-analysis' : ''}`}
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
      <View className="widget-body test-body" __lynx_timing_flag="__lynx_timing_actual_fmp">
        <View className="test-content-area">
          <View className="question-stage">
            {image ? (
              <View className="question-image">
                <Image className="question-image-content" src={image} mode="aspectFill" />
              </View>
            ) : null}
            <Text className="recipe-text question-title">{question}</Text>
          </View>
          <View className="test-action-area">
            {showAnalysis && analysis ? <AnalysisPanel analysis={analysis} showNext={showAnalysisNext} onNext={onAnalysisNext} /> : null}
            <View className="illustrated-option-list">
              {options.map((option, index) => {
                const selected = selectedId === option.id;
                const isCorrect = showOptionChrome && correctId === option.id;
                const isWrong = showOptionChrome && selected && answerResult === 'wrong';
                return (
                  <View
                    key={option.id}
                    className={`illustrated-option ${selected ? 'is-selected' : ''} ${isCorrect ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}`}
                    onClick={() => onSelect(option.id)}
                  >
                    <Text className="recipe-text illustrated-option-mark">{`${String.fromCharCode(65 + index)}.`}</Text>
                    <Text className="recipe-text illustrated-option-label">{option.label}</Text>
                  </View>
                );
              })}
            </View>
          </View>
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
