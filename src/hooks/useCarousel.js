import { useCallback, useEffect, useRef, useState } from 'react';

/** How many items fit in the list at its current width, and which page of them is showing. */
function measure(list) {
  const [first, second] = list.children;
  const step = second ? Math.abs(second.offsetLeft - first.offsetLeft) : list.clientWidth;
  const perPage = Math.max(1, Math.round(list.clientWidth / step) || 1);
  const pageCount = Math.max(1, Math.ceil(list.children.length / perPage));
  // Right-to-left pages count the scroll position in negative numbers.
  const position = Math.abs(list.scrollLeft);
  const atEnd = position >= list.scrollWidth - list.clientWidth - 1;
  const page = atEnd ? pageCount : Math.min(pageCount, Math.round(position / (step * perPage)) + 1);
  return { page, pageCount, perPage };
}

/**
 * Pages for a list that scrolls sideways. The scroll position is the only state,
 * so arrows, touch, wheel and keyboard always agree.
 *
 * @param {{ language: string, itemCount: number, disabled?: boolean }} options measured again when
 *   one changes. `disabled` is for a list that shows everything and does not scroll.
 */
export function useCarousel({ language, itemCount, disabled = false }) {
  const listRef = useRef(null);
  // The page on its way during a smooth scroll, so quick presses add up.
  const targetRef = useRef(null);
  const [{ page, pageCount }, setPages] = useState({ page: 1, pageCount: 1 });

  const update = useCallback(() => {
    // The browser can still report a scroll or a resize while React removes the list.
    if (!listRef.current) return;
    const next = measure(listRef.current);
    setPages((current) =>
      current.page === next.page && current.pageCount === next.pageCount ? current : next,
    );
    if (next.page === targetRef.current) targetRef.current = null;
  }, []);

  useEffect(() => {
    if (disabled) return undefined;
    const list = listRef.current;
    const forgetTarget = () => {
      targetRef.current = null;
    };
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener('scroll', update, { passive: true });
    list.addEventListener('scrollend', forgetTarget);
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', update);
      list.removeEventListener('scrollend', forgetTarget);
    };
  }, [update, language, itemCount, disabled]);

  function move(by) {
    const list = listRef.current;
    const { perPage } = measure(list);
    const target = Math.min(pageCount, Math.max(1, (targetRef.current ?? page) + by));
    targetRef.current = target;
    const [first] = list.children;
    const item = list.children[(target - 1) * perPage];
    list.scrollTo({ left: item.offsetLeft - first.offsetLeft });
  }

  return { listRef, page, pageCount, goBack: () => move(-1), goForward: () => move(1) };
}
