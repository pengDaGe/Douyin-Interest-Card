import { useLayoutEffect, useRef, useState } from 'react';
import { View, Text } from '@tarojs/components';
import Comparison from '../../component/comparison/example';
import Vote from '../../component/vote/example';
import './example.css';

type Party = { name: string; image: string };
type Props = {
  prompt: string;
  left: Party;
  right: Party;
  options: { id: string; label: string; votes?: string }[];
  selectedId?: string;
  onVote: (id: string) => void;
  meta?: string;
  variant?: 'light' | 'complex';
};

export default function VoteComparison({ prompt, left, right, options, selectedId, onVote, meta, variant }: Props) {
  const rootRef = useRef<unknown>(null);
  const [sizeCapped, setSizeCapped] = useState(false);
  useLayoutEffect(() => {
    const measure = () => {
      const node = rootRef.current as { getBoundingClientRect?: () => { height: number } } | null;
      const height = node?.getBoundingClientRect?.().height || 0;
      if (height) setSizeCapped(height > 375);
    };
    measure();
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, []);
  const countClass = options.length >= 4 ? 'option-count-4' : 'option-count-2';
  return <View ref={rootRef} className={`widget-root ${countClass}${sizeCapped ? ' comparison-size-capped' : ''}`}>
    <View className="widget-header">
      <Text className="recipe-text vote-prompt">{prompt}</Text>
    </View>
    <View className="widget-body vote-comparison-slot" __lynx_timing_flag="__lynx_timing_actual_fmp">
      <View className="vote-comparison-center"><Comparison left={left} right={right} meta={meta} /></View>
    </View>
    <View className="widget-footer">
      <Vote options={options} selectedId={selectedId} onVote={onVote} variant={variant} />
    </View>
  </View>;
}
