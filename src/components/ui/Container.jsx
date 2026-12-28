import { cx } from '../../lib/cx.js';

/**
 * Centers page content and applies the page gutters.
 * @param {{ as?: import('react').ElementType, className?: string }} props
 */
export default function Container({ as: Tag = 'div', className, ...rest }) {
  return (
    <Tag
      className={cx(
        'mx-auto w-full max-w-[calc(var(--page-width)+2*var(--gutter))] px-gutter',
        className,
      )}
      {...rest}
    />
  );
}
