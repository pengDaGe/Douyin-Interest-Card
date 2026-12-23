import { View, Text, Image } from '@tarojs/components';
import './example.css';

type Product = {
  id: string;
  name: string;
  image: string;
  price: string;
  originPrice?: string;
  description?: string;
  rating?: string;
  tags?: string[];
};
type Props = {
  items: Product[];
  onOpen: (id: string) => void;
  layout?: 'horizontal' | 'vertical';
  fields?: number;
};

const LAYOUT = { horizontal: 'product-list-horizontal', vertical: 'product-list-vertical' } as const;
const FIELD_CLASS = [
  'product-fields-1',
  'product-fields-2',
  'product-fields-3',
  'product-fields-4',
  'product-fields-5',
  'product-fields-6',
] as const;

function resolveFields(items: Product[], fields?: number) {
  if (fields && fields >= 1 && fields <= 6) return fields;
  const sample = items[0];
  if (!sample) return 1;
  const hasTags = !!(sample.tags && sample.tags.length);
  const hasDesc = !!sample.description;
  const hasRating = !!sample.rating;
  if (hasTags && hasDesc && hasRating) return 4;
  if (hasTags && !hasDesc && !hasRating) return 5;
  if (hasTags) return 4;
  if (hasDesc && hasRating) return 6;
  if (hasRating) return 2;
  if (hasDesc) return 3;
  return 1;
}

function showTags(fieldCount: number) {
  return fieldCount === 4 || fieldCount === 5;
}

function showDesc(fieldCount: number) {
  return fieldCount === 3 || fieldCount === 4 || fieldCount === 6;
}

function showRating(fieldCount: number) {
  return fieldCount === 2 || fieldCount === 4 || fieldCount === 6;
}

// Place directly in widget-body. Start with two items; omit unused fields.
export default function ProductList({ items, onOpen, layout = 'horizontal', fields }: Props) {
  const fieldCount = resolveFields(items, fields);
  return <View className={`entity-list product-list ${LAYOUT[layout]} ${FIELD_CLASS[fieldCount - 1]}`}>
    {items.map(item => <View key={item.id} className="product-card">
      <Image className="product-cover" src={item.image} mode="aspectFill" />
      <View className="product-copy">
        <Text className="recipe-text product-name">{item.name}</Text>
        {showTags(fieldCount) && item.tags?.length ? <View className="product-tags">{item.tags.map(tag => <Text key={tag} className="recipe-text product-tag">{tag}</Text>)}</View> : null}
        {showDesc(fieldCount) && item.description ? <Text className="recipe-text product-desc">{item.description}</Text> : null}
        {showRating(fieldCount) && item.rating ? <View className="product-rating">
          <Text className="recipe-text product-rating-text">{item.rating}</Text>
          <Text className="recipe-text product-rating-stars">★★★★★</Text>
        </View> : null}
        <View className="product-buy-row">
          <Text className="recipe-text product-price">{item.price}</Text>
          {item.originPrice ? <Text className="recipe-text product-origin-price">{item.originPrice}</Text> : null}
          <View className="product-buy-button" onClick={() => onOpen(item.id)}>
            <Text className="product-buy-label">查看</Text>
          </View>
        </View>
      </View>
    </View>)}
  </View>;
}
