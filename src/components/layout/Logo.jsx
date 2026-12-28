import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';

/**
 * The logo, which links to the home page. It never mirrors.
 * @param {{ large?: boolean, onClick?: () => void }} props `large` is the footer size on phones.
 */
export default function Logo({ large = false, onClick }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <Link
      to={localize('/')}
      onClick={onClick}
      aria-label={t('layout.homeLink')}
      dir="ltr"
      className="flex w-fit items-center gap-1.5 2xl:gap-2"
    >
      <svg
        viewBox="0 0 34 34"
        aria-hidden="true"
        className={cx('text-primary lg:size-8.5 2xl:size-12', large ? 'size-8.5' : 'size-7')}
      >
        <path fill="currentColor" d="M0 0a17 17 0 0 1 17 17V0a17 17 0 0 1 0 34A17 17 0 0 1 0 17z" />
      </svg>
      <span
        className={cx(
          'leading-none font-semibold lg:text-[1.3rem] 2xl:text-[1.83rem]',
          large ? 'text-[1.3rem]' : 'text-[1.0625rem]',
        )}
      >
        Estatein
      </span>
    </Link>
  );
}
