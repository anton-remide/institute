import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getJurisdictions } from '../../data/dataLoader';
import type { Jurisdiction } from '../../data/dataLoader';

export default function JurisdictionsPage() {
  const { data: jurisdictions, loading } = useQuery(() => getJurisdictions(), []);
  const items = jurisdictions ?? [];

  return (
    <div className="inst-page inst-jurisdictions-page">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Jurisdictions</h1>
        <p className="inst-page-subtitle">{loading ? 'Loading...' : `${items.length} regulatory jurisdictions`}</p>
      </header>

      <ul className="inst-jurisdiction-grid" aria-label="Jurisdictions">
        {items.map((j: Jurisdiction) => (
          <li key={j.code}>
            <article className="inst-jurisdiction-card">
              <h2 className="inst-jurisdiction-name">
                <Link to={`/data/jurisdictions/${j.code}`} className="inst-jurisdiction-link">
                  {j.name}
                </Link>
              </h2>
              <p className="inst-jurisdiction-regime">
                <span className="inst-regime-badge">{j.regime || 'Various'}</span>
              </p>
              <p className="inst-jurisdiction-meta">
                <span className="inst-jurisdiction-count">{j.entityCount} entities</span>
                {j.travelRule && <span className="inst-jurisdiction-travel-rule">Travel rule: {j.travelRule}</span>}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
