import { useId } from 'react';
import { cx } from '../../lib/cx.js';
import FieldError from './FieldError.jsx';
import Icon from './Icon.jsx';

/**
 * One choice from a short list.
 *
 * @param {{
 *   legend: string,
 *   name: string,
 *   value: string,
 *   onChange: (value: string) => void,
 *   options: { value: string, label: string, icon?: string }[],
 *   required?: boolean,
 *   error?: string,
 *   className?: string,
 * }} props
 */
export default function RadioGroup({
  legend,
  name,
  value,
  onChange,
  options,
  required,
  error,
  className,
}) {
  const errorId = useId();

  return (
    <fieldset className={className} aria-describedby={error ? errorId : undefined}>
      <legend className="mb-3 text-base font-semibold 2xl:mb-4 2xl:text-lead">
        {legend}
        {required && (
          <span aria-hidden="true" className="text-primary-soft">
            {' '}
            *
          </span>
        )}
      </legend>
      <div className="grid gap-4 md:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cx(
              'flex min-h-field items-center gap-2.5 rounded-field border bg-surface px-5 text-control transition-colors',
              'has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus',
              error
                ? 'border-danger'
                : 'border-line hover:border-line-hover has-checked:border-primary-soft',
            )}
          >
            {option.icon && <Icon name={option.icon} className="size-5 2xl:size-6" />}
            <span className="grow">{option.label}</span>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              required={required}
              className="size-3.5 shrink-0 appearance-none rounded-full border border-primary-soft outline-none checked:bg-primary-soft 2xl:size-4 forced-colors:appearance-auto"
            />
          </label>
        ))}
      </div>
      <div className="mt-2 empty:hidden">
        <FieldError id={errorId}>{error}</FieldError>
      </div>
    </fieldset>
  );
}
