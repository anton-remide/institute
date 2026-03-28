import { Link, useParams } from 'react-router-dom';

export default function StablecoinDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="inst-page inst-stablecoin-detail">
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/data" className="inst-breadcrumb-link">
          Data
        </Link>
        <span className="inst-breadcrumb-sep" aria-hidden="true">
          /
        </span>
        <span className="inst-breadcrumb-current">Stablecoin {id ?? '—'}</span>
      </nav>

      <header className="inst-profile-header">
        <h1 className="inst-page-title">Placeholder Stablecoin</h1>
        <p className="inst-profile-id">ID: {id ?? 'placeholder-id'}</p>
      </header>

      <section className="inst-profile-grid" aria-label="Stablecoin profile">
        <dl className="inst-profile-dl">
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Ticker</dt>
            <dd className="inst-profile-dd">PLHD</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Peg</dt>
            <dd className="inst-profile-dd">USD</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Issuer</dt>
            <dd className="inst-profile-dd">
              <Link to="/data/issuers/example-issuer" className="inst-profile-link">
                Example Issuer (placeholder)
              </Link>
            </dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Reserve disclosure</dt>
            <dd className="inst-profile-dd">Monthly attestation (placeholder)</dd>
          </div>
        </dl>
        <div className="inst-profile-description">
          <h2 className="inst-section-heading">Summary</h2>
          <p className="inst-profile-text">
            Placeholder: market cap, circulating supply, supported networks, and regulatory classifications
            will render here once connected to the tracker dataset.
          </p>
        </div>
      </section>
    </div>
  );
}
