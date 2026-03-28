import { Link } from 'react-router-dom';
import { useQuery } from '../hooks/useQuery';
import { getPublishedContent, getLibraryItems, getFeaturedContent } from '../data/contentLoader';
import { getEntityStats } from '../data/dataLoader';
import type { InstituteContent, LibraryItem } from '../types/content';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const kindRoute: Record<string, string> = {
  research: 'research',
  perspective: 'perspectives',
  explains: 'explains',
};

export default function HomePage() {
  const { data: featured } = useQuery(() => getFeaturedContent(), []);
  const { data: latest } = useQuery(() => getPublishedContent(), []);
  const { data: library } = useQuery(() => getLibraryItems(), []);
  const { data: stats } = useQuery(() => getEntityStats(), []);

  const latestItems = (latest ?? []).filter((c) => !c.featured).slice(0, 6);
  const libraryPicks = (library ?? []).slice(0, 3);

  return (
    <div className="inst-page inst-home">

      {/* ── 1. Featured Hero ── */}
      <section className="inst-home__featured" aria-label="Featured post">
        {featured ? (
          <Link to={`/${kindRoute[featured.kind]}/${featured.slug}`} className="inst-home__featured-link">
            <article className="inst-home__featured-card">
              <div className="inst-home__featured-badges">
                <span className="inst-badge inst-badge--accent">Featured</span>
                <span className="inst-badge inst-badge--neutral">{featured.kind}</span>
              </div>
              <h1 className="inst-home__featured-title">{featured.title}</h1>
              <p className="inst-home__featured-excerpt">{featured.excerpt}</p>
              <div className="inst-home__featured-meta">
                <span>{featured.author.name}</span>
                <span className="inst-home__featured-dot">·</span>
                <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                {featured.estimatedReadTime > 0 && (
                  <>
                    <span className="inst-home__featured-dot">·</span>
                    <span>{featured.estimatedReadTime} min read</span>
                  </>
                )}
              </div>
            </article>
          </Link>
        ) : (
          <article className="inst-home__featured-card inst-home__featured-card--loading">
            <div className="inst-skeleton-block inst-skeleton-block--narrow" />
            <div className="inst-skeleton-block inst-skeleton-block--wide" />
            <div className="inst-skeleton-block" />
          </article>
        )}
      </section>

      {/* ── 2. Latest Content ── */}
      <section className="inst-home__section" aria-label="Latest content">
        <div className="inst-section-title">
          <span className="inst-section-label">Intel</span>
          <h2>Latest</h2>
        </div>
        <div className="inst-home__grid">
          {latestItems.map((item: InstituteContent) => (
            <Link key={item.id} to={`/${kindRoute[item.kind]}/${item.slug}`} className="inst-home__card">
              <div className="inst-home__card-badges">
                <span className="inst-badge inst-badge--neutral">{item.kind}</span>
              </div>
              <h3 className="inst-home__card-title">{item.title}</h3>
              <p className="inst-home__card-excerpt">{item.excerpt}</p>
              <div className="inst-home__card-meta">
                {item.sources.length > 0 && <span>{item.sources.length} sources</span>}
                {item.estimatedReadTime > 0 && <span>{item.estimatedReadTime} min</span>}
                <span>{formatDate(item.publishedAt)}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="inst-home__more">
          <Link to="/archive" className="inst-btn inst-btn--secondary">View Archive →</Link>
        </div>
      </section>

      {/* ── 3. Data Pulse ── */}
      <section className="inst-home__section inst-home__data-pulse" aria-label="Data pulse">
        <div className="inst-section-title">
          <span className="inst-section-label">Data</span>
          <h2>Data Pulse</h2>
        </div>
        <div className="inst-home__stats-row">
          <div className="inst-stat-card">
            <span className="inst-stat-card__value">{stats?.total.toLocaleString() ?? '…'}</span>
            <span className="inst-stat-card__label">Entities</span>
          </div>
          <div className="inst-stat-card">
            <span className="inst-stat-card__value">{stats?.jurisdictionCount ?? '…'}</span>
            <span className="inst-stat-card__label">Jurisdictions</span>
          </div>
          <div className="inst-stat-card">
            <span className="inst-stat-card__value">{stats?.crypto.toLocaleString() ?? '…'}</span>
            <span className="inst-stat-card__label">Crypto-related</span>
          </div>
        </div>
        <div className="inst-home__more">
          <Link to="/data" className="inst-btn inst-btn--secondary">Explore Data →</Link>
        </div>
      </section>

      {/* ── 4. Library Picks ── */}
      <section className="inst-home__section" aria-label="Library picks">
        <div className="inst-section-title">
          <span className="inst-section-label">Library</span>
          <h2>Library Picks</h2>
          <p>Curated external research with editorial framing</p>
        </div>
        <div className="inst-home__library-grid">
          {libraryPicks.map((item: LibraryItem) => (
            <Link key={item.id} to={`/library/${item.slug}`} className="inst-home__library-card">
              <span className="inst-home__library-org">{item.organization}</span>
              <h3 className="inst-home__library-title">{item.title}</h3>
              <p className="inst-home__library-note">{item.curatorNote}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 5. Newsletter ── */}
      <section className="inst-home__section inst-home__newsletter" aria-label="Newsletter signup">
        <div className="inst-section-title">
          <h2>Stay informed</h2>
          <p>Market intelligence delivered weekly. No spam.</p>
        </div>
        <form className="inst-home__newsletter-form" action="#" method="post">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="inst-search-input"
            autoComplete="email"
            aria-label="Email address"
          />
          <button type="submit" className="inst-btn inst-btn--primary">Subscribe</button>
        </form>
      </section>
    </div>
  );
}
