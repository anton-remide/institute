import { useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '../hooks/useQuery';
import { getPublishedContent, getLibraryItems } from '../data/contentLoader';
import { searchGlobal } from '../data/dataLoader';
import type { InstituteContent, LibraryItem } from '../types/content';
import type { Entity, Jurisdiction } from '../data/dataLoader';

const kindRoute: Record<string, string> = {
  research: 'research',
  perspective: 'perspectives',
  explains: 'explains',
};

type Tab = 'content' | 'data' | 'library';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? searchParams.get('tag') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<Tab>('content');

  const q = query.trim().toLowerCase();

  const { data: allContent } = useQuery(() => getPublishedContent(), []);
  const { data: library } = useQuery(() => getLibraryItems(), []);
  const { data: dataResults } = useQuery(
    () => q.length >= 2 ? searchGlobal(q) : Promise.resolve({ entities: [], jurisdictions: [] }),
    [q],
  );

  const filteredContent = q.length >= 2
    ? (allContent ?? []).filter((c: InstituteContent) =>
        c.title.toLowerCase().includes(q) ||
        c.excerpt.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      )
    : [];

  const filteredLibrary = q.length >= 2
    ? (library ?? []).filter((item: LibraryItem) =>
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    : [];

  const entities = dataResults?.entities ?? [];
  const jurisdictions = dataResults?.jurisdictions ?? [];

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  }, [query, setSearchParams]);

  return (
    <div className="inst-page inst-search">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Search</h1>
      </header>

      <form className="inst-search-form" role="search" onSubmit={handleSubmit}>
        <label htmlFor="inst-search-query" className="inst-search-label">Search query</label>
        <input
          id="inst-search-query"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search content, entities, jurisdictions…"
          className="inst-search-input"
        />
        <button type="submit" className="inst-search-submit">Search</button>
      </form>

      <div className="inst-search-tabs" role="tablist" aria-label="Result groups">
        <button type="button" className={`inst-search-tab ${activeTab === 'content' ? 'inst-search-tab--active' : ''}`}
          role="tab" onClick={() => setActiveTab('content')}>
          Content ({filteredContent.length})
        </button>
        <button type="button" className={`inst-search-tab ${activeTab === 'data' ? 'inst-search-tab--active' : ''}`}
          role="tab" onClick={() => setActiveTab('data')}>
          Data ({entities.length + jurisdictions.length})
        </button>
        <button type="button" className={`inst-search-tab ${activeTab === 'library' ? 'inst-search-tab--active' : ''}`}
          role="tab" onClick={() => setActiveTab('library')}>
          Library ({filteredLibrary.length})
        </button>
      </div>

      <div className="inst-search-results" aria-label="Search results">
        {q.length < 2 && <p className="inst-search-placeholder">Type at least 2 characters to search.</p>}

        {activeTab === 'content' && filteredContent.length > 0 && (
          <ul className="inst-search-result-list">
            {filteredContent.map((c: InstituteContent) => (
              <li key={c.id} className="inst-search-result-item">
                <span className="inst-kind-badge inst-kind-badge--small">{c.kind}</span>
                <Link to={`/${kindRoute[c.kind]}/${c.slug}`}>{c.title}</Link>
                <p className="inst-search-result-excerpt">{c.excerpt}</p>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'data' && (
          <>
            {jurisdictions.length > 0 && (
              <div>
                <h3 className="inst-search-group-title">Jurisdictions</h3>
                <ul className="inst-search-result-list">
                  {jurisdictions.map((j: Jurisdiction) => (
                    <li key={j.code} className="inst-search-result-item">
                      <Link to={`/data/jurisdictions/${j.code}`}>{j.name}</Link>
                      <span className="inst-search-result-meta">{j.regime} · {j.entityCount} entities</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {entities.length > 0 && (
              <div>
                <h3 className="inst-search-group-title">Entities</h3>
                <ul className="inst-search-result-list">
                  {entities.map((e: Entity) => (
                    <li key={e.id} className="inst-search-result-item">
                      <Link to={`/data/entities/${e.id}`}>{e.name}</Link>
                      <span className="inst-search-result-meta">{e.country} · {e.sector}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        {activeTab === 'library' && filteredLibrary.length > 0 && (
          <ul className="inst-search-result-list">
            {filteredLibrary.map((item: LibraryItem) => (
              <li key={item.id} className="inst-search-result-item">
                <Link to={`/library/${item.slug}`}>{item.title}</Link>
                <span className="inst-search-result-meta">{item.organization}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
