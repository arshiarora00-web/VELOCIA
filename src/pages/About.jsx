import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <>
      {/* HERO */}

      <section className="about-hero">
        <div className="about-hero-content">
          <h1>
            About <span>VELOCIA</span>
          </h1>
          <p>
            Your destination for discovering, comparing and exploring premium cars. We help you take
            one step closer to finding the perfect drive.
          </p>
        </div>
      </section>

      {/* OUR STORY */}

      <section className="about-section">
        <div className="story-container">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury Sports Car"
            />
          </div>
          <div className="story-content">
            <h2>
              Our <span>Story</span>
            </h2>
            <p>
              VELOCIA was created with a simple idea — make the process of discovering your dream
              car easier, smarter and more exciting.
            </p>
            <p>
              From powerful sports cars to luxurious sedans and practical SUVs, we bring different
              vehicles together on one platform where enthusiasts can explore, compare and discover
              their favourites.
            </p>
            <p>
              Our goal is to create a modern and engaging car discovery experience for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}

      <section className="about-section">
        <div className="about-section-title">
          <h2>Our Purpose</h2> <div className="gold-line"></div>
        </div>
        <div className="mission-grid">
          <div className="mission-card">
            <h3>Our Mission</h3>
            <p>
              To provide car enthusiasts with an easy and visually engaging platform where they can
              discover vehicles, compare important specifications and explore their favourite cars.
            </p>
          </div>
          <div className="mission-card">
            <h3>Our Vision</h3>
            <p>
              To become a trusted destination for people looking to explore the world of automobiles
              and discover the vehicle that perfectly matches their lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="about-section">
        <div className="about-section-title">
          <h2>Why Choose VELOCIA?</h2> <div className="gold-line"></div>
          <p>Everything you need to explore and discover your next dream car.</p>
        </div>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">🚗</div> <h3>Explore Cars</h3>
            <p>Discover premium cars with detailed information, specifications and features.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">⚖️</div> <h3>Compare Easily</h3>
            <p>Compare different cars and understand which vehicle suits your preferences.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">⭐</div> <h3>Real Reviews</h3>
            <p>Explore ratings and reviews to get better insights about different vehicles.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">❤️</div> <h3>Save Favourites</h3>
            <p>Keep track of your favourite cars using your personal wishlist.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">📋</div> <h3>Detailed Information</h3>
            <p>Access important specifications, features and performance details in one place.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🏁</div> <h3>Test Drive</h3>
            <p>Take the next step towards your dream car by requesting a test drive.</p>
          </div>
        </div>
      </section>

      {/* STATS */}

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box">
            <h2>6+</h2> <p>Premium Cars</p>
          </div>
          <div className="stat-box">
            <h2>6</h2> <p>Top Brands</p>
          </div>
          <div className="stat-box">
            <h2>100+</h2> <p>Happy Users</p>
          </div>
          <div className="stat-box">
            <h2>50+</h2> <p>Car Reviews</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="about-cta">
        <h2>Ready To Find Your Dream Car?</h2>
        <p>Start exploring our collection of premium cars today.</p>

        <Link to="/cars" className="about-btn">
          Explore Cars
        </Link>
      </section>
    </>
  );
}
