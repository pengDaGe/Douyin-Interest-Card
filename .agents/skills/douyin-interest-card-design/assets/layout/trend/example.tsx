import { View, Text } from '@tarojs/components';
import './example.css';

type Props = { title?: string; value: string; unit: string; delta: string; analysis: string; signals?: string[]; actionLabel?: string; onAction?: () => void };

export default function Trend({ title, value, unit, delta, analysis, signals, actionLabel, onAction }: Props) {
  return <View className="widget-root">
    {title ? <View className="widget-header">
      <Text className="recipe-text pattern-title">{title}</Text>
    </View> : null}
    <View className="widget-body" __lynx_timing_flag="__lynx_timing_actual_fmp">
      <View className="trend-metric">
        <Text className="recipe-text trend-value">{value}</Text>
        <Text className="recipe-text trend-unit">{unit}</Text>
        <Text className="recipe-text trend-delta">{delta}</Text>
      </View>
      <Text className="recipe-text trend-analysis">{analysis}</Text>
      {signals?.length ? <View className="signal-list">{signals.map((signal, index) => <View className="signal" key={index}><Text className="signal-label">{signal}</Text></View>)}</View> : null}
    </View>
    {actionLabel && onAction ? <View className="widget-footer"><View className="widget-primary-cta" onClick={onAction}><Text className="widget-primary-cta-text">{actionLabel}</Text></View></View> : null}
  </View>;
}
