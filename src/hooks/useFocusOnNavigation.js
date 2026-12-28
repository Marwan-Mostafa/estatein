import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Moves focus to the new content after a link is followed, as a full page load would.
 * Without this, keyboard and screen reader users stay on the link they pressed.
 *
 * The first load, a query change and a language change keep focus where it is.
 *
 * @param {import('react').RefObject<HTMLElement | null>} contentRef used when there is no hash
 */
export function useFocusOnNavigation(contentRef) {
  const { pathname, hash } = useLocation();
  const pathWithoutLanguage = pathname.replace(/^\/[^/]+/, '');
  const target = `${pathWithoutLanguage}${hash}`;
  const previousTarget = useRef(target);

  useEffect(() => {
    if (previousTarget.current === target) return;
    previousTarget.current = target;

    const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    const element = section || contentRef.current;
    if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
    element.focus({ preventScroll: true });
  }, [target, hash, contentRef]);
}
