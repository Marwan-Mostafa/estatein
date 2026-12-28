const RELOAD_KEY = 'estatein:reloaded-at';
const RETRY_AFTER = 60_000;

// One reload is enough. A file that is still missing after it is a real error.
function canReload() {
  if (!navigator.onLine) return false;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY));
    if (Date.now() - last < RETRY_AFTER) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    return true;
  } catch {
    // Without storage, nothing would stop a page that reloads forever.
    return false;
  }
}

/**
 * A tab that was open while a new version was published asks for page files that are gone.
 * This waits until the address of the new page is in place, then reloads to get the new version.
 *
 * @param {import('react-router').DataRouter} router
 */
export function reloadForNewVersion(router) {
  window.addEventListener('vite:preloadError', () => {
    if (!canReload()) return;
    const unsubscribe = router.subscribe(({ navigation }) => {
      if (navigation.state !== 'idle') return;
      unsubscribe();
      window.location.reload();
    });
  });
}
