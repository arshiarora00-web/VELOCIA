import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RecentlyViewed from '../components/RecentlyViewed.jsx';
import { BUDGETS, featured, launches } from '../lib/cars.js';

const MAKES = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Honda', 'Toyota', 'Mahindra', 'Kia'];
const BODY_TYPES = ['Hatchback', 'Sedan', 'SUV', 'Electric', 'MPV'];
const BRANDS = [
  'Maruti Suzuki',
  'Hyundai',
  'Tata',
  'Mahindra',
  'Honda',
  'Toyota',
  'Kia',
  'MG',
  'Skoda',
  'Volkswagen',
  'Renault',
  'Nissan',
];
const POLL = [
  { label: 'Performance & driving feel', percent: 38 },
  { label: 'Design & styling', percent: 24 },
  { label: 'Fuel efficiency & range', percent: 19 },
  { label: 'On-road price', percent: 13 },
  { label: 'Tech & safety features', percent: 6 },
];

function SearchBox() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ make: '', type: '', budget: '', keyword: '' });

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ ...form, keyword: form.keyword.trim() });
    navigate(`/search-results?${params.toString()}`);
  };

  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <div className="search-field">
        <label htmlFor="make">Make</label>
        <select id="make" name="make" value={form.make} onChange={update('make')}>
          <option value="">Any make</option>
          {MAKES.map((make) => (
            <option key={make}>{make}</option>
          ))}
        </select>
      </div>
      <div className="search-field">
        <label htmlFor="type">Body Type</label>
        <select id="type" name="type" value={form.type} onChange={update('type')}>
          <option value="">Any type</option>
          {BODY_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className="search-field">
        <label htmlFor="budget">Budget</label>
        <select id="budget" name="budget" value={form.budget} onChange={update('budget')}>
          <option value="">Any budget</option>
          {BUDGETS.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
      </div>
      <div className="search-field search-field-wide">
        <label htmlFor="keyword">Search Model</label>
        <input
          type="text"
          id="keyword"
          name="keyword"
          placeholder="e.g. electric SUV"
          value={form.keyword}
          onChange={update('keyword')}
        />
      </div>
      <button type="submit" className="btn btn-primary search-btn">
        Search Cars
      </button>
    </form>
  );
}

function Loader() {
  return (
    <div className="loader-screen">
      <div className="loader-content">
        <h1>
          VELO<span>CIA</span>
        </h1>
        <div className="car-animation">🚗</div>
        <p>Loading Your Dream Ride...</p>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [votedFor, setVotedFor] = useState(0);

  return (
    <>
      <Loader />

      {/* HERO */}
      <div className="hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1>
              Your next car <br /> starts right here.
            </h1>
            <p>
              Browse launches, compare specs and shortlist your favorite car — all before you visit
              a showroom.
            </p>
          </div>
        </div>
        <div className="container">
          <SearchBox />
        </div>
      </div>

      {/* QUOTE */}
      <div className="quote-section">
        <div className="container">
          <p className="quote-symbol">“</p>
          <p className="quote-text">
            Experience your dream car <span>before</span> the purchase.
          </p>
          <p className="quote-by">— The VELOCIA Promise</p>
        </div>
      </div>

      {/* LATEST LAUNCHES */}
      <div className="section" id="launches">
        <div className="container">
          <div className="section-title">
            <h2>Latest Launches</h2>
            <p>Fresh off the production line — the newest cars this season.</p>
          </div>
          <div className="card-row">
            {launches.map((car) => (
              <div className="car-card" key={car.id}>
                <div className="car-image">
                  <span className="tag">New</span>
                  <img src={car.image} alt={car.alt} />
                </div>
                <div className="car-info">
                  <h3>{car.name}</h3>
                  <p className="car-meta">{car.meta}</p>
                  <p className="car-price">
                    From <span>{car.price}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURED CARS */}
      <div className="section section-alt" id="featured">
        <div className="container">
          <div className="section-title">
            <h2>Featured Cars</h2>
            <p>Hand-picked models our visitors are shortlisting most this month.</p>
          </div>
          <div className="featured-grid">
            {featured.map((car) => (
              <div className="featured-card" key={car.id}>
                <div className="car-image">
                  <img src={car.image} alt={car.alt} />
                </div>
                <div className="car-info">
                  <div className="featured-title-row">
                    <h3>{car.name}</h3>
                    <span className="badge">{car.badge}</span>
                  </div>
                  <div className="spec-list">
                    {car.specs.map(([label, value]) => (
                      <div className="spec-item" key={label}>
                        <p className="spec-label">{label}</p>
                        <p className="spec-value">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="featured-footer">
                    <p className="car-price">
                      From <span>{car.price}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RecentlyViewed />

      {/* POPULAR BRANDS */}
      <div className="section" id="brands">
        <div className="container">
          <div className="section-title">
            <h2>Popular Brands</h2>
            <p>Explore lineups from the manufacturers our visitors trust most.</p>
          </div>
          <div className="brand-grid">
            {BRANDS.map((brand) => (
              <div className="brand-box" key={brand}>
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* POLL */}
      <div className="section section-alt" id="poll">
        <div className="container">
          <div className="section-title center">
            <h2>What Matters Most To You?</h2>
            <p>Cast your vote — we ask something new every week.</p>
          </div>
          <div className="poll-box">
            <p className="poll-question">When picking your next car, what do you weigh first?</p>
            {POLL.map((option, index) => (
              <div className="poll-option" key={option.label}>
                <input
                  type="radio"
                  id={`opt${index + 1}`}
                  name="poll"
                  checked={votedFor === index}
                  onChange={() => setVotedFor(index)}
                />
                <label htmlFor={`opt${index + 1}`}>
                  <div className="poll-option-top">
                    <span>{option.label}</span>
                    <span>{option.percent}%</span>
                  </div>
                  <div className="poll-bar">
                    <div className="poll-bar-fill" style={{ width: `${option.percent}%` }}></div>
                  </div>
                </label>
              </div>
            ))}
            <p className="poll-footnote">1,842 votes so far</p>
          </div>
        </div>
      </div>
    </>
  );
}
