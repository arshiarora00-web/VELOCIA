import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="section" style={{ textAlign: 'center', minHeight: '60vh' }}>
      <div className="container">
        <p className="quote-symbol">404</p>
        <div className="section-title center">
          <h2>Page not found</h2>
          <p>The page you are looking for has moved or does not exist.</p>
        </div>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
