import { View, Text, Image } from '@tarojs/components';
import './example.css';

type Party = { name: string; image: string };
type Props = { left: Party; right: Party; meta?: string };

export default function Comparison({ left, right, meta }: Props) {
  return <View className={`comparison-row ${meta ? 'has-meta' : 'no-meta'}`}>
    <View className="comparison-main">
      <View className="comparison-matchline">
        <View className="comparison-party comparison-party-left">
          <Image className="comparison-avatar" src={left.image} mode="aspectFill" />
          <Text className="recipe-text comparison-name">{left.name}</Text>
        </View>
        <Text className="recipe-text comparison-vs">VS</Text>
        <View className="comparison-party comparison-party-right">
          <Text className="recipe-text comparison-name">{right.name}</Text>
          <Image className="comparison-avatar" src={right.image} mode="aspectFill" />
        </View>
      </View>
      {meta ? <Text className="recipe-text comparison-meta">{meta}</Text> : null}
    </View>
  </View>;
}
