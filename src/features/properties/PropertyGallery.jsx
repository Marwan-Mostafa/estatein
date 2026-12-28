import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ArrowButton from '../../components/ui/ArrowButton.jsx';
import { cx } from '../../lib/cx.js';
import PropertyPhoto from './PropertyPhoto.jsx';

const LARGE_PHOTO =
  'aspect-[318/249] w-full rounded-[10px] md:aspect-[585/507] 2xl:aspect-[733/583]';

/**
 * Shows one large photo on phones and two side by side on wider screens.
 * The thumbnails, the arrow buttons and the arrow keys all change it.
 *
 * @param {{ name: string, photos: string[] }} props `photos` are file names
 */
export default function PropertyGallery({ name, photos }) {
  const { t, i18n } = useTranslation();
  const [current, setCurrent] = useState(0);
  const stripRef = useRef(null);
  const next = (current + 1) % photos.length;
  const labelOf = (index) => t('gallery.photo', { name, number: index + 1, count: photos.length });

  // Keeps the current thumbnail visible, without scrolling the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumbnail = strip.children[current];
    const offset = thumbnail.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    strip.scrollBy?.({
      left: offset - (strip.clientWidth - thumbnail.clientWidth) / 2,
    });
  }, [current]);

  function goTo(index) {
    if (index >= 0 && index < photos.length) setCurrent(index);
  }

  function handleKeyDown(event) {
    // With a modifier, the keys belong to the browser: Alt and an arrow go back or forward.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const forwardKey = i18n.dir() === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(current + (event.key === forwardKey ? 1 : -1));
    }
  }

  return (
    // The keys are a shortcut. Every action is also a button inside.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-label={t('gallery.label', { name })}
      onKeyDown={handleKeyDown}
      className="flex flex-col gap-5 rounded-card border border-line bg-surface p-5 lg:p-10 2xl:gap-7.5 2xl:p-12.5"
    >
      <ul
        ref={stripRef}
        className="flex gap-2.5 overflow-x-auto scroll-smooth rounded-card border border-line bg-canvas p-2.5 max-md:order-1 2xl:gap-5 2xl:p-5"
      >
        {photos.map((photo, index) => (
          <li key={photo} className="min-w-17 flex-1 basis-0 md:min-w-24 lg:max-w-1/9">
            <button
              type="button"
              aria-label={labelOf(index)}
              aria-current={index === current || undefined}
              onClick={() => goTo(index)}
              className={cx(
                'block w-full rounded-control transition-opacity focus-visible:-outline-offset-2',
                index !== current && 'opacity-50 hover:opacity-100',
              )}
            >
              <PropertyPhoto
                name={photo}
                alt=""
                loading="lazy"
                sizes="170px"
                className="aspect-[122/74] w-full rounded-control"
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="grid gap-5 md:grid-cols-2 lg:gap-7.5">
        <PropertyPhoto
          name={photos[current]}
          alt={labelOf(current)}
          fetchPriority="high"
          sizes="(width >= 48rem) 45vw, 90vw"
          className={LARGE_PHOTO}
        />
        {photos.length > 1 && (
          <PropertyPhoto
            name={photos[next]}
            alt={labelOf(next)}
            sizes="45vw"
            className={cx(LARGE_PHOTO, 'max-md:hidden')}
          />
        )}
      </div>

      <div className="flex items-center gap-2.5 rounded-full border border-transparent bg-canvas p-2 max-md:order-2 max-md:justify-between md:self-center">
        <ArrowButton
          direction="start"
          label={t('gallery.previous')}
          disabled={current === 0}
          onClick={() => goTo(current - 1)}
        />
        <span aria-hidden="true" className="flex gap-1">
          {photos.map((photo, index) => (
            <span
              key={photo}
              className={cx(
                'h-0.75 w-3 rounded-full transition-colors 2xl:h-1 2xl:w-5',
                index === current ? 'bg-primary' : 'bg-line-hover',
              )}
            />
          ))}
        </span>
        <ArrowButton
          direction="end"
          label={t('gallery.next')}
          disabled={current === photos.length - 1}
          onClick={() => goTo(current + 1)}
        />
        <p role="status" className="sr-only">
          {labelOf(current)}
        </p>
      </div>
    </section>
  );
}
