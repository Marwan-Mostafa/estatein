export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGES = {
  en: { dir: 'ltr', name: 'English' },
  ar: { dir: 'rtl', name: 'العربية' },
};

/** @param {string | undefined} code */
export function isSupportedLanguage(code) {
  return Object.hasOwn(LANGUAGES, code ?? '');
}

/**
 * Picks the first browser language the site supports.
 * @param {readonly string[]} preferred for example ['ar-EG', 'en-US']
 */
export function detectLanguage(preferred = []) {
  const codes = preferred.map((tag) => tag.toLowerCase().split('-')[0]);
  return codes.find(isSupportedLanguage) ?? DEFAULT_LANGUAGE;
}

/**
 * The address to use when the first part of a path is not a language of the site:
 * '/about' becomes '/en/about', and so do '/fr/about' and '/EN/about'.
 * @param {string} pathname
 * @param {readonly string[]} preferred the languages of the browser
 */
export function addLanguage(pathname, preferred) {
  const [, first, rest = ''] = pathname.match(/^\/([^/]*)(.*)$/);
  if (!/^[a-z]{2}(-[a-z]+)?$/i.test(first)) return `/${detectLanguage(preferred)}${pathname}`;
  return `/${detectLanguage([first, ...preferred])}${rest}`;
}

/**
 * Same page in another language: '/en/contact' becomes '/ar/contact'.
 * @param {string} pathname
 * @param {string} language
 */
export function localizePath(pathname, language) {
  return pathname.replace(/^\/[^/]+/, `/${language}`);
}
