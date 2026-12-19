import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';

export function SiteLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

// Login: same navbar as the rest of the site, but no footer.
export function AuthLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

// Admin pages bring their own sidebar.
export function AdminLayout() {
  return <Outlet />;
}
