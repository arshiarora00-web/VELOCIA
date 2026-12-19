import { Link, useSearchParams } from 'react-router-dom';
import { searchCars } from '../lib/cars.js';

function ResultCard({ car }) {
  if (car.kind === 'featured') {
    return (
      <div className="featured-card">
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
    );
  }

  return (
    <div className="car-card">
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
  );
}

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const results = searchCars({
    make: params.get('make') || '',
    type: params.get('type') || '',
    budget: params.get('budget') || '',
    keyword: params.get('keyword') || '',
  });

  return (
    <main className="results-page">
      <div className="results-container">
        <div className="results-top">
          <div className="results-heading">
            <h1>Find Your Perfect Car</h1>
            <p>Explore cars that match your preferences.</p>
          </div>
          <Link to="/" className="back-btn">
            ← Back to Search
          </Link>
        </div>

        <p id="result-count">{results.length} car(s) found.</p>

        <div id="results">
          {results.length > 0 ? (
            results.map((car) => <ResultCard key={car.id} car={car} />)
          ) : (
            <div className="no-results">
              <h2>No Cars Found</h2>
              <p>Try changing your make, body type, or budget.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
