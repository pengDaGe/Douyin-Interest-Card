import { View, Text, Svg } from '@tarojs/components';
import './example.css';

type Option = { id: string; label: string; votes?: string };
type Props = { options: Option[]; selectedId?: string; onVote: (id: string) => void; variant?: 'light' | 'complex' };

const VOTE_ARROW = '<svg viewBox="0 0 40 40"><path d="M7 20H31M22 10L32 20L22 30"/></svg>';

function voteNumber(votes?: string) {
  if (!votes) return 0;
  const n = parseInt(String(votes).replace(/[^\d]/g, ''), 10);
  return Number.isFinite(n) ? n : 0;
}

// Parent layout may choose where this voting block sits; this component owns no shell.
export default function Vote({ options, selectedId, onVote, variant = 'light' }: Props) {
  const voted = Boolean(selectedId);
  const total = options.reduce((sum, option) => sum + voteNumber(option.votes), 0);
  const countClass = options.length >= 4 ? 'option-count-4' : 'option-count-2';
  const variantClass = variant === 'complex' ? 'vote-complex' : 'vote-light';
  return <View className={`vote-list ${variantClass} ${voted ? 'vote-voted' : ''} ${countClass}`}>
    {options.map(option => {
      const fillWidth = total > 0 ? Math.round((voteNumber(option.votes) / total) * 100) : 0;
      return <View key={option.id} className={`vote-row ${option.id === selectedId ? 'is-selected' : ''}`} onClick={() => onVote(option.id)}>
        <View className="vote-fill" style={{ width: `${fillWidth}%` }} />
        {variant === 'complex' ? <View className="vote-icon"><Text>🦆</Text></View> : null}
        <Text className="recipe-text vote-row-label">{option.label}</Text>
        {voted && option.votes ? <Text className="recipe-text vote-count">{option.votes}</Text> : null}
        {variant === 'complex' ? <Svg className="vote-arrow" content={VOTE_ARROW} /> : null}
      </View>;
    })}
  </View>;
}
