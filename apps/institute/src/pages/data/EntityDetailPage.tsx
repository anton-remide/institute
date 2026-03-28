import { Link, useParams } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getEntityById } from '../../data/dataLoader';

export default function EntityDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data: entity, loading } = useQuery(
    () => id ? getEntityById(id) : Promise.resolve(null),
    [id],
  );

  if (loading) {
    return <div className="inst-page"><p className="inst-loading">Loading...</p></div>;
  }

  if (!entity) {
    return (
      <div className="inst-page">
        <h1>Entity not found</h1>
        <Link to="/data/entities">← Back to Entities</Link>
      </div>
    );
  }

  return (
    <div className="inst-page inst-entity-detail">
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/data/entities" className="inst-breadcrumb-link">Entities</Link>
        <span className="inst-breadcrumb-sep" aria-hidden="true">/</span>
        <span className="inst-breadcrumb-current">{entity.name}</span>
      </nav>

      <header className="inst-profile-header">
        <h1 className="inst-page-title">{entity.name}</h1>
      </header>

      <section className="inst-profile-grid" aria-label="Entity profile">
        <dl className="inst-profile-dl">
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Country</dt>
            <dd className="inst-profile-dd">
              <Link to={`/data/jurisdictions/${entity.countryCode}`}>{entity.country}</Link>
            </dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Sector</dt>
            <dd className="inst-profile-dd">{entity.sector}</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">License type</dt>
            <dd className="inst-profile-dd">{entity.licenseType || '—'}</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Status</dt>
            <dd className="inst-profile-dd">
              <span className={`inst-status-badge inst-status-badge--${entity.status.toLowerCase()}`}>
                {entity.status}
              </span>
            </dd>
          </div>
          {entity.website && (
            <div className="inst-profile-row">
              <dt className="inst-profile-dt">Website</dt>
              <dd className="inst-profile-dd">
                <a href={entity.website.startsWith('http') ? entity.website : `https://${entity.website}`}
                   className="inst-profile-link" target="_blank" rel="noopener noreferrer">
                  {entity.website}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </section>
    </div>
  );
}
