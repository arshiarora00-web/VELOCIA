import React, { useEffect, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/style.css';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import AboutPage from './pages/about.jsx';
import AdminDashboardPage from './pages/admin-dashboard.jsx';
import AudiRs7Page from './pages/audi-rs7.jsx';
import BrandsPage from './pages/brands.jsx';
import CarDetailsPage from './pages/car-details.jsx';
import CarsPage from './pages/cars.jsx';
import CarFinderPage from './pages/car-finder.jsx';
import ComparePage from './pages/compare.jsx';
import ContactPage from './pages/contact.jsx';
import HyundaiCretaPage from './pages/hyundai-creta.jsx';
import IndexPage from './pages/index.jsx';
import LoginPage from './pages/login.jsx';
import MahindraTharPage from './pages/mahindra-thar.jsx';
import ManageCarsPage from './pages/manage-cars.jsx';
import ManageReviewsPage from './pages/manage-reviews.jsx';
import MercedesCClassPage from './pages/mercedes-c-class.jsx';
import Porsche911Page from './pages/porsche-911.jsx';
import RecentlyViewedPage from './pages/recently-viewed.jsx';
import ReviewsPage from './pages/reviews.jsx';
import SearchResultsPage from './pages/search-results.jsx';
import TeslaModelSPage from './pages/tesla-model-s.jsx';
import TestDrivePage from './pages/test-drive.jsx';
import ToyotaFortunerPage from './pages/toyota-fortuner.jsx';
import ViewEnquiriesPage from './pages/view-enquiries.jsx';
import ViewUsersPage from './pages/view-users.jsx';
import WishlistPage from './pages/wishlist.jsx';
const pageStyleUrls = import.meta.glob('./styles/pages/*.css', { query: '?url', import: 'default', eager: true });

function pageStyleName(pathname) {
  return (pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
}

function AppRoutes() {
 const navigate = useNavigate();
 const location = useLocation();
 const [readyLocation, setReadyLocation] = React.useState(location);
 const currentStyle = React.useRef(document.querySelector('link[data-velocia-page-style="true"]') || null);
 const styleRequest = React.useRef(0);
 const styleLoads = React.useRef({});
 const pendingOldStyle = React.useRef(null);

 const preparePageStyle = async (pathname) => {
   const requestId = ++styleRequest.current;
   const name = pageStyleName(pathname);
   const key = `./styles/pages/${name}.css`;
   const href = pageStyleUrls[key];
   if (!href) return;
   if (currentStyle.current?.dataset.pageName === name) return;
   if (!styleLoads.current[name]) {
     styleLoads.current[name] = new Promise((resolve, reject) => {
       const link = document.createElement('link');
       link.rel = 'stylesheet';
       link.href = href;
       link.dataset.velociaPageStyle = 'true';
       link.dataset.pageName = name;
       link.onload = () => resolve(link);
       link.onerror = () => { link.remove(); delete styleLoads.current[name]; reject(new Error(`Could not load ${name}.css`)); };
       document.head.appendChild(link);
     });
   }
   const nextLink = await styleLoads.current[name];
   // If another navigation started while this stylesheet was loading, do not
   // let the older request replace the stylesheet for the newer destination.
   if (requestId !== styleRequest.current) return nextLink;
   const previous = currentStyle.current || document.querySelector('link[data-velocia-page-style="true"]');
   currentStyle.current = nextLink;
   // Keep the previous page stylesheet until React has committed the new route.
   // Removing it here causes the old page to briefly lose its styling (FOUC).
   if (previous && previous !== nextLink) pendingOldStyle.current = previous;
 };

 useEffect(() => {
   window.velociaNavigate = async (to) => {
     const u = new URL(to, window.location.href);
     if (u.origin === window.location.origin) {
       await preparePageStyle(u.pathname);
       navigate(u.pathname + u.search + u.hash);
     } else window.location.assign(u.href);
   };
   return () => { delete window.velociaNavigate; };
 }, [navigate]);

 // Preload the destination page CSS before changing the route. This prevents
 // the new page from appearing with the previous page's styles.
 useEffect(() => {
   const onClick = async (event) => {
     if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
     const a = event.target.closest('a[href]');
     if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
     const raw = a.getAttribute('href');
     if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
     const u = new URL(raw, window.location.href);
     if (u.origin !== window.location.origin || !u.pathname.endsWith('.html')) return;
     event.preventDefault();
     try { await preparePageStyle(u.pathname); } catch (error) { console.error('Page CSS failed to load:', error); }
     navigate(u.pathname + u.search + u.hash);
   };
   document.addEventListener('click', onClick, true);
   return () => document.removeEventListener('click', onClick, true);
 }, [navigate]);

 useLayoutEffect(() => {
   // Runs after the destination route has committed but before the browser paints.
   // This swaps stylesheets without showing an unstyled frame.
   const previous = pendingOldStyle.current;
   if (previous && previous !== currentStyle.current) {
     previous.remove();
     delete styleLoads.current[previous.dataset.pageName];
     pendingOldStyle.current = null;
   }
 }, [readyLocation]);

 useEffect(() => {
   let active = true;
   preparePageStyle(location.pathname)
     .catch(error => console.error('Page CSS failed:', error))
     .finally(() => {
       if (active) setReadyLocation(location);
     });
   if (!location.hash) window.scrollTo(0, 0);
   return () => { active = false; };
 }, [location.pathname, location.search, location.hash]);

 // Keep the previous page mounted until the destination stylesheet is ready.
 // This avoids rendering a new page with the previous page's CSS (unstyled flash).
 return <Routes location={readyLocation}>
      <Route path='/about.html' element={<AboutPage />} />
      <Route path='/admin-dashboard.html' element={<AdminDashboardPage />} />
      <Route path='/audi-rs7.html' element={<AudiRs7Page />} />
      <Route path='/brands.html' element={<BrandsPage />} />
      <Route path='/car-details.html' element={<CarDetailsPage />} />
      <Route path='/cars.html' element={<CarsPage />} />
      <Route path='/car-finder.html' element={<CarFinderPage />} />
      <Route path='/compare.html' element={<ComparePage />} />
      <Route path='/contact.html' element={<ContactPage />} />
      <Route path='/hyundai-creta.html' element={<HyundaiCretaPage />} />
      <Route path='/index.html' element={<IndexPage />} />
      <Route path='/' element={<IndexPage />} />
      <Route path='/login.html' element={<LoginPage />} />
      <Route path='/mahindra-thar.html' element={<MahindraTharPage />} />
      <Route path='/manage-cars.html' element={<ManageCarsPage />} />
      <Route path='/manage-reviews.html' element={<ManageReviewsPage />} />
      <Route path='/mercedes-c-class.html' element={<MercedesCClassPage />} />
      <Route path='/porsche-911.html' element={<Porsche911Page />} />
      <Route path='/recently-viewed.html' element={<RecentlyViewedPage />} />
      <Route path='/reviews.html' element={<ReviewsPage />} />
      <Route path='/search-results.html' element={<SearchResultsPage />} />
      <Route path='/tesla-model-s.html' element={<TeslaModelSPage />} />
      <Route path='/test-drive.html' element={<TestDrivePage />} />
      <Route path='/toyota-fortuner.html' element={<ToyotaFortunerPage />} />
      <Route path='/view-enquiries.html' element={<ViewEnquiriesPage />} />
      <Route path='/view-users.html' element={<ViewUsersPage />} />
      <Route path='/wishlist.html' element={<WishlistPage />} />
      <Route path='*' element={<RouteFallback />} />
 </Routes>;
}
function RouteFallback() { const navigate = useNavigate(); useEffect(() => { navigate('/', {replace:true}); }, [navigate]); return null; }
async function startApp() {
  const initialName = pageStyleName(window.location.pathname);
  const initialKey = `./styles/pages/${initialName}.css`;
  const initialHref = pageStyleUrls[initialKey];
  if (initialHref) {
    await new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = initialHref;
      link.dataset.velociaPageStyle = 'true';
      link.dataset.pageName = initialName;
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
    });
  }
  createRoot(document.getElementById('root')).render(<BrowserRouter><AppRoutes /></BrowserRouter>);
}
startApp();
