import RecentlyViewed from '../components/RecentlyViewed.jsx';

export default function RecentlyViewedPage() {
  return (
    <main className="recent-page">
      <div className="recent-heading">
        <h1>Recently Viewed</h1>
        <p>Your recently explored cars, all in one place.</p>
      </div>
      <RecentlyViewed bare showEmpty />
    </main>
  );
}
