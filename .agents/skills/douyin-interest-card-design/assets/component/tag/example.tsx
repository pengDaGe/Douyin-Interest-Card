import { View, Text, Svg } from '@tarojs/components';
import './example.css';

type TagKind = 'text' | 'action';
type TagLevel = 'primary' | 'secondary' | 'tertiary';
type TagStyle = 'filled' | 'outline';
type TagSize = 'large' | 'medium' | 'small';
type TagItem = {
  id: string;
  label: string;
  kind?: TagKind;
  level?: TagLevel;
  style?: TagStyle;
  icon?: 'place';
};
type Props = {
  items: TagItem[];
  size?: TagSize;
  pressedId?: string;
  onAction?: (id: string) => void;
};

const PLACE_ICON = '<svg viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5c-4.14 0-7.5 3.2-7.5 7.14 0 5.4 5.72 11 6.85 12.06.37.35.93.35 1.3 0 1.13-1.06 6.85-6.66 6.85-12.06C19.5 5.7 16.14 2.5 12 2.5Zm0 10.9a3.45 3.45 0 1 0 0-6.9 3.45 3.45 0 0 0 0 6.9Z" clip-rule="evenodd"/></svg>';
const ARROW_ICON = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 6 6 6-6 6"/></svg>';

function iconSvg(icon?: TagItem['icon']) {
  if (icon === 'place') return PLACE_ICON;
  return '';
}

function classFor(item: TagItem) {
  const kind = item.kind || 'text';
  if (kind === 'action') return `tag-action-${item.level || 'secondary'} tag-kind-action`;
  return item.style === 'outline'
    ? `tag-outline-${item.level || 'secondary'}`
    : `tag-filled-${item.level || 'tertiary'}`;
}

// Parent layout decides where tags sit. Keep one primary/action tag per semantic region.
export default function Tag({ items, size = 'medium', pressedId, onAction }: Props) {
  if (!items.length) return null;
  return (
    <View className={`tag-list tag-size-${size}`}>
      {items.map((item) => {
        const isAction = item.kind === 'action';
        const icon = size === 'small' ? '' : iconSvg(item.icon);
        return (
          <View
            key={item.id}
            className={`tag-item ${classFor(item)} ${icon ? 'has-icon' : ''} ${pressedId === item.id ? 'is-pressed' : ''}`}
            onClick={isAction && onAction ? () => onAction(item.id) : undefined}
          >
            {icon ? <Svg className="tag-icon" content={icon} /> : null}
            <Text className="recipe-text tag-text">{item.label}</Text>
            {isAction ? <Svg className="tag-arrow" content={ARROW_ICON} /> : null}
            <View className="tag-press-mask" />
          </View>
        );
      })}
    </View>
  );
}
