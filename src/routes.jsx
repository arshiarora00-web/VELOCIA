import AboutPage from './pages/About.jsx';
import AdminDashboardPage from './pages/AdminDashboard.jsx';
import AudiRs7Page from './pages/AudiRs7.jsx';
import BrandsPage from './pages/Brands.jsx';
import CarDetailsPage from './pages/CarDetails.jsx';
import CarFinderPage from './pages/CarFinder.jsx';
import CarsPage from './pages/Cars.jsx';
import ComparePage from './pages/Compare.jsx';
import ContactPage from './pages/Contact.jsx';
import HomePage from './pages/Home.jsx';
import HyundaiCretaPage from './pages/HyundaiCreta.jsx';
import LoginPage from './pages/Login.jsx';
import MahindraTharPage from './pages/MahindraThar.jsx';
import ManageCarsPage from './pages/ManageCars.jsx';
import ManageReviewsPage from './pages/ManageReviews.jsx';
import MercedesCClassPage from './pages/MercedesCClass.jsx';
import Porsche911Page from './pages/Porsche911.jsx';
import RecentlyViewedPage from './pages/RecentlyViewed.jsx';
import ReviewsPage from './pages/Reviews.jsx';
import SearchResultsPage from './pages/SearchResults.jsx';
import TeslaModelSPage from './pages/TeslaModelS.jsx';
import TestDrivePage from './pages/TestDrive.jsx';
import ToyotaFortunerPage from './pages/ToyotaFortuner.jsx';
import ViewEnquiriesPage from './pages/ViewEnquiries.jsx';
import ViewUsersPage from './pages/ViewUsers.jsx';
import WishlistPage from './pages/Wishlist.jsx';

/**
 * layout:
 *  - "site"  -> Navbar + page + Footer
 *  - "auth"  -> Navbar + page
 *  - "admin" -> page only (admin pages have their own sidebar)
 * style: name of the file in src/styles/pages/ that belongs to the page.
 */
export const routes = [
  { path: '/', Component: HomePage, style: 'index', layout: 'site' },
  { path: '/about', Component: AboutPage, style: 'about', layout: 'site' },
  { path: '/brands', Component: BrandsPage, style: 'brands', layout: 'site' },
  { path: '/cars', Component: CarsPage, style: 'cars', layout: 'site' },
  { path: '/car-details', Component: CarDetailsPage, style: 'car-details', layout: 'site' },
  { path: '/car-finder', Component: CarFinderPage, style: 'car-finder', layout: 'site' },
  { path: '/compare', Component: ComparePage, style: 'compare', layout: 'site' },
  { path: '/contact', Component: ContactPage, style: 'contact', layout: 'site' },
  {
    path: '/recently-viewed',
    Component: RecentlyViewedPage,
    style: 'recently-viewed',
    layout: 'site',
  },
  { path: '/reviews', Component: ReviewsPage, style: 'reviews', layout: 'site' },
  {
    path: '/search-results',
    Component: SearchResultsPage,
    style: 'search-results',
    layout: 'site',
  },
  { path: '/test-drive', Component: TestDrivePage, style: 'test-drive', layout: 'site' },
  { path: '/wishlist', Component: WishlistPage, style: 'wishlist', layout: 'site' },

  // individual car pages
  { path: '/audi-rs7', Component: AudiRs7Page, style: 'audi-rs7', layout: 'site' },
  { path: '/hyundai-creta', Component: HyundaiCretaPage, style: 'hyundai-creta', layout: 'site' },
  { path: '/mahindra-thar', Component: MahindraTharPage, style: 'mahindra-thar', layout: 'site' },
  {
    path: '/mercedes-c-class',
    Component: MercedesCClassPage,
    style: 'mercedes-c-class',
    layout: 'site',
  },
  { path: '/porsche-911', Component: Porsche911Page, style: 'porsche-911', layout: 'site' },
  { path: '/tesla-model-s', Component: TeslaModelSPage, style: 'tesla-model-s', layout: 'site' },
  {
    path: '/toyota-fortuner',
    Component: ToyotaFortunerPage,
    style: 'toyota-fortuner',
    layout: 'site',
  },

  { path: '/login', Component: LoginPage, style: 'login', layout: 'auth' },

  // admin panel
  {
    path: '/admin-dashboard',
    Component: AdminDashboardPage,
    style: 'admin-dashboard',
    layout: 'admin',
  },
  { path: '/manage-cars', Component: ManageCarsPage, style: 'manage-cars', layout: 'admin' },
  {
    path: '/manage-reviews',
    Component: ManageReviewsPage,
    style: 'manage-reviews',
    layout: 'admin',
  },
  { path: '/view-users', Component: ViewUsersPage, style: 'view-users', layout: 'admin' },
  {
    path: '/view-enquiries',
    Component: ViewEnquiriesPage,
    style: 'view-enquiries',
    layout: 'admin',
  },
];
