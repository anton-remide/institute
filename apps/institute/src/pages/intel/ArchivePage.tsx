import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getPublishedContent } from '../../data/contentLoader';
import type { ContentKind } from '../../types/content';

const TYPE_FILTERS: Array<{ label: string; value: ContentKind | null }> = [
  { label: 'All', value: null },
  { label: 'Research', value: 'research' },
  { label: 'Perspectives', value: 'perspective' },
  { label: 'Explains', value: 'explains' },
];

const kindRoute: Record<string, string> = {
  research: 'research',
  perspective: 'perspectives',
  explains: 'explains',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ArchivePage() {
  const [kindFilter, setKindFilter] = useState<ContentKind | null>(null);
  const { data: allContent, loading } = useQuery(() => getPublishedContent(), []);

  const filtered = kindFilter
    ? (allContent ?? []).filter((c) => c.kind === kindFilter)
    : (allContent ?? []);

  return (
    <div className="inst-page inst-archive-page">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Archive</h1>
        <p className="inst-page-subtitle">{filtered.length} articles</p>
      </header>

      <div className="inst-archive-toolbar">
        <div className="inst-filter-group" role="group" aria-label="Content type">
          <span className="inst-filter-label">Type</span>
          <div className="inst-filter-buttons">
            {TYPE_FILTERS.map(({ label, value }) => (
              <button
                key={label}
                type="button"
                className={`inst-filter-btn ${kindFilter === value ? 'inst-filter-btn--active' : ''}`}
                onClick={() => setKindFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading && <p className="inst-loading">Loading...</p>}

      <ul className="inst-archive-list" aria-label="All content">
        {filtered.map((item) => (
          <li key={item.id} className="inst-archive-list-item">
            <span className="inst-archive-type">{item.kind}</span>
            <Link to={`/${kindRoute[item.kind]}/${item.slug}`} className="inst-archive-link">
              {item.title}
            </Link>
            <time className="inst-archive-date" dateTime={item.publishedAt}>
              {formatDate(item.publishedAt)}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}
