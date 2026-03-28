import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getEntityStats } from '../../data/dataLoader';

export default function DataHub() {
  const { data: stats } = useQuery(() => getEntityStats(), []);

  return (
    <div className="inst-page inst-data-hub">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Data</h1>
        <p className="inst-page-subtitle">
          Stablecoin regulatory intelligence across {stats?.jurisdictionCount ?? '…'} jurisdictions
        </p>
      </header>

      <section className="inst-data-stats" aria-label="Overview statistics">
        <div className="inst-data-stat-card">
          <span className="inst-data-stat-value">{stats?.total.toLocaleString() ?? '…'}</span>
          <span className="inst-data-stat-label">Entities</span>
        </div>
        <div className="inst-data-stat-card">
          <span className="inst-data-stat-value">{stats?.jurisdictionCount ?? '…'}</span>
          <span className="inst-data-stat-label">Jurisdictions</span>
        </div>
        <div className="inst-data-stat-card">
          <span className="inst-data-stat-value">{stats?.crypto.toLocaleString() ?? '…'}</span>
          <span className="inst-data-stat-label">Crypto-related</span>
        </div>
      </section>

      <nav className="inst-data-nav" aria-label="Data sections">
        <ul className="inst-data-nav-list">
          <li>
            <Link to="/data/entities" className="inst-data-nav-link">Entities</Link>
          </li>
          <li>
            <Link to="/data/jurisdictions" className="inst-data-nav-link">Jurisdictions</Link>
          </li>
          <li>
            <Link to="/data/map" className="inst-data-nav-link">World Map</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
