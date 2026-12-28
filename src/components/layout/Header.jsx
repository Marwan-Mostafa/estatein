import { useTranslation } from 'react-i18next';
import { NavLink, useMatch } from 'react-router';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';
import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import LanguageSwitch from '../ui/LanguageSwitch.jsx';
import Logo from './Logo.jsx';
import MobileMenu from './MobileMenu.jsx';
import { CONTACT_PATH, MAIN_LINKS } from './navigation.js';

function navLinkClass({ isActive }) {
  return cx(
    'rounded-control border py-2.5 text-control transition-colors',
    isActive ? 'border-line bg-canvas px-5' : 'border-transparent hover:text-primary-soft',
  );
}

/**
 * Stays at the top while the page scrolls.
 * @param {{ ref: import('react').Ref<HTMLElement> }} props
 */
export default function Header({ ref }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const isContactPage = Boolean(useMatch(localize(CONTACT_PATH)));

  return (
    <header
      ref={ref}
      tabIndex={-1}
      className="top-0 z-10 border-b border-line bg-surface tall:sticky"
    >
      <Container className="flex min-h-header items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Logo />

        <nav aria-label={t('layout.mainNav')} className="hidden lg:block">
          <ul className="flex items-center gap-5.5 2xl:gap-7">
            {MAIN_LINKS.map(({ label, path }) => (
              <li key={path} className="flex">
                <NavLink to={localize(path)} end={path === '/'} className={navLinkClass}>
                  {t(label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 justify-self-end lg:flex">
          <LanguageSwitch />
          <Button
            to={localize(CONTACT_PATH)}
            variant={isContactPage ? 'primary' : 'secondary'}
            aria-current={isContactPage ? 'page' : undefined}
          >
            {t('nav.contact')}
          </Button>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
