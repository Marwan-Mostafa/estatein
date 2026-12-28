import { useTranslation } from 'react-i18next';

/**
 * Adds the current language to a site path: '/about' becomes '/ar/about'.
 * @returns {(path: string) => string}
 */
export function useLocalizedPath() {
  const { i18n } = useTranslation();
  return (path) => `/${i18n.language}${path.replace(/^\/(?=$|#)/, '')}`;
}
