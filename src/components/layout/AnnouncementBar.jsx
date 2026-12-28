import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import wavesPattern from '../../assets/waves-pattern.svg';
import { useLocalizedPath } from '../../hooks/useLocalizedPath.js';
import Container from '../ui/Container.jsx';
import Icon from '../ui/Icon.jsx';

const STORAGE_KEY = 'estatein:announcement-closed';

// Storage can be blocked by the browser. The bar then simply returns on the next load.
function readClosed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveClosed() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    // Nothing to do: closing still works for this page.
  }
}

/**
 * The strip above the header. Closing it lasts until the browser tab is closed.
 * @param {{ onClose: () => void }} props `onClose` moves focus, because the close button is gone.
 */
export default function AnnouncementBar({ onClose }) {
  const { t } = useTranslation();
  const localize = useLocalizedPath();
  const [closed, setClosed] = useState(readClosed);

  if (closed) return null;

  function handleClose() {
    saveClosed();
    setClosed(true);
    onClose();
  }

  return (
    <aside
      aria-label={t('layout.announcement.label')}
      className="relative border-b border-line bg-surface bg-center"
      style={{ backgroundImage: `url("${wavesPattern}")` }}
    >
      <Container className="flex min-h-19 items-center pe-16 text-xs lg:min-h-11.75 lg:justify-center lg:px-16 lg:text-control 2xl:min-h-15.25">
        <p>
          <span aria-hidden="true" className="text-[0.75em]">
            ✨
          </span>
          {t('layout.announcement.text')}{' '}
          <Link
            to={localize('/about')}
            className="-my-1.5 ms-1 inline-block py-1.5 underline underline-offset-2 transition-colors hover:text-primary-soft"
          >
            {t('layout.announcement.link')}
          </Link>
        </p>
        <button
          type="button"
          onClick={handleClose}
          aria-label={t('layout.announcement.close')}
          className="absolute inset-e-gutter grid size-6.5 place-items-center rounded-full bg-content/10 transition-colors hover:bg-content/20 lg:inset-e-8 2xl:size-8"
        >
          <Icon name="close" className="size-4 2xl:size-5" />
        </button>
      </Container>
    </aside>
  );
}
