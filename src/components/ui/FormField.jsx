import { useId } from 'react';
import { cx } from '../../lib/cx.js';
import FieldError from './FieldError.jsx';
import Icon from './Icon.jsx';

const CONTROL = cx(
  'w-full rounded-field border border-line bg-surface px-5 text-control text-content transition-colors',
  'placeholder:text-placeholder hover:border-line-hover',
  'aria-invalid:border-danger',
  // Browsers write phone fields left to right, which also moves an Arabic placeholder.
  'rtl:placeholder-shown:[direction:rtl]',
  'disabled:cursor-not-allowed disabled:opacity-50',
);

/**
 * A labelled text input, select or textarea, with its hint and error message.
 * Other props (name, value, onChange, required, autoComplete…) go to the control itself.
 *
 * @param {{
 *   label: string,
 *   as?: 'input' | 'select' | 'textarea',
 *   hint?: string,
 *   error?: string,
 *   placeholder?: string,
 *   options?: { value: string, label: string }[],
 *   className?: string,
 * }} props `options` is for a select, where `placeholder` is its empty first choice.
 */
export default function FormField({
  label,
  as: Control = 'input',
  hint,
  error,
  placeholder,
  options,
  className,
  ...rest
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const isSelect = Control === 'select';

  const controlProps = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': cx(hint && hintId, error && errorId) || undefined,
    ...rest,
  };

  return (
    <div className={cx('flex flex-col gap-3 2xl:gap-4', className)}>
      <label htmlFor={id} className="text-base font-semibold 2xl:text-lead">
        {label}
        {rest.required && (
          <span aria-hidden="true" className="text-primary-soft">
            {' '}
            *
          </span>
        )}
      </label>

      {isSelect ? (
        <div className="relative">
          <select
            className={cx(
              CONTROL,
              'h-field appearance-none pe-13 has-[option[value=""]:checked]:text-placeholder',
            )}
            {...controlProps}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value} className="text-content">
                {option.label}
              </option>
            ))}
          </select>
          <Icon
            name="chevron-down"
            className="pointer-events-none absolute inset-e-5 top-1/2 size-5 -translate-y-1/2 2xl:size-6"
          />
        </div>
      ) : (
        <Control
          className={cx(
            CONTROL,
            Control === 'textarea' ? 'min-h-31 resize-y py-4 2xl:min-h-42.5 2xl:py-5' : 'h-field',
          )}
          placeholder={placeholder}
          {...controlProps}
        />
      )}

      {hint && (
        <p id={hintId} className="text-control text-content-muted">
          {hint}
        </p>
      )}
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
