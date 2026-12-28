import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CarouselSection from '../../components/sections/CarouselSection.jsx';
import Button from '../../components/ui/Button.jsx';

/** The questions visitors ask most, on Home and on every property. */
export default function FaqSection() {
  const { t } = useTranslation();

  return (
    <CarouselSection
      id="faq"
      title={t('faq.title')}
      description={t('faq.description')}
      showAll={t('faq.viewAll')}
    >
      {t('faq.items', { returnObjects: true }).map((item) => (
        <FaqCard key={item.id} {...item} />
      ))}
    </CarouselSection>
  );
}

function FaqCard({ question, summary, answer }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const questionId = useId();
  const buttonId = useId();
  const answerId = useId();

  return (
    <article className="flex h-full flex-col items-start gap-5 rounded-card border border-line p-7.5 transition-colors hover:border-line-hover lg:gap-6 xl:p-10 2xl:gap-7.5 2xl:p-12.5">
      <h3 id={questionId} className="text-card-title font-semibold md:min-h-[2lh]">
        {question}
      </h3>
      <p className="text-content-muted md:min-h-[2lh]">{summary}</p>
      <p id={answerId} hidden={!open}>
        {answer}
      </p>
      <Button
        id={buttonId}
        variant="surface"
        aria-expanded={open}
        aria-controls={answerId}
        aria-labelledby={`${buttonId} ${questionId}`}
        onClick={() => setOpen((current) => !current)}
        className="max-md:w-full"
      >
        {open ? t('faq.readLess') : t('faq.readMore')}
      </Button>
    </article>
  );
}
