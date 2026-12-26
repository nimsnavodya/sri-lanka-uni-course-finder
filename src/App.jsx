import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { LANDING_META } from './data/landingMeta.js';
import LandingPage from './components/LandingPage.jsx';

const prefetchFinder = () => import('./components/FinderPage.jsx');
const FinderPage = lazy(prefetchFinder);

const STORAGE_DARK = 'uni_finder_dark_v1';

function FinderLoadingFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 text-center dark:bg-stone-950">
      <div className="h-9 w-9 animate-spin rounded-full border-3 border-stone-200 border-t-red-800 dark:border-stone-800 dark:border-t-red-500" />
      <p className="mt-3 text-sm font-semibold text-stone-600 dark:text-stone-300">
        Loading Course Finder&hellip;
      </p>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#finder' ? 'finder' : 'landing',
  );

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_DARK) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash === '#finder' ? 'finder' : 'landing');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_DARK, String(darkMode));
    } catch {
      // ignore
    }
  }, [darkMode]);

  // Prefetch the Course Finder chunk during browser idle time after the Landing Page paints
  useEffect(() => {
    if (page !== 'landing') return undefined;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => {
        prefetchFinder();
      }, { timeout: 2000 });
      return () => window.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => {
      prefetchFinder();
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [page]);

  const toggleDark = useCallback(() => {
    setDarkMode((v) => !v);
  }, []);

  const goToFinder = useCallback(() => {
    if (window.location.hash !== '#finder') {
      window.location.hash = 'finder';
    }
    setPage('finder');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const goToLanding = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setPage('landing');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (page === 'landing') {
    return (
      <LandingPage
        metadata={LANDING_META}
        totalUniversities={LANDING_META.totalUniversities}
        darkMode={darkMode}
        onToggleDark={toggleDark}
        onContinue={goToFinder}
        onPrefetch={prefetchFinder}
      />
    );
  }

  return (
    <Suspense fallback={<FinderLoadingFallback />}>
      <FinderPage
        darkMode={darkMode}
        onToggleDark={toggleDark}
        onGoHome={goToLanding}
      />
    </Suspense>
  );
}
