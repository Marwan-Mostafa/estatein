import { useLocation } from 'react-router';
import { LANGUAGES, localizePath } from '../../i18n/languages.js';

/**
 * Tells search engines the main address of a page and where its other languages are.
 * React moves these tags into `<head>`. Search engines need complete addresses, with the domain.
 */
export default function LanguageAlternates() {
  const { pathname } = useLocation();
  const { origin } = window.location;
  const path = pathname.replace(/\/$/, '');

  return (
    <>
      {/* Without the query, so filtered lists do not count as separate pages. */}
      <link rel="canonical" href={origin + path} />
      {Object.keys(LANGUAGES).map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={origin + localizePath(path, code)} />
      ))}
      {/* An address without a language opens the language of the browser. */}
      <link rel="alternate" hrefLang="x-default" href={origin + (path.slice(3) || '/')} />
    </>
  );
}
