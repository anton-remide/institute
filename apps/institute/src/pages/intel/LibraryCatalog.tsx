import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getLibraryItems } from '../../data/contentLoader';
import type { LibraryItem } from '../../types/content';

export default function LibraryCatalog() {
  const { data: items, loading } = useQuery(() => getLibraryItems(), []);
  const libraryItems = items ?? [];

  return (
    <div className="inst-page inst-library-catalog">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Library</h1>
        <p className="inst-page-subtitle">Curated external research and reports with editorial framing.</p>
      </header>

      <section className="inst-library-grid" aria-label="Library items">
        {loading && <p className="inst-loading">Loading...</p>}
        {libraryItems.map((item: LibraryItem) => (
          <article key={item.id} className="inst-library-card">
            <p className="inst-library-org">{item.organization}</p>
            <h2 className="inst-library-card-title">
              <Link to={`/library/${item.slug}`} className="inst-library-card-link">
                {item.title}
              </Link>
            </h2>
            <p className="inst-library-curator-note">
              <span className="inst-library-curator-label">Curator note </span>
              {item.curatorNote}
            </p>
            {item.keyFindings.length > 0 && (
              <ul className="inst-library-findings">
                {item.keyFindings.map((f, i) => (
                  <li key={i} className="inst-library-finding">{f}</li>
                ))}
              </ul>
            )}
            {item.tags.length > 0 && (
              <div className="inst-tag-pills" role="list">
                {item.tags.map((t) => (
                  <span key={t} className="inst-tag-pill" role="listitem">{t}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
