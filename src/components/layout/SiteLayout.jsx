import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, ScrollRestoration } from 'react-router';
import { useFocusOnNavigation } from '../../hooks/useFocusOnNavigation.js';
import AnnouncementBar from './AnnouncementBar.jsx';
import CtaBanner from './CtaBanner.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import LanguageAlternates from './LanguageAlternates.jsx';
import NavigationProgress from './NavigationProgress.jsx';

/** The frame around every page. */
export default function SiteLayout() {
  const { t } = useTranslation();
  const headerRef = useRef(null);
  const mainRef = useRef(null);
  useFocusOnNavigation(mainRef);

  return (
    <div className="flex min-h-dvh flex-col">
      <LanguageAlternates />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-3 focus:z-20 focus:rounded-control focus:bg-primary focus:px-5 focus:py-3"
      >
        {t('layout.skipToContent')}
      </a>
      <NavigationProgress />
      <AnnouncementBar onClose={() => headerRef.current.focus()} />
      <Header ref={headerRef} />
      <main id="main" ref={mainRef} tabIndex={-1} className="grow">
        <Outlet />
      </main>
      <CtaBanner />
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
