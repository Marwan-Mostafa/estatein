import { useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { subscribeToNewsletter } from '../../lib/api/newsletter.js';
import { isEmail } from '../../lib/validation.js';
import FieldError from '../ui/FieldError.jsx';
import Icon from '../ui/Icon.jsx';

/** The email field in the footer. The result is announced to screen readers. */
export default function NewsletterForm() {
  const { t } = useTranslation();
  const id = useId();
  const inputRef = useRef(null);
  const [email, setEmail] = useState('');
  /** @type {['idle' | 'invalid' | 'sending' | 'failed' | 'success', Function]} */
  const [status, setStatus] = useState('idle');

  const isSending = status === 'sending';
  const hasError = status === 'invalid' || status === 'failed';

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return;

    if (!isEmail(email)) {
      setStatus('invalid');
      inputRef.current.focus();
      return;
    }

    setStatus('sending');
    try {
      await subscribeToNewsletter(email.trim());
      setEmail('');
      setStatus('success');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor={id} className="sr-only">
        {t('layout.newsletter.label')}
      </label>
      <div className="relative">
        <Icon
          name="mail-outline"
          className="pointer-events-none absolute inset-s-5 top-1/2 size-5 -translate-y-1/2 text-content-muted 2xl:inset-s-6 2xl:size-6"
        />
        <input
          ref={inputRef}
          id={id}
          type="email"
          name="newsletter-email"
          autoComplete="email"
          placeholder={t('layout.newsletter.placeholder')}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (!isSending) setStatus('idle');
          }}
          readOnly={isSending}
          aria-invalid={status === 'invalid' || undefined}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className="h-field w-full rounded-control border border-line bg-canvas ps-11.5 pe-14 text-control transition-colors placeholder:text-placeholder autofill:shadow-[inset_0_0_0_100vmax_var(--color-canvas)] hover:border-line-hover aria-invalid:border-danger 2xl:h-16.25 2xl:ps-14 2xl:pe-16"
        />
        <button
          type="submit"
          aria-label={t('layout.newsletter.submit')}
          aria-busy={isSending || undefined}
          aria-disabled={isSending || undefined}
          className="absolute inset-e-2.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center transition-colors hover:text-primary-soft 2xl:inset-e-4"
        >
          {isSending ? (
            <span
              aria-hidden="true"
              className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
          ) : (
            <span className="-rotate-40 rtl:rotate-40">
              <Icon name="send" className="size-6 2xl:size-7" />
            </span>
          )}
        </button>
      </div>

      <FieldError id={`${id}-error`}>{hasError && t(`layout.newsletter.${status}`)}</FieldError>
      <p role="status" className="text-control text-content-muted empty:hidden">
        {status === 'success' && t('layout.newsletter.success')}
      </p>
    </form>
  );
}
