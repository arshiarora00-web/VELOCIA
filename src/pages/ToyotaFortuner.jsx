import { Link } from 'react-router-dom';
import usePageScripts from '../hooks/usePageScripts.js';
import useTrackView from '../hooks/useTrackView.js';

export default function ToyotaFortunerPage() {
  usePageScripts(['car-360']);
  useTrackView();
  return (
    <>
      {/* CAR DETAILS */}

      <div className="car-details-container">
        <div className="car-details-main">
          {/* LEFT SIDE IMAGES */}
          <div>
            <div className="main-car-image">
              <img
                src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80"
                alt="Toyota Fortuner"
              />
            </div>
            <div className="car-gallery">
              <img
                src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=600&q=80"
                alt="Toyota Fortuner"
              />{' '}
              <img
                src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&q=80"
                alt="Toyota SUV"
              />{' '}
              <img
                src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80"
                alt="SUV Side View"
              />{' '}
              <img
                src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=600&q=80"
                alt="Toyota Fortuner"
              />
            </div>
          </div>
          {/* RIGHT SIDE DETAILS */}
          <div>
            <p className="car-brand">TOYOTA</p> <h1 className="car-name">Toyota Fortuner</h1>
            <p className="car-price">₹34.76 Lakh onwards</p>
            <p className="car-description">
              The Toyota Fortuner is a premium full-size SUV known for its powerful performance,
              strong road presence, spacious seven-seat cabin and impressive off-road capabilities.
            </p>
            {/* QUICK SPECS */}
            <div className="quick-specs">
              <div className="quick-spec-box">
                <p>Engine</p> <h4>2.8L Diesel</h4>
              </div>
              <div className="quick-spec-box">
                <p>Power</p> <h4>204 PS</h4>
              </div>
              <div className="quick-spec-box">
                <p>Fuel Type</p> <h4>Diesel / Petrol</h4>
              </div>
              <div className="quick-spec-box">
                <p>Transmission</p> <h4>Manual / Automatic</h4>
              </div>
              <div className="quick-spec-box">
                <p>Drive Type</p> <h4>2WD / 4WD</h4>
              </div>
              <div className="quick-spec-box">
                <p>Seating</p> <h4>7 Seats</h4>
              </div>
            </div>
            {/* BUTTONS */}
            <div className="details-buttons">
              <Link to="/test-drive" className="test-drive-btn">
                Book a Test Drive
              </Link>{' '}
              <Link to="/wishlist" className="wishlist-btn">
                ♡ Wishlist
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* FULL SPECIFICATIONS */}

      <section className="details-section">
        <h2>Full Specifications</h2> <div className="section-line"></div>
        <div className="specifications-grid">
          <div className="spec-card">
            <h4>ENGINE</h4> <p>2.8L Diesel / 2.7L Petrol</p>
          </div>
          <div className="spec-card">
            <h4>HORSEPOWER</h4> <p>Up to 204 PS</p>
          </div>
          <div className="spec-card">
            <h4>TORQUE</h4> <p>Up to 500 Nm</p>
          </div>
          <div className="spec-card">
            <h4>FUEL TYPE</h4> <p>Diesel / Petrol</p>
          </div>
          <div className="spec-card">
            <h4>TRANSMISSION</h4> <p>Manual / Automatic</p>
          </div>
          <div className="spec-card">
            <h4>DRIVE TYPE</h4> <p>2WD / 4WD</p>
          </div>
          <div className="spec-card">
            <h4>SEATING CAPACITY</h4> <p>7 People</p>
          </div>
          <div className="spec-card">
            <h4>FUEL TANK</h4> <p>80 Litres</p>
          </div>
          <div className="spec-card">
            <h4>WHEEL TYPE</h4> <p>17 / 18-inch Alloy Wheels</p>
          </div>
          <div className="spec-card">
            <h4>BODY TYPE</h4> <p>Premium SUV</p>
          </div>
          <div className="spec-card">
            <h4>SAFETY</h4> <p>Up to 7 Airbags</p>
          </div>
          <div className="spec-card">
            <h4>OFF-ROAD</h4> <p>4WD Capability</p>
          </div>
        </div>
      </section>

      {/* COLORS */}

      <section className="details-section">
        <h2>Available Colors</h2> <div className="section-line"></div>
        <div className="color-options">
          <div className="color-box">
            <div className="color-circle black"></div> <p>Black</p>
          </div>
          <div className="color-box">
            <div className="color-circle white"></div> <p>White</p>
          </div>
          <div className="color-box">
            <div className="color-circle grey"></div> <p>Grey</p>
          </div>
          <div className="color-box">
            <div className="color-circle brown"></div> <p>Brown</p>
          </div>
          <div className="color-box">
            <div className="color-circle silver"></div> <p>Silver</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="details-section">
        <h2>Key Features</h2> <div className="section-line"></div>
        <div className="features-grid">
          <div className="feature-box">
            <h4>💪 Powerful Engine</h4>
            <p>
              Powerful diesel engine designed for excellent highway performance and demanding
              driving conditions.
            </p>
          </div>
          <div className="feature-box">
            <h4>🏔️ 4WD Capability</h4>
            <p>
              Advanced four-wheel-drive capability on selected variants for challenging terrains and
              off-road adventures.
            </p>
          </div>
          <div className="feature-box">
            <h4>🛡️ Advanced Safety</h4>
            <p>Multiple airbags along with stability and braking assistance features.</p>
          </div>
          <div className="feature-box">
            <h4>🪑 Spacious Interior</h4>
            <p>Comfortable seating for up to seven passengers with a premium cabin design.</p>
          </div>
          <div className="feature-box">
            <h4>📱 Touchscreen System</h4>
            <p>Modern touchscreen infotainment with smartphone connectivity features.</p>
          </div>
          <div className="feature-box">
            <h4>📷 Parking Assist</h4>
            <p>Camera and parking assistance features to make parking easier.</p>
          </div>
        </div>
      </section>

      {/* PROS AND CONS */}

      <section className="details-section">
        <h2>Pros & Cons</h2> <div className="section-line"></div>
        <div className="pros-cons-container">
          <div className="pros-box">
            <h3>✓ Pros</h3>
            <ul>
              <li>Powerful diesel engine</li> <li>Excellent road presence</li>
              <li>Strong off-road capability</li> <li>Spacious seven-seat cabin</li>
              <li>Reliable and durable SUV</li>
            </ul>
          </div>
          <div className="cons-box">
            <h3>✕ Cons</h3>
            <ul>
              <li>High purchase price</li> <li>Large size can be difficult in city traffic</li>
              <li>Fuel efficiency is lower than smaller SUVs</li>
              <li>Maintenance can be expensive</li>
              <li>Higher variants are significantly more expensive</li>
            </ul>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 360 VIEW */}

      <section className="details-section">
        <h2>360° Car View</h2> <div className="section-line"></div>
        <div className="view-360">
          <div className="viewer-360">
            <img
              src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80"
              alt="Toyota Fortuner"
              draggable="false"
            />
          </div>
          <p className="car360Hint">
            Drag left or right to move the view. Use the buttons to zoom.
          </p>
          <div className="viewer-controls">
            <button type="button" className="car360ZoomIn">
              + Zoom In
            </button>{' '}
            <button type="button" className="car360ZoomOut">
              − Zoom Out
            </button>{' '}
            <button type="button" className="car360Reset">
              Reset View
            </button>
          </div>
        </div>
      </section>

      {/* RATINGS */}

      <section className="details-section">
        <h2>Ratings & Reviews</h2> <div className="section-line"></div>
        <div className="rating-summary">
          <div className="overall-rating">
            <h1>4.8</h1> <div className="stars">★★★★★</div> <p>Overall Rating</p>
          </div>
          <div className="rating-text">
            <h3>Powerful and Reliable Premium SUV</h3>
            <p>
              The Toyota Fortuner is widely appreciated for its powerful performance, bold
              appearance, spacious cabin and excellent ability to handle long-distance and off-road
              driving.
            </p>
          </div>
        </div>
        {/* REVIEW 1 */}
        <div className="review-card">
          <div className="review-header">
            <div>
              <p className="review-name">Vikram Singh</p> <div className="stars">★★★★★</div>
            </div>
            <p>3 days ago</p>
          </div>
          <p>
            The Fortuner has an incredible road presence and feels very powerful. It is excellent
            for long drives and family trips.
          </p>
        </div>
        {/* REVIEW 2 */}
        <div className="review-card">
          <div className="review-header">
            <div>
              <p className="review-name">Aditya Sharma</p> <div className="stars">★★★★☆</div>
            </div>
            <p>1 week ago</p>
          </div>
          <p>
            A very capable and comfortable SUV. The space, performance and reliability make it a
            great choice for long journeys.
          </p>
        </div>
      </section>
    </>
  );
}
