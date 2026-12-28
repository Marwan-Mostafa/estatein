import { useEffect, useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Button from '../../components/ui/Button.jsx';
import Checkbox from '../../components/ui/Checkbox.jsx';
import FieldError from '../../components/ui/FieldError.jsx';
import FormField from '../../components/ui/FormField.jsx';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';

const PANEL = 'rounded-card border border-line p-5 md:p-7.5 lg:p-10';

/**
 * What every inquiry form shares: the box, the message, the terms, sending, and the results.
 * A sent form is replaced by a thank-you message.
 *
 * @param {{
 *   form: ReturnType<typeof import('../../hooks/useForm.js').useForm>,
 *   labelledBy: string,
 *   className: string,
 *   children: import('react').ReactNode,
 * }} props `children` are the fields above the message, and `className` sets their
 *   columns and the padding of wide screens.
 */
export default function FormFrame({ form, labelledBy, className, children }) {
  const { t } = useTranslation();

  if (form.status === 'sent') {
    return <SentMessage name={form.values.firstName.trim()} onAgain={form.reset} />;
  }

  return (
    <form
      {...form.formProps}
      aria-labelledby={labelledBy}
      className={cx(PANEL, 'grid gap-x-grid gap-y-5 lg:gap-y-7.5', className)}
    >
      {children}
      <FormField
        as="textarea"
        label={t('forms.labels.message')}
        placeholder={t('forms.placeholders.message')}
        error={form.isInvalid('message') ? t('forms.errors.message') : undefined}
        className="col-span-full"
        {...form.field('message')}
      />
      <div className="col-span-full flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <Checkbox
          name="terms"
          checked={form.values.terms}
          onChange={(event) => form.setValue('terms', event.target.checked)}
          error={form.isInvalid('terms') ? t('forms.errors.terms') : undefined}
          required
        >
          <Trans
            i18nKey="forms.terms"
            components={{
              terms: <NewTabLink path="/terms" />,
              privacy: <NewTabLink path="/terms#privacy" />,
            }}
          />
        </Checkbox>
        <Button
          type="submit"
          variant="primary"
          loading={form.status === 'sending'}
          className="shrink-0 lg:h-field xl:px-8.5 2xl:h-control 2xl:px-11.5"
        >
          {t('forms.submit')}
        </Button>
      </div>
      <div role="alert" className="col-span-full empty:hidden">
        {form.status === 'failed' && <FieldError>{t('forms.failed')}</FieldError>}
      </div>
    </form>
  );
}

/** Opens in a new tab, so a half-filled form is not lost. */
function NewTabLink({ path, children }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <Link
      to={localize(path)}
      target="_blank"
      className="underline underline-offset-2 transition-colors hover:text-primary-soft"
    >
      {children}
      <span className="sr-only"> {t('forms.newTab')}</span>
    </Link>
  );
}

function SentMessage({ name, onAgain }) {
  const { t } = useTranslation();
  const titleRef = useRef(null);

  // The submit button is gone, so focus moves to the answer, which also announces it.
  useEffect(() => titleRef.current.focus(), []);

  return (
    <div className={cx(PANEL, 'flex flex-col items-start gap-5 xl:p-12.5')}>
      <div className="flex flex-col gap-2.5">
        <h3 ref={titleRef} tabIndex={-1} className="text-card-title font-semibold">
          {t('forms.sentTitle', { name })}
        </h3>
        <p className="text-content-muted">{t('forms.sentDescription')}</p>
      </div>
      <Button onClick={onAgain}>{t('forms.again')}</Button>
    </div>
  );
}
