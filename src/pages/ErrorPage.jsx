import { useTranslation } from 'react-i18next';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import { useLocalizedPath } from '../hooks/useLocalizedPath.js';

/** Shown inside the site layout for unknown addresses and for errors in a page. */
export default function ErrorPage() {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const error = useRouteError();
  const isNotFound = !error || (isRouteErrorResponse(error) && error.status === 404);
  const key = isNotFound ? 'notFound' : 'unexpected';

  return (
    <Container className="flex flex-col items-start gap-5 py-section">
      <title>{`${t(`errors.${key}.title`)} | Estatein`}</title>
      <meta name="robots" content="noindex" />
      <h1 className="text-title font-semibold">{t(`errors.${key}.title`)}</h1>
      <p className="text-content-muted">{t(`errors.${key}.description`)}</p>
      <Button to={localize('/')} variant="primary">
        {t('errors.backHome')}
      </Button>
    </Container>
  );
}

/** The same message without the layout, for errors in the layout itself. */
export function StandaloneErrorPage() {
  return (
    <main>
      <ErrorPage />
    </main>
  );
}
