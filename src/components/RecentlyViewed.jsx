import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { clearRecent, getRecent, timeAgo } from '../lib/recentlyViewed.js';
import '../styles/components/recently-viewed.css';

/**
 * Grid of recently opened cars.
 * - `showEmpty`: render an empty-state message instead of hiding the whole section.
 * - `bare`: skip the section title (used on the dedicated Recently Viewed page).
 */
export default function RecentlyViewed({ showEmpty = false, bare = false }) {
  const [cars, setCars] = useState([]);

  useEffect(() => setCars(getRecent()), []);

  const handleClear = () => {
    clearRecent();
    setCars([]);
  };

  if (!cars.length && !showEmpty) return null;

  const content = (
    <>
      {cars.length ? (
        <div className="rv-grid">
          {cars.map((car) => (
            <Link key={car.link} className="rv-card" to={car.link}>
              <div className="rv-img">
                <img src={car.image} alt={car.name} loading="lazy" />
                <span className="rv-time">{timeAgo(car.time)}</span>
              </div>
              <div className="rv-body">
                <p className="rv-brand">{car.brand}</p>
                <h3>{car.name}</h3>
                <div className="rv-specs">
                  {car.specs.map((spec) => (
                    <span key={spec} className="rv-chip">
                      {spec}
                    </span>
                  ))}
                </div>
                <p className="rv-price">{car.price}</p>
                <span className="rv-link">View Again →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rv-empty">
          No cars viewed yet. <Link to="/cars">Explore Cars</Link> and they will show up here.
        </div>
      )}
      {cars.length > 0 && (
        <button className="rv-clear" type="button" onClick={handleClear}>
          Clear History
        </button>
      )}
    </>
  );

  if (bare)
    return (
      <section className="section" id="recentlyViewed">
        {content}
      </section>
    );

  return (
    <div className="section" id="recentlyViewed">
      <div className="container">
        <div className="section-title">
          <h2>Recently Viewed</h2>
          <p>Pick up right where you left off.</p>
        </div>
        {content}
      </div>
    </div>
  );
}
