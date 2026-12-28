import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button.jsx';
import Carousel from '../ui/Carousel.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

/** The space between a section's heading and its content. */
export const HEADING_SPACE = 'mb-10 lg:mb-15 2xl:mb-20';

/**
 * A section heading above a carousel, with a button that shows every card at once.
 *
 * @param {{
 *   id: string,
 *   title: string,
 *   description: string,
 *   showAll?: string,
 *   columns?: 2 | 3,
 *   children: import('react').ReactNode,
 * }} props `showAll` is the text of the button. Without it there is no button.
 */
export default function CarouselSection({ id, title, description, showAll, columns, children }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const action = showAll && (
    <Button
      variant="surface"
      aria-expanded={expanded}
      onClick={() => setExpanded((current) => !current)}
    >
      {expanded ? t('carousel.showLess') : showAll}
    </Button>
  );

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        title={title}
        description={description}
        action={action}
        className={HEADING_SPACE}
      />
      <Carousel label={title} columns={columns} expanded={expanded} action={action}>
        {children}
      </Carousel>
    </section>
  );
}
