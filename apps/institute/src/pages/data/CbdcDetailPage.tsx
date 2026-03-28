import { Link, useParams } from 'react-router-dom';

export default function CbdcDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="inst-page inst-cbdc-detail">
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/data" className="inst-breadcrumb-link">
          Data
        </Link>
        <span className="inst-breadcrumb-sep" aria-hidden="true">
          /
        </span>
        <span className="inst-breadcrumb-current">CBDC {id ?? '—'}</span>
      </nav>

      <header className="inst-profile-header">
        <h1 className="inst-page-title">Placeholder CBDC</h1>
        <p className="inst-profile-id">ID: {id ?? 'placeholder-id'}</p>
      </header>

      <section className="inst-profile-grid" aria-label="CBDC profile">
        <dl className="inst-profile-dl">
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Jurisdiction</dt>
            <dd className="inst-profile-dd">
              <Link to="/data/jurisdictions/XX" className="inst-profile-link">
                Example Country (placeholder)
              </Link>
            </dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Phase</dt>
            <dd className="inst-profile-dd">Pilot (placeholder)</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Architecture</dt>
            <dd className="inst-profile-dd">Hybrid ledger (placeholder)</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Central bank</dt>
            <dd className="inst-profile-dd">Example Central Bank</dd>
          </div>
        </dl>
        <div className="inst-profile-description">
          <h2 className="inst-section-heading">Program notes</h2>
          <p className="inst-profile-text">
            Placeholder: timeline, wholesale vs retail scope, interoperability experiments, and public
            consultation links will appear here.
          </p>
        </div>
      </section>
    </div>
  );
}
