import { View, Text, Svg } from '@tarojs/components';
import './example.css';

type TabBarVariant = 'primary' | 'secondary' | 'navigation' | 'immersive';
type TabBarTheme = 'light' | 'dark';
type TabBarItem = {
  id: string;
  label: string;
  icon?: boolean;
};
type Props = {
  items: TabBarItem[];
  activeId?: string;
  variant?: TabBarVariant;
  theme?: TabBarTheme;
  showDivider?: boolean;
  showAction?: boolean;
  showIcons?: boolean;
  onChange?: (id: string) => void;
  onAction?: () => void;
  onBack?: () => void;
};

const BACK_ICON = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15 5.5 8.5 12 15 18.5"/></svg>';
const MORE_ICON = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/></svg>';
const FILTER_ICON = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4 6h16l-6.4 7.2v4.6l-3.2 1.7v-6.3L4 6Z"/></svg>';
const TAB_ICON = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3.4 14.5 8l5.1.9-3.6 3.8.7 5.2L12 15.6l-4.7 2.3.7-5.2L4.4 8.9 9.5 8 12 3.4Z"/></svg>';

function classFor(variant: TabBarVariant, theme: TabBarTheme, showDivider?: boolean, showAction?: boolean) {
  return [
    'tab-bar',
    `tab-bar-${variant}`,
    `tab-bar-${theme}`,
    showDivider ? 'has-divider' : '',
    showAction ? 'has-action' : '',
  ].filter(Boolean).join(' ');
}

function itemClass(active: boolean, showIcon: boolean) {
  return ['tab-bar-item', active ? 'is-active' : '', showIcon ? 'has-icon' : ''].filter(Boolean).join(' ');
}

export default function TabBar({
  items,
  activeId,
  variant = 'primary',
  theme = 'light',
  showDivider = false,
  showAction = false,
  showIcons = false,
  onChange,
  onAction,
  onBack,
}: Props) {
  if (!items.length) return null;
  const active = activeId || items[0].id;
  const isNavigation = variant === 'navigation';
  const hasAction = showAction && variant === 'secondary';
  return (
    <View className={classFor(variant, theme, showDivider, hasAction)}>
      {isNavigation ? (
        <View className="tab-bar-side tab-bar-back" onClick={onBack}>
          <Svg className="tab-bar-action-icon" content={BACK_ICON} />
        </View>
      ) : null}
      <View className="tab-bar-track">
        {items.map((item) => {
          const itemActive = item.id === active;
          const withIcon = Boolean(showIcons && item.icon && variant === 'immersive');
          return (
            <View key={item.id} className={itemClass(itemActive, withIcon)} onClick={onChange ? () => onChange(item.id) : undefined}>
              {withIcon ? <Svg className="tab-bar-item-icon" content={TAB_ICON} /> : null}
              <Text className="recipe-text tab-bar-label">{item.label}</Text>
              <View className="tab-bar-indicator" />
            </View>
          );
        })}
      </View>
      {hasAction || isNavigation ? (
        <View className="tab-bar-side tab-bar-action" onClick={onAction}>
          <Svg className="tab-bar-action-icon" content={isNavigation ? MORE_ICON : FILTER_ICON} />
        </View>
      ) : null}
      {showDivider ? <View className="tab-bar-divider" /> : null}
    </View>
  );
}
