import { Link } from 'react-router-dom';
import usePageScripts from '../hooks/usePageScripts.js';
import RecentlyViewed from '../components/RecentlyViewed.jsx';

export default function CarsPage() {
  usePageScripts(['wishlist']);
  return (
    <>
      {/* PAGE HERO */}

      <section className="cars-page-hero">
        <div className="cars-page-hero-content">
          <p>EXPLORE OUR COLLECTION</p>
          <h1>
            Find Your Perfect <span>Drive</span>
          </h1>
          <p>Explore cars from leading brands and find the perfect car for your lifestyle.</p>
        </div>
      </section>

      {/* CAR FINDER QUIZ PROMO */}

      <section className="car-finder-promo">
        <div className="car-finder-promo-text">
          <p className="car-finder-eyebrow">NOT SURE WHAT TO DRIVE?</p>
          <h2>
            Let’s find the car that <span>fits you.</span>
          </h2>
          <p>
            Answer a few quick questions about your budget, lifestyle and driving preferences. We’ll
            match you with a car from VELOCIA.
          </p>
          <Link to="/car-finder" className="btn btn-primary">
            Take the Car Finder Quiz →
          </Link>
        </div>
        <div className="car-finder-promo-mark">
          01 <span>/ PERSONALIZED MATCH</span>
        </div>
      </section>

      {/* CAR COLLECTION */}

      <section className="all-cars-section">
        <div className="section-title">
          <h2>Explore All Cars</h2>
          <p>Discover premium cars from India's and the world's leading automobile brands.</p>
        </div>
        {/* CAR GRID */}
        <div className="all-cars-grid">
          {/* CAR 1 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80"
              alt="BMW M4 Competition"
            />
            <div className="all-car-info">
              <p className="car-company">BMW</p> <h3>BMW M4</h3>
              <p className="all-car-price">₹1.53 Crore</p>
              <div className="mini-specs">
                <span>Petrol</span> <span>Automatic</span> <span>510 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/car-details">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 2 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80"
              alt="Mercedes-Benz C-Class"
            />
            <div className="all-car-info">
              <p className="car-company">MERCEDES-BENZ</p> <h3>Mercedes-Benz</h3>
              <p className="all-car-price">₹59.40 Lakh</p>
              <div className="mini-specs">
                <span>Petrol</span> <span>Automatic</span> <span>204 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/mercedes-c-class">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 3 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
              alt="Porsche 911"
            />
            <div className="all-car-info">
              <p className="car-company">PORSCHE</p> <h3>Porsche 911</h3>
              <p className="all-car-price">₹1.99 Crore</p>
              <div className="mini-specs">
                <span>Petrol</span> <span>Automatic</span> <span>385 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/porsche-911">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 4 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80"
              alt="Audi RS7"
            />
            <div className="all-car-info">
              <p className="car-company">AUDI</p> <h3>Audi RS7 Sportback</h3>
              <p className="all-car-price">₹2.23 Crore</p>
              <div className="mini-specs">
                <span>Petrol</span> <span>Automatic</span> <span>630 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/audi-rs7">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 5 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80"
              alt="Tesla Model S"
            />
            <div className="all-car-info">
              <p className="car-company">TESLA</p> <h3>Tesla Model S</h3>
              <p className="all-car-price">₹1.50 Crore</p>
              <div className="mini-specs">
                <span>Electric</span> <span>Automatic</span> <span>670 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/tesla-model-s">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 6 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80"
              alt="Mahindra Thar"
            />
            <div className="all-car-info">
              <p className="car-company">MAHINDRA</p> <h3>Mahindra Thar</h3>
              <p className="all-car-price">₹11.50 Lakh</p>
              <div className="mini-specs">
                <span>Diesel</span> <span>Manual</span> <span>150 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/mahindra-thar">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 7 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80"
              alt="Hyundai Creta"
            />
            <div className="all-car-info">
              <p className="car-company">HYUNDAI</p> <h3>Hyundai Creta</h3>
              <p className="all-car-price">₹11.11 Lakh</p>
              <div className="mini-specs">
                <span>Petrol</span> <span>Automatic</span> <span>160 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/hyundai-creta">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
          {/* CAR 8 */}
          <div className="all-car-card">
            <img
              src="https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80"
              alt="Toyota Fortuner"
            />
            <div className="all-car-info">
              <p className="car-company">TOYOTA</p> <h3>Toyota Fortuner</h3>
              <p className="all-car-price">₹35.00 Lakh</p>
              <div className="mini-specs">
                <span>Diesel</span> <span>Automatic</span> <span>204 HP</span>
              </div>
              <div className="all-car-buttons">
                <Link to="/toyota-fortuner">View Details</Link>{' '}
                <Link to="/wishlist" className="heart-button">
                  ♡
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENTLY VIEWED */}
      <RecentlyViewed />
    </>
  );
}
