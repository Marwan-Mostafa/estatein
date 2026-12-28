import { cx } from '../../lib/cx.js';
import Icon from './Icon.jsx';

/**
 * A round button that goes back or forward in a list.
 * It stays focusable when disabled, so keyboard users keep their place at the ends of the list.
 *
 * @param {{
 *   direction: 'start' | 'end',
 *   label: string,
 *   disabled?: boolean,
 *   onClick: () => void,
 * }} props `start` points left in English and right in Arabic.
 */
export default function ArrowButton({ direction, label, disabled = false, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled || undefined}
      onClick={() => {
        if (!disabled) onClick();
      }}
      className={cx(
        'grid size-11 place-items-center rounded-full border border-line transition-colors 2xl:size-14.5',
        disabled
          ? 'cursor-not-allowed text-placeholder'
          : 'bg-surface hover:border-primary hover:bg-primary active:border-primary-active active:bg-primary-active',
      )}
    >
      <Icon name={`arrow-${direction}`} className="size-5 2xl:size-6.5" />
    </button>
  );
}
