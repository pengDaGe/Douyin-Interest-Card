import { View, Text, Svg } from '@tarojs/components';
import './example.css';

type ButtonVariant = 'square' | 'capsule' | 'text';
type ButtonLevel = 'primary' | 'secondary' | 'tertiary' | 'quaternary';
type ButtonSize = 'large' | 'medium' | 'small' | 'micro';
type IconMode = 'none' | 'left' | 'right' | 'only';
type ButtonState = 'idle' | 'pressed' | 'disabled' | 'loading';
type ActionButton = {
  id: string;
  label: string;
  variant?: ButtonVariant;
  level?: ButtonLevel;
  size?: ButtonSize;
  icon?: IconMode;
  state?: ButtonState;
};
type Props = {
  actions: ActionButton[];
  onAction?: (id: string) => void;
};

const PLUS_ICON = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M11 4.5a1 1 0 0 1 2 0V11h6.5a1 1 0 1 1 0 2H13v6.5a1 1 0 1 1-2 0V13H4.5a1 1 0 1 1 0-2H11V4.5Z"/></svg>';
const ARROW_ICON = '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="m9 5.5 6.5 6.5L9 18.5"/></svg>';

function iconSvg(icon: IconMode) {
  if (icon === 'right') return ARROW_ICON;
  if (icon === 'left' || icon === 'only') return PLUS_ICON;
  return '';
}

function normalizeAction(action: ActionButton): Required<Pick<ActionButton, 'variant' | 'level' | 'size' | 'icon' | 'state'>> & ActionButton {
  const variant = action.variant || 'square';
  let level = action.level || 'secondary';
  let size = action.size || 'medium';
  let icon = action.icon || 'none';
  if (variant === 'capsule') {
    size = 'micro';
    if (level !== 'primary' && level !== 'secondary') level = 'primary';
  }
  if (variant === 'text') icon = 'none';
  if (icon === 'only' && !(variant === 'square' && (size === 'large' || size === 'medium'))) icon = 'none';
  return { ...action, variant, level, size, icon, state: action.state || 'idle' };
}

function classFor(action: ActionButton) {
  const normalized = normalizeAction(action);
  return [
    'dux-button',
    `button-${normalized.variant}`,
    `button-size-${normalized.size}`,
    `button-level-${normalized.level}`,
    normalized.icon === 'only' ? 'button-icon-only' : '',
    normalized.state === 'pressed' ? 'is-pressed' : '',
    normalized.state === 'disabled' ? 'is-disabled' : '',
    normalized.state === 'loading' ? 'is-loading' : '',
  ].filter(Boolean).join(' ');
}

// Parent layout decides grouping. Use verbs or verb phrases, and keep one primary action per region.
export default function Button({ actions, onAction }: Props) {
  if (!actions.length) return null;
  return (
    <View className="button-row">
      {actions.map((action) => {
        const normalized = normalizeAction(action);
        const icon = iconSvg(normalized.icon);
        const disabled = normalized.state === 'disabled' || normalized.state === 'loading';
        return (
          <View
            key={action.id}
            className={classFor(action)}
            onClick={!disabled && onAction ? () => onAction(action.id) : undefined}
          >
            <View className="button-spinner" />
            {icon && normalized.icon !== 'right' ? <Svg className="button-icon is-left" content={icon} /> : null}
            {normalized.icon !== 'only' ? <Text className="recipe-text button-label">{action.label}</Text> : null}
            {icon && normalized.icon === 'right' ? <Svg className="button-icon is-right" content={icon} /> : null}
            <View className="button-press-mask" />
          </View>
        );
      })}
    </View>
  );
}
