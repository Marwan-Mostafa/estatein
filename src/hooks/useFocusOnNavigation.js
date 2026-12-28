import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

// Anyone can edit an address, and `#%` cannot be decoded.
function findSection(hash) {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

/**
 * Moves focus to the new content after a link is followed, as a full page load would.
 * Without this, keyboard and screen reader users stay on the link they pressed.
 *
 * A link to a section moves it again when it is pressed twice.
 * The first load, a query change and a language change keep focus where it is.
 *
 * @param {import('react').RefObject<HTMLElement | null>} contentRef used when there is no hash
 */
export function useFocusOnNavigation(contentRef) {
  const location = useLocation();
  const previousRef = useRef(location);

  useEffect(() => {
    const previous = previousRef.current;
    if (previous === location) return;
    previousRef.current = location;

    const { pathname, search, hash } = location;
    const isNewPlace =
      withoutLanguage(pathname) !== withoutLanguage(previous.pathname) || hash !== previous.hash;
    const isSameLinkAgain =
      hash !== '' && pathname === previous.pathname && search === previous.search;
    if (!isNewPlace && !isSameLinkAgain) return;

    const element = findSection(hash) ?? contentRef.current;
    if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
    element.focus({ preventScroll: true });
  }, [location, contentRef]);
}

function withoutLanguage(pathname) {
  return pathname.replace(/^\/[^/]+/, '');
}
