import { useNavigation } from 'react-router';

/**
 * A thin bar at the top of the window while the next page loads.
 * It waits a moment before it shows, so fast pages do not flash.
 */
export default function NavigationProgress() {
  const { state } = useNavigation();
  if (state === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-20 h-0.75 origin-left animate-progress bg-primary-soft rtl:origin-right"
    />
  );
}
