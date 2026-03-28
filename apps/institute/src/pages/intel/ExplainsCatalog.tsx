import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getPublishedContent } from '../../data/contentLoader';
import type { ExplainsContent } from '../../types/content';

export default function ExplainsCatalog() {
  const { data: items, loading } = useQuery(() => getPublishedContent('explains'), []);
  const articles = (items ?? []) as ExplainsContent[];
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = [...new Set(articles.flatMap((a) => a.tags))].sort();
  const filtered = activeTag ? articles.filter((a) => a.tags.includes(activeTag)) : articles;

  return (
    <div className="inst-page">
      <header className="inst-page-header">
        <div className="inst-section-title">
          <span className="inst-section-label">Intel</span>
          <h1>Explains</h1>
          <p>Educational reference. "What is X", "How does X work".</p>
        </div>
      </header>

      {/* Filter chips */}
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

      {/* Card grid */}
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
          <p>No explains articles found{activeTag ? ` for "${activeTag}"` : ''}.</p>
        </div>
      ) : (
        <div className="inst-card-grid">
          {filtered.map((article) => (
            <Link key={article.id} to={`/explains/${article.slug}`} className="inst-content-card">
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
                  {article.definitionOf && <span>Defines: {article.definitionOf}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
