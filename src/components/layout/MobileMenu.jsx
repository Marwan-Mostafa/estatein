import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import { cx } from '../../lib/cx.js';
import Container from '../ui/Container.jsx';
import Icon from '../ui/Icon.jsx';
import LanguageSwitch from '../ui/LanguageSwitch.jsx';
import Logo from './Logo.jsx';
import { CONTACT_PATH, MAIN_LINKS } from './navigation.js';

const LINKS = [...MAIN_LINKS, { label: 'nav.contact', path: CONTACT_PATH }];

// Same width as Tailwind's `lg`, where the full navigation replaces this menu.
const DESKTOP_QUERY = '(width >= 64rem)';

function menuLinkClass({ isActive }) {
  return cx(
    'flex min-h-14 items-center justify-between rounded-control border px-5 text-lead transition-colors',
    isActive
      ? 'border-line bg-surface'
      : 'border-transparent hover:border-line hover:bg-surface active:bg-surface',
  );
}

/**
 * The menu button and its full-screen panel.
 * A modal `dialog` gives us Escape, focus inside the panel, and focus back on the button.
 */
export default function MobileMenu() {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const dialogRef = useRef(null);

  const close = () => dialogRef.current.close();

  // An open menu must not stay behind when a tablet is rotated to the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current.showModal()}
        aria-label={t('layout.openMenu')}
        aria-haspopup="dialog"
        className="-me-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-line active:bg-line"
      >
        <Icon name="menu-end" className="size-7" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={t('layout.menu')}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-canvas text-content"
      >
        <div className="border-b border-line bg-surface">
          <Container className="flex min-h-header items-center justify-between">
            <Logo onClick={close} />
            <button
              type="button"
              onClick={close}
              aria-label={t('layout.closeMenu')}
              className="-me-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-line active:bg-line"
            >
              <Icon name="close" className="size-7" />
            </button>
          </Container>
        </div>

        <Container className="flex flex-col gap-6 py-6">
          <nav aria-label={t('layout.mainNav')}>
            <ul className="flex flex-col gap-2">
              {LINKS.map(({ label, path }) => (
                <li key={path}>
                  <NavLink
                    to={localize(path)}
                    end={path === '/'}
                    onClick={close}
                    className={menuLinkClass}
                  >
                    {t(label)}
                    <Icon name="arrow-end" className="size-5 text-content-muted" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitch onClick={close} className="border-t border-line px-5 pt-6" />
        </Container>
      </dialog>
    </div>
  );
}
