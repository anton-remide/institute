import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getPublishedContent } from '../../data/contentLoader';
import type { ResearchContent } from '../../types/content';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ResearchCatalog() {
  const { data: items, loading } = useQuery(() => getPublishedContent('research'), []);
  const articles = (items ?? []) as ResearchContent[];
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = [...new Set(articles.flatMap((a) => a.tags))].sort();
  const filtered = activeTag ? articles.filter((a) => a.tags.includes(activeTag)) : articles;

  return (
    <div className="inst-page">
      {/* ── Page header (= st-hero / st-section-title) ── */}
      <header className="inst-page-header">
        <div className="inst-section-title">
          <span className="inst-section-label">Intel</span>
          <h1>Research</h1>
          <p>Data analysis and market intelligence. Heavily sourced.</p>
        </div>
      </header>

      {/* ── Filter chips (= st-filter-chip-group) ── */}
      {allTags.length > 0 && (
        <div className="inst-filter-chip-group" role="group" aria-label="Filter by tag">
          <button
            type="button"
            className={`inst-filter-chip${!activeTag ? ' is-active' : ''}`}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`inst-filter-chip${activeTag === tag ? ' is-active' : ''}`}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* ── Card grid (= st-card grid) ── */}
      {loading ? (
        <div className="inst-loading-state">
          {[1, 2, 3].map((i) => (
            <div key={i} className="inst-card-skeleton">
              <div className="inst-skeleton-block inst-skeleton-block--narrow" />
              <div className="inst-skeleton-block inst-skeleton-block--wide" />
              <div className="inst-skeleton-block" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="inst-empty-state">
          <p>No research articles found{activeTag ? ` for "${activeTag}"` : ''}.</p>
        </div>
      ) : (
        <div className="inst-card-grid">
          {filtered.map((article) => (
            <Link key={article.id} to={`/research/${article.slug}`} className="inst-content-card">
              <div className="inst-content-card__body">
                <h2 className="inst-content-card__title">{article.title}</h2>
                <p className="inst-content-card__excerpt">{article.excerpt}</p>
              </div>
              <div className="inst-content-card__footer">
                <div className="inst-chip-group">
                  {article.tags.slice(0, 3).map((t) => (
                    <span key={t} className="inst-chip">{t}</span>
                  ))}
                </div>
                <div className="inst-content-card__meta">
                  {article.sources.length > 0 && <span>{article.sources.length} sources</span>}
                  {article.estimatedReadTime > 0 && <span>{article.estimatedReadTime} min</span>}
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
