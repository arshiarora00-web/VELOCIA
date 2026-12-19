import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackView } from '../lib/recentlyViewed.js';

// Call inside a car detail page: saves it to "Recently Viewed" and the view stats.
export default function useTrackView() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackView(pathname);
  }, [pathname]);
}
