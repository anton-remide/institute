import { Link, useParams } from 'react-router-dom';

export default function IssuerDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="inst-page inst-issuer-detail">
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/data" className="inst-breadcrumb-link">
          Data
        </Link>
        <span className="inst-breadcrumb-sep" aria-hidden="true">
          /
        </span>
        <span className="inst-breadcrumb-current">Issuer {slug ?? '—'}</span>
      </nav>

      <header className="inst-profile-header">
        <h1 className="inst-page-title">Example Issuer</h1>
        <p className="inst-profile-id">Slug: {slug ?? 'example-issuer'}</p>
      </header>

      <section className="inst-profile-grid" aria-label="Issuer profile">
        <dl className="inst-profile-dl">
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Headquarters</dt>
            <dd className="inst-profile-dd">United States (placeholder)</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Website</dt>
            <dd className="inst-profile-dd">
              <a href="#" className="inst-profile-link">
                issuer.example
              </a>
            </dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Instruments</dt>
            <dd className="inst-profile-dd">3 stablecoins (placeholder)</dd>
          </div>
        </dl>
        <div className="inst-profile-description">
          <h2 className="inst-section-heading">Overview</h2>
          <p className="inst-profile-text">
            Placeholder: corporate structure, licensing footprint, reserve policy summary, and linked
            stablecoin detail pages will populate this section.
          </p>
        </div>
      </section>

      <section className="inst-issuer-instruments" aria-label="Issued instruments">
        <h2 className="inst-section-heading">Stablecoins</h2>
        <ul className="inst-issuer-list">
          <li>
            <Link to="/data/stablecoins/sc-001" className="inst-profile-link">
              Placeholder Coin A
            </Link>
          </li>
          <li>
            <Link to="/data/stablecoins/sc-002" className="inst-profile-link">
              Placeholder Coin B
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
