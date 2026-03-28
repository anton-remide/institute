import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="inst-page inst-not-found">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Page not found</h1>
        <p className="inst-page-subtitle">
          The page you requested does not exist or has moved.
        </p>
      </header>

      <p>
        <Link to="/" className="inst-not-found-home-link">
          Back to home
        </Link>
      </p>
    </div>
  );
}
