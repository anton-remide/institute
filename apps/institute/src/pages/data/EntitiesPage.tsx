import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getEntities, searchGlobal } from '../../data/dataLoader';
import type { Entity } from '../../data/dataLoader';

export default function EntitiesPage() {
  const [search, setSearch] = useState('');
  const { data: entities, loading } = useQuery(() => getEntities(200), []);
  const { data: searchResults } = useQuery(
    () => search.length >= 2 ? searchGlobal(search).then((r) => r.entities) : Promise.resolve(null),
    [search],
  );

  const displayEntities = searchResults ?? entities ?? [];

  return (
    <div className="inst-page inst-entities-page">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Entities</h1>
        <p className="inst-page-subtitle">{loading ? 'Loading...' : `${displayEntities.length} regulated entities`}</p>
      </header>

      <div className="inst-entities-toolbar">
        <label className="inst-search-field">
          <span className="inst-visually-hidden">Search entities</span>
          <input
            type="search"
            className="inst-search-input"
            placeholder="Search by name, country, or license…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <div className="inst-table-wrap">
        <table className="inst-data-table">
          <caption className="inst-visually-hidden">Regulated entities</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Country</th>
              <th scope="col">Sector</th>
              <th scope="col">License Type</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {displayEntities.map((row: Entity) => (
              <tr key={row.id}>
                <td>
                  <Link to={`/data/entities/${row.id}`} className="inst-entity-link">
                    {row.name}
                  </Link>
                </td>
                <td>{row.country}</td>
                <td>{row.sector}</td>
                <td>{row.licenseType}</td>
                <td>
                  <span className={`inst-status-badge inst-status-badge--${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
