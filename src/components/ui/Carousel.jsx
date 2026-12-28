import { Children } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useCarousel } from '../../hooks/useCarousel.js';
import { cx } from '../../lib/cx.js';
import { padCount } from '../../lib/format.js';
import ArrowButton from './ArrowButton.jsx';

const COLUMNS = {
  3: {
    item: 'w-full md:w-[calc((100%-var(--grid-gap))/2)] lg:w-[calc((100%-2*var(--grid-gap))/3)]',
    list: 'gap-grid',
    grid: 'gap-grid md:grid-cols-2 lg:grid-cols-3',
  },
  2: {
    item: 'w-full lg:w-[calc((100%-2.5rem)/2)] 2xl:w-[calc((100%-3.125rem)/2)]',
    list: 'gap-10 2xl:gap-12.5',
    grid: 'gap-10 lg:grid-cols-2 2xl:gap-12.5',
  },
};

/**
 * Cards in a row that scrolls sideways, one page at a time.
 *
 * @param {{
 *   label: string,
 *   columns?: 2 | 3,
 *   expanded?: boolean,
 *   action?: import('react').ReactNode,
 *   children: import('react').ReactNode,
 * }} props `columns` is for wide screens. `expanded` shows every card in a grid instead.
 *   `action` is shown beside the arrows on phones, where the section heading has no room for it.
 */
export default function Carousel({ label, columns = 3, expanded = false, action, children }) {
  const { t, i18n } = useTranslation();
  const { listRef, page, pageCount, goBack, goForward } = useCarousel({
    language: i18n.language,
    itemCount: Children.count(children),
    disabled: expanded,
  });
  const hasPages = !expanded && pageCount > 1;

  return (
    <div role="group" aria-label={label}>
      {/*
       * The padding leaves room for borders and focus rings, which scrolling would cut off.
       * The list can take focus, so the arrow keys scroll it.
       */}
      <ul
        ref={listRef}
        aria-label={label}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrolling area must be reachable by keyboard
        tabIndex={hasPages ? 0 : undefined}
        className={
          expanded
            ? cx('grid', COLUMNS[columns].grid)
            : cx(
                '-m-2.5 flex snap-x snap-mandatory scroll-px-2.5 [scrollbar-width:none] overflow-x-auto overscroll-x-contain scroll-smooth rounded-card p-2.5',
                COLUMNS[columns].list,
              )
        }
      >
        {Children.map(children, (card) => (
          <li className={expanded ? undefined : cx('shrink-0 snap-start', COLUMNS[columns].item)}>
            {card}
          </li>
        ))}
      </ul>

      {(hasPages || action) && (
        <div
          className={cx(
            'mt-7.5 flex flex-wrap items-center gap-4 border-t border-line pt-4 lg:mt-10 2xl:mt-12.5 2xl:pt-5',
            !hasPages && 'lg:hidden',
          )}
        >
          {action && <div className="lg:hidden">{action}</div>}
          {hasPages && (
            <div className={cx('flex items-center gap-2.5', action ? 'ms-auto lg:grow' : 'grow')}>
              <ArrowButton
                direction="start"
                label={t('carousel.previous', { label })}
                disabled={page === 1}
                onClick={goBack}
              />
              <p
                role="status"
                className={cx(
                  'whitespace-nowrap text-content-muted lg:order-first lg:me-auto',
                  !action && 'max-lg:mx-auto',
                )}
              >
                <Trans
                  i18nKey="results.page"
                  values={{ page: padCount(page), pageCount: padCount(pageCount) }}
                  components={{ current: <span className="text-content" /> }}
                />
              </p>
              <ArrowButton
                direction="end"
                label={t('carousel.next', { label })}
                disabled={page === pageCount}
                onClick={goForward}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
