import { View, Text, Image } from '@tarojs/components';
import './example.css';

type Step = { id: string; title: string; body: string; image?: string };
type Props = { items: Step[] };

export default function Timeline({ items }: Props) {
  const withMedia = items.some(item => item.image);
  return <View className={`timeline-list ${withMedia ? 'timeline-media' : 'timeline-text'}`}>
    {items.map((item, index) => <View key={item.id} className={`timeline-item ${index === items.length - 1 ? 'is-last' : ''}`}>
      {index < items.length - 1 ? <View className="timeline-line" /> : null}
      <View className="timeline-marker" />
      <View className="timeline-copy">
        <Text className="recipe-text timeline-title">{item.title}</Text>
        <Text className="recipe-text timeline-description">{item.body}</Text>
      </View>
      {item.image ? <Image className="timeline-thumb" src={item.image} mode="aspectFill" /> : null}
    </View>)}
  </View>;
}
