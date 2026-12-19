import { useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import usePageStyle from './hooks/usePageStyle.js';
import { AdminLayout, AuthLayout, SiteLayout } from './layouts/Layouts.jsx';
import NotFoundPage from './pages/NotFound.jsx';
import { routes } from './routes.jsx';

const layouts = { site: SiteLayout, auth: AuthLayout, admin: AdminLayout };

function styleFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return routes.find((r) => r.path === clean)?.style ?? null;
}

// Old "page.html" addresses (bookmarks, saved wishlist links) keep working.
function stripHtml(pathname) {
  const clean = pathname.replace(/\.html$/, '');
  return clean === '/index' ? '/' : clean;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const readyLocation = usePageStyle(location, styleFor(location.pathname));

  // Links created from plain HTML strings (wishlist cards etc.) still navigate without a reload.
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.('a[href]');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      navigate(stripHtml(url.pathname) + url.search + url.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // Scroll to the top on a new page, or to the #section when the link has one.
  useLayoutEffect(() => {
    if (!readyLocation) return;
    if (readyLocation.hash) {
      document.getElementById(readyLocation.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [readyLocation]);

  if (!readyLocation) return null;

  return (
    <Routes location={readyLocation}>
      {Object.entries(layouts).map(([name, Layout]) => (
        <Route key={name} element={<Layout />}>
          {routes
            .filter((r) => r.layout === name)
            .map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
        </Route>
      ))}

      <Route element={<SiteLayout />}>
        <Route path="*" element={<RedirectOrNotFound />} />
      </Route>
    </Routes>
  );
}

function RedirectOrNotFound() {
  const { pathname, search, hash } = useLocation();
  if (/\.html$/.test(pathname))
    return <Navigate to={stripHtml(pathname) + search + hash} replace />;
  return <NotFoundPage />;
}
