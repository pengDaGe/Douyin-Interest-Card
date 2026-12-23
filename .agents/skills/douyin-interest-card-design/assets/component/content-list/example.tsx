import { View, Text, Image } from '@tarojs/components';
import './example.css';

type Item = {
  id: string;
  title: string;
  description: string;
  cover: string;
  author?: string;
  avatar?: string;
  likes?: string;
};
type FieldCount = 1 | 3 | 4 | 5;
type Props = { items: Item[]; onOpen: (id: string) => void; fields?: FieldCount };

const FIELD_CLASS = {
  1: 'content-fields-1',
  3: 'content-fields-3',
  4: 'content-fields-4',
  5: 'content-fields-5',
} as const;

function resolveFields(items: Item[], fields?: number): FieldCount {
  if (fields === 1 || fields === 3 || fields === 4 || fields === 5) return fields;
  const sample = items.find(item => item.author || item.likes) || items[0];
  if (sample?.author && sample?.likes) return 4;
  if (sample?.author) return 3;
  if (sample?.likes) return 5;
  return 1;
}

export default function ContentList({ items, onOpen, fields }: Props) {
  const fieldCount = resolveFields(items, fields);
  const showAuthor = fieldCount === 3 || fieldCount === 4;
  const showLikes = fieldCount === 4 || fieldCount === 5;
  return <View className={`entity-list content-list ${FIELD_CLASS[fieldCount]}`}>
    {items.map(item => <View key={item.id} className="content-card" onClick={() => onOpen(item.id)}>
      <View className="content-copy">
        <View className="content-title-row"><Text className="recipe-text content-title">{item.title}</Text></View>
        <Text className="recipe-text content-description">{item.description}</Text>
        {showAuthor || showLikes ? <View className="content-meta-row">
          {showAuthor && item.author ? <View className="content-account">
            {item.avatar ? <Image className="content-avatar" src={item.avatar} mode="aspectFill" /> : null}
            <Text className="recipe-text content-author">{item.author}</Text>
          </View> : null}
          {showLikes && item.likes ? <View className="content-stats">
            <Text className="recipe-text content-like-mark">♡</Text>
            <Text className="recipe-text content-like-count">{item.likes}</Text>
          </View> : null}
        </View> : null}
      </View>
      <View className="content-thumb-wrap"><Image className="content-thumb" src={item.cover} mode="aspectFill" /></View>
    </View>)}
  </View>;
}
