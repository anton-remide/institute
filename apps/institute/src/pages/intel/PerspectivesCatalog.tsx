import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getPublishedContent } from '../../data/contentLoader';
import type { PerspectiveContent } from '../../types/content';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function PerspectivesCatalog() {
  const { data: items, loading } = useQuery(() => getPublishedContent('perspective'), []);
  const articles = (items ?? []) as PerspectiveContent[];
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const featured = articles.find((a) => a.featured && a.format === 'long-form');
  const rest = articles.filter((a) => a !== featured);
  const allTags = [...new Set(rest.flatMap((a) => a.tags))].sort();
  const filtered = activeTag ? rest.filter((a) => a.tags.includes(activeTag)) : rest;

  return (
    <div className="inst-page">
      <header className="inst-page-header">
        <div className="inst-section-title">
          <span className="inst-section-label">Intel</span>
          <h1>Perspectives</h1>
          <p>Practical takes, guides, playbooks, how-tos. Sourced.</p>
        </div>
      </header>

      {/* Featured (if any) */}
      {featured && (
        <section className="inst-home__featured" style={{ marginBottom: 'var(--space-10)' }} aria-label="Featured perspective">
          <Link to={`/perspectives/${featured.slug}`} className="inst-home__featured-link">
            <article className="inst-home__featured-card">
              <div className="inst-home__featured-badges">
                <span className="inst-badge inst-badge--accent">Featured</span>
                <span className="inst-badge inst-badge--neutral">Long-form</span>
              </div>
              <h2 className="inst-home__featured-title" style={{ fontSize: 'var(--type-heading-1)' }}>{featured.title}</h2>
              <p className="inst-home__featured-excerpt">{featured.excerpt}</p>
              <div className="inst-home__featured-meta">
                {featured.estimatedReadTime > 0 && <span>{featured.estimatedReadTime} min read</span>}
                <span className="inst-home__featured-dot">·</span>
                <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
              </div>
            </article>
          </Link>
        </section>
      )}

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
      ) : (
        <div className="inst-card-grid">
          {filtered.map((article) => (
            <Link key={article.id} to={`/perspectives/${article.slug}`} className="inst-content-card">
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
                  {article.difficulty && <span>{article.difficulty}</span>}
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
