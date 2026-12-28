import { useId } from 'react';
import { cx } from '../../lib/cx.js';
import FieldError from './FieldError.jsx';
import Icon from './Icon.jsx';

/**
 * A checkbox with its label. `children` is the label and may contain links.
 * @param {{ children: import('react').ReactNode, error?: string, className?: string }} props
 */
export default function Checkbox({ children, error, className, ...rest }) {
  const errorId = useId();

  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label className="flex items-start gap-2.5 text-body text-content-muted">
        <span className="relative mt-px size-6 shrink-0">
          <input
            type="checkbox"
            className="peer size-full appearance-none rounded border border-check-line bg-surface transition-colors checked:border-primary-soft checked:bg-primary hover:border-primary-soft aria-invalid:border-danger forced-colors:appearance-auto"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            {...rest}
          />
          <Icon
            name="check"
            className="pointer-events-none absolute inset-0 hidden size-full p-0.5 text-content peer-checked:block forced-colors:invisible"
          />
        </span>
        <span>{children}</span>
      </label>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
