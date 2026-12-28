import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { LANGUAGES, localizePath } from '../../i18n/languages.js';
import { cx } from '../../lib/cx.js';
import Icon from './Icon.jsx';

/**
 * Opens the current page in the other language, with the same query, hash and scroll position.
 * @param {{ className?: string, onClick?: () => void }} props
 */
export default function LanguageSwitch({ className, onClick }) {
  const { i18n } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const other = Object.keys(LANGUAGES).find((code) => code !== i18n.language);

  return (
    <Link
      to={{ pathname: localizePath(pathname, other), search, hash }}
      preventScrollReset
      lang={other}
      hrefLang={other}
      onClick={onClick}
      className={cx(
        'inline-flex min-h-control items-center gap-1.5 text-control transition-colors hover:text-primary-soft',
        className,
      )}
    >
      <Icon name="globe" className="size-5" />
      {LANGUAGES[other].name}
    </Link>
  );
}
