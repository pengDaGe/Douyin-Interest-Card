import { View, Text, Svg } from '@tarojs/components';
import './example.css';

type Metric = { id: string; label: string; value: string; unit: string; delta?: string };
type Props = { items: Metric[]; title?: string; trendSvg?: string };

export default function Metrics({ items, title = '多指标', trendSvg }: Props) {
  const primary = items[0];
  if (!primary) return null;
  if (items.length > 1) {
    return (
      <View className="metrics-stage">
        <View className={`metrics-main metrics-multi metrics-count-${items.length}`}>
          <Text className="recipe-text metrics-label">{title}</Text>
          <View className="metrics-grid">
            {items.map((item) => (
              <View className="metrics-small" key={item.id}>
                <Text className="recipe-text metrics-item-label">{item.label}</Text>
                <View className="metrics-small-row">
                  <Text className="recipe-text metrics-item-value">{item.value}</Text>
                  <Text className="recipe-text metrics-item-unit">{item.delta ?? item.unit}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    );
  }
  return (
    <View className="metrics-stage">
      <View className={`metrics-main metrics-single ${trendSvg ? 'metrics-with-trend' : ''}`}>
        <View className="metrics-primary">
          <View className="metrics-chip">
            <Text className="metrics-chip-label">{primary.label}</Text>
          </View>
          <View className="metrics-value-row">
            <Text className="recipe-text metrics-value">{primary.value}</Text>
            <Text className="recipe-text metrics-unit">{primary.unit}</Text>
            {primary.delta ? <Text className="recipe-text metrics-delta">{primary.delta}</Text> : null}
          </View>
        </View>
        {trendSvg ? <Svg className="metrics-chart" content={trendSvg} /> : null}
      </View>
    </View>
  );
}
