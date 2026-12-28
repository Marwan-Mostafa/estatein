import { cx } from '../../lib/cx.js';
import Container from './Container.jsx';

/**
 * The title area at the top of a page.
 * @param {{ title: string, description: string, className?: string }} props
 */
export default function PageHero({ title, description, className }) {
  return (
    <section
      id="hero"
      className="border-b border-line bg-linear-109 from-surface-raised to-canvas to-42% rtl:bg-linear-251"
    >
      <Container
        className={cx('flex flex-col gap-2.5 py-12.5 lg:py-25 2xl:gap-3.5 2xl:py-37.5', className)}
      >
        <h1 className="text-title font-semibold">{title}</h1>
        <p className="max-w-6xl text-content-muted 2xl:max-w-340">{description}</p>
      </Container>
    </section>
  );
}
