import { cx } from '../../lib/cx.js';

/** The space between a section's heading and its content. */
export const HEADING_SPACE = 'mb-10 lg:mb-15 2xl:mb-20';

const STAR = 'M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0z';

function Stars() {
  return (
    <span aria-hidden="true" className="-ms-2 flex items-center gap-1.5 text-content-muted">
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5.5 opacity-70 2xl:size-7">
        <path d={STAR} />
      </svg>
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3 opacity-40 2xl:size-4">
        <path d={STAR} />
      </svg>
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-1.5 opacity-30 2xl:size-2">
        <path d={STAR} />
      </svg>
    </span>
  );
}

/**
 * Stars, title, text and an optional action, as used above most sections.
 *
 * @param {{
 *   title: string,
 *   description?: import('react').ReactNode,
 *   action?: import('react').ReactNode,
 *   as?: 'h1' | 'h2' | 'h3',
 *   id?: string,
 *   className?: string,
 * }} props `action` needs a wide screen. Show it elsewhere on phones.
 */
export default function SectionHeading({
  title,
  description,
  action,
  as: Heading = 'h2',
  id,
  className,
}) {
  return (
    <div className={cx('flex flex-col gap-5 lg:flex-row lg:items-end lg:gap-20', className)}>
      <div className="flex grow flex-col gap-2.5 2xl:gap-3.5">
        <Stars />
        <Heading id={id} className="text-title font-semibold">
          {title}
        </Heading>
        {description && <p className="max-w-5xl text-content-muted 2xl:max-w-325">{description}</p>}
      </div>
      {action && <div className="shrink-0 max-lg:hidden">{action}</div>}
    </div>
  );
}
