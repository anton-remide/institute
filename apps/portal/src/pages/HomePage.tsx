import { Link } from 'react-router-dom';
import { Badge, StatCard } from '@remide/ui';
import { useQuery } from '../hooks/useQuery';
import { getPublishedContent, getLibraryItems, getFeaturedContent } from '../data/contentLoader';
import { getEntityStats } from '../data/dataLoader';
import type { InstituteContent, LibraryItem } from '../types/content';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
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
    <div className="portal-home">
      {/* Featured Hero */}
      <section className="portal-home__featured" aria-label="Featured post">
        {featured ? (
          <Link
            to={`/${kindRoute[featured.kind]}/${featured.slug}`}
            className="portal-home__featured-link"
          >
            <article className="portal-home__featured-card">
              <div className="portal-home__featured-badges">
                <Badge variant="accent">Featured</Badge>
                <Badge variant="neutral">{featured.kind}</Badge>
              </div>
              <h1 className="portal-home__featured-title">{featured.title}</h1>
              <p className="portal-home__featured-excerpt">{featured.excerpt}</p>
              <div className="portal-home__featured-meta">
                <span>{featured.author.name}</span>
                <span>·</span>
                <time dateTime={featured.publishedAt}>
                  {formatDate(featured.publishedAt)}
                </time>
                {featured.estimatedReadTime > 0 && (
                  <>
                    <span>·</span>
                    <span>{featured.estimatedReadTime} min read</span>
                  </>
                )}
              </div>
            </article>
          </Link>
        ) : (
          <article className="portal-home__featured-card">
            <div className="st-skeleton" style={{ height: 24, width: 120 }} />
            <div className="st-skeleton" style={{ height: 40, width: '80%', marginTop: 12 }} />
            <div className="st-skeleton" style={{ height: 20, width: '60%', marginTop: 8 }} />
          </article>
        )}
      </section>

      {/* Latest Content */}
      <section className="portal-home__section" aria-label="Latest content">
        <div className="st-section-title">
          <span className="st-label">Intel</span>
          <h2>Latest</h2>
        </div>
        <div className="portal-home__grid">
          {latestItems.map((item: InstituteContent) => (
            <Link
              key={item.id}
              to={`/${kindRoute[item.kind]}/${item.slug}`}
              className="st-content-card"
            >
              <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <Badge variant="neutral">{item.kind}</Badge>
              </div>
              <h3 className="st-content-card__title">{item.title}</h3>
              <p className="st-content-card__description">{item.excerpt}</p>
              <div className="st-content-card__meta">
                {item.sources.length > 0 && <span>{item.sources.length} sources</span>}
                {item.estimatedReadTime > 0 && <span>{item.estimatedReadTime} min</span>}
                <span>{formatDate(item.publishedAt)}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="portal-home__more">
          <Link to="/archive" className="st-btn st-btn-outline">
            View Archive →
          </Link>
        </div>
      </section>

      {/* Data Pulse */}
      <section className="portal-home__section" aria-label="Data pulse">
        <div className="st-section-title">
          <span className="st-label">Data</span>
          <h2>Data Pulse</h2>
        </div>
        <div className="portal-home__stats-row">
          <StatCard
            value={stats?.total.toLocaleString() ?? '…'}
            label="Entities"
          />
          <StatCard
            value={stats?.jurisdictionCount?.toString() ?? '…'}
            label="Jurisdictions"
          />
          <StatCard
            value={stats?.crypto.toLocaleString() ?? '…'}
            label="Crypto-related"
          />
        </div>
        <div className="portal-home__more">
          <Link to="/data" className="st-btn st-btn-outline">
            Explore Data →
          </Link>
        </div>
      </section>

      {/* Library Picks */}
      <section className="portal-home__section" aria-label="Library picks">
        <div className="st-section-title">
          <span className="st-label">Library</span>
          <h2>Library Picks</h2>
          <p>Curated external research with editorial framing</p>
        </div>
        <div className="portal-home__library-grid">
          {libraryPicks.map((item: LibraryItem) => (
            <Link
              key={item.id}
              to={`/library/${item.slug}`}
              className="portal-home__library-card"
            >
              <span className="portal-home__library-org">{item.organization}</span>
              <h3 className="portal-home__library-title">{item.title}</h3>
              <p className="portal-home__library-note">{item.curatorNote}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="portal-home__newsletter" aria-label="Newsletter signup">
        <div className="st-section-title" style={{ textAlign: 'center' }}>
          <h2>Stay informed</h2>
          <p>Market intelligence delivered weekly. No spam.</p>
        </div>
        <form className="portal-home__newsletter-form" action="#" method="post">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="st-input"
            autoComplete="email"
            aria-label="Email address"
          />
          <button type="submit" className="st-btn">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
