import { View, Text, Image, Svg } from '@tarojs/components';
import './example.css';

type Place = {
  id: string;
  name: string;
  cover: string;
  distance: string;
  address: string;
  addressLines?: string[];
  rating?: string;
  tags?: string[];
};
type FieldCount = 1 | 2 | 3;
type Props = { items: Place[]; onOpen: (id: string) => void; fields?: FieldCount };

const FIELD_CLASS = ['place-fields-1', 'place-fields-2', 'place-fields-3'] as const;
const PIN_ICON = '<svg viewBox="0 0 16 16"><path d="M8 14s4.5-4.3 4.5-8A4.5 4.5 0 0 0 3.5 6C3.5 9.7 8 14 8 14Z"/><circle cx="8" cy="6" r="1.6"/></svg>';

function resolveFields(items: Place[], fields?: number): FieldCount {
  if (fields === 1 || fields === 2 || fields === 3) return fields;
  const sample = items.find(item => item.tags?.length || item.rating) || items[0];
  if (sample?.tags?.length) return 3;
  if (sample?.rating) return 2;
  return 1;
}

function scoreLabel(rating?: string) {
  if (!rating) return '';
  return /分$/.test(rating) ? rating : `${rating.replace(/^评分\s*/, '')}分`;
}

function Distance({ distance, inline }: { distance: string; inline?: boolean }) {
  const body = <>
    <Svg className="place-distance-icon" content={PIN_ICON} />
    <Text className="recipe-text place-distance-value">{distance}</Text>
  </>;
  if (inline) return <View className="place-distance-inline">{body}</View>;
  return <View className="place-distance">{body}</View>;
}

function PlaceMeta({ item, fields }: { item: Place; fields: FieldCount }) {
  if (fields === 1) {
    return <View className="place-meta place-meta-address-wrap">
      <View className="place-address place-address-wrap">
        <Distance distance={item.distance} inline />
        <Text className="recipe-text place-address">{item.address}</Text>
      </View>
    </View>;
  }
  if (fields === 2) {
    const lines = (item.addressLines?.length ? item.addressLines : [item.address]).slice(0, 2);
    return <View className="place-meta place-meta-address-preview">
      <Distance distance={item.distance} />
      <Text className="recipe-text place-address place-address-line place-address-line-first">{lines[0]}</Text>
      {lines[1] ? <Text className="recipe-text place-address place-address-line place-address-line-second">{lines[1]}</Text> : null}
    </View>;
  }
  return <View className="place-meta">
    <Distance distance={item.distance} />
    <Text className="recipe-text place-address">{item.address}</Text>
  </View>;
}

export default function PlaceList({ items, onOpen, fields }: Props) {
  const fieldCount = resolveFields(items, fields);
  return <View className={`entity-list place-list ${FIELD_CLASS[fieldCount - 1]}`}>
    {items.map(item => <View key={item.id} className="place-card" onClick={() => onOpen(item.id)}>
      <Image className="place-cover" src={item.cover} mode="aspectFill" />
      <View className="place-copy">
        <View className="place-title-row">
          <Text className="recipe-text place-name">{item.name}</Text>
          {fieldCount === 2 && item.rating ? <View className="place-score-tag"><Text className="place-score-label">{scoreLabel(item.rating)}</Text></View> : null}
        </View>
        {fieldCount === 3 && (item.rating || item.tags?.length) ? <View className="place-tag-row">
          {item.rating ? <View className="place-score-tag"><Text className="place-score-label">{scoreLabel(item.rating)}</Text></View> : null}
          {(item.tags || []).slice(0, 3).map(tag => <View key={tag} className="place-review-tag"><Text className="recipe-text place-review-tag-label">{Array.from(tag).slice(0, 5).join('')}</Text></View>)}
        </View> : null}
        <PlaceMeta item={item} fields={fieldCount} />
      </View>
    </View>)}
  </View>;
}
