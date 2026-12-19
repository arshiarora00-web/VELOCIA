import { Link } from 'react-router-dom';
import usePageScripts from '../hooks/usePageScripts.js';

export default function WishlistPage() {
  usePageScripts(['wishlist']);
  return (
    <>
      {/* HERO */}

      <section className="wishlist-hero">
        <p className="hero-label">YOUR FAVOURITE CARS</p>
        <h1>
          My <span>Wishlist</span>
        </h1>
        <p>Keep track of your favourite cars and explore their specifications whenever you want.</p>
      </section>

      {/* WISHLIST */}

      <section className="wishlist-section">
        <div className="wishlist-heading">
          <h2>
            Saved <span>Cars</span>
          </h2>
          <p>Your favourite cars are saved here.</p>
        </div>
        <div className="wishlist-grid"></div>
        <div className="wishlist-note">
          Want to explore more cars?
          <Link to="/cars">Explore All Cars →</Link>
        </div>
      </section>
    </>
  );
}
