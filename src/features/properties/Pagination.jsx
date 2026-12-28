import { Trans, useTranslation } from 'react-i18next';
import ArrowButton from '../../components/ui/ArrowButton.jsx';
import { padCount } from '../../lib/format.js';

/** @param {{ page: number, pageCount: number, onChange: (page: number) => void }} props */
export default function Pagination({ page, pageCount, onChange }) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('results.pagination')}
      className="mt-7.5 flex items-center justify-between border-t border-line pt-4 lg:mt-10 2xl:mt-12.5 2xl:pt-5"
    >
      <p className="text-content-muted">
        <Trans
          i18nKey="results.page"
          values={{ page: padCount(page), pageCount: padCount(pageCount) }}
          components={{ current: <span className="text-content" /> }}
        />
      </p>
      <div className="flex gap-2.5">
        <ArrowButton
          direction="start"
          label={t('results.previous')}
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
        />
        <ArrowButton
          direction="end"
          label={t('results.next')}
          disabled={page === pageCount}
          onClick={() => onChange(page + 1)}
        />
      </div>
    </nav>
  );
}
