import { Link } from 'react-router-dom';
import { Badge, ContentCard, ContentCardGrid, ImageHeader, StatCard } from '@remide/ui';
import { useQuery } from '../hooks/useQuery';
import { getPublishedContent, getLibraryItems, getFeaturedContent } from '../data/contentLoader';
import { getEntityStats } from '../data/dataLoader';
import { getLatestReports } from '../data/reportLoader';
import type { InstituteContent, LibraryItem, CountryReport } from '../types/content';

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

const KIND_COLORS: Record<string, { bg: string; text: string }> = {
  research: { bg: 'rgba(43, 122, 75, 0.08)', text: '#2B7A4B' },
  perspective: { bg: 'rgba(67, 56, 202, 0.08)', text: '#4338CA' },
  explains: { bg: 'rgba(255, 95, 15, 0.08)', text: '#FF5F0F' },
};

function buildMeta(item: InstituteContent): string {
  const parts: string[] = [];
  if (item.sources.length > 0) parts.push(`${item.sources.length} sources`);
  if (item.estimatedReadTime > 0) parts.push(`${item.estimatedReadTime} min`);
  parts.push(formatDate(item.publishedAt));
  return parts.join(' · ');
}

export default function HomePage() {
  const { data: featured } = useQuery(() => getFeaturedContent(), []);
  const { data: latest } = useQuery(() => getPublishedContent(), []);
  const { data: library } = useQuery(() => getLibraryItems(), []);
  const { data: stats } = useQuery(() => getEntityStats(), []);
  const { data: reports } = useQuery(() => getLatestReports(3), []);

  const latestItems = (latest ?? []).filter((c) => !c.featured).slice(0, 6);
  const latestReports = (reports ?? []) as CountryReport[];
  const libraryPicks = (library ?? []).slice(0, 3);

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* ── Featured Hero ── */}
      {featured ? (
        <Link
          to={`/${kindRoute[featured.kind]}/${featured.slug}`}
          style={{ display: 'block', textDecoration: 'none', marginBottom: 48 }}
        >
          <ImageHeader
            title={featured.title}
            subtitle={featured.excerpt}
            image={featured.ogImage || undefined}
            badge={<Badge variant="accent" size="sm">Research Report</Badge>}
          />
        </Link>
      ) : (
        <div
          className="st-image-header"
          style={{ marginBottom: 48, minHeight: 200 }}
        >
          <div className="st-image-header__overlay" />
          <div className="st-image-header__content">
            <div className="st-skeleton" style={{ height: 20, width: 120, background: 'rgba(255,255,255,0.2)' }} />
            <div className="st-skeleton" style={{ height: 40, width: '70%', marginTop: 12, background: 'rgba(255,255,255,0.15)' }} />
          </div>
        </div>
      )}

      {/* ── Latest Content ── */}
      <section style={{ marginBottom: 48 }}>
        <h6 className="st-section-label" style={{ marginBottom: 8 }}>Intel</h6>
        <h2 style={{
          fontFamily: 'var(--font2)',
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
          lineHeight: 1.08,
          marginBottom: 24,
        }}>
          Latest
        </h2>
        <ContentCardGrid columns={2}>
          {latestItems.map((item: InstituteContent) => (
            <ContentCard
              key={item.id}
              title={item.title}
              description={item.excerpt}
              to={`/${kindRoute[item.kind]}/${item.slug}`}
              badge={<Badge label={item.kind} colorMap={KIND_COLORS} size="sm" />}
              meta={buildMeta(item)}
            />
          ))}
        </ContentCardGrid>
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Link to="/archive" className="st-btn st-btn-outline">
            View Archive →
          </Link>
        </div>
      </section>

      {/* ── Data Pulse ── */}
      <section style={{ marginBottom: 48 }}>
        <h6 className="st-section-label" style={{ marginBottom: 8 }}>Data</h6>
        <h2 style={{
          fontFamily: 'var(--font2)',
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
          lineHeight: 1.08,
          marginBottom: 24,
        }}>
          Data Pulse
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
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
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Link to="/data" className="st-btn st-btn-outline">
            Explore Data →
          </Link>
        </div>
      </section>

      {/* ── Latest Reports ── */}
      {latestReports.length > 0 && (
        <section style={{ marginBottom: 48 }}>
          <h6 className="st-section-label" style={{ marginBottom: 8 }}>Data</h6>
          <h2 style={{
            fontFamily: 'var(--font2)',
            textTransform: 'uppercase',
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            marginBottom: 24,
          }}>
            Country Reports
          </h2>
          <ContentCardGrid columns={3}>
            {latestReports.map((report: CountryReport) => (
              <ContentCard
                key={report.id}
                title={report.title}
                description={report.summary}
                to={`/data/jurisdictions/${report.jurisdictionCode.toLowerCase()}/reports/${report.slug}`}
                badge={<Badge label={report.jurisdictionCode} size="sm" />}
                meta={formatDate(report.publishedAt)}
              />
            ))}
          </ContentCardGrid>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Link to="/data/reports" className="st-btn st-btn-outline">
              All Reports →
            </Link>
          </div>
        </section>
      )}

      {/* ── Library Picks ── */}
      <section style={{ marginBottom: 48 }}>
        <h6 className="st-section-label" style={{ marginBottom: 8 }}>Library</h6>
        <h2 style={{
          fontFamily: 'var(--font2)',
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
          lineHeight: 1.08,
          marginBottom: 4,
        }}>
          Library Picks
        </h2>
        <p style={{
          color: 'var(--color-text-secondary)',
          fontSize: 'var(--type-body)',
          marginBottom: 24,
        }}>
          Curated external research with editorial framing
        </p>
        <ContentCardGrid columns={3}>
          {libraryPicks.map((item: LibraryItem) => (
            <ContentCard
              key={item.id}
              title={item.title}
              description={item.curatorNote}
              to={`/library/${item.slug}`}
              meta={item.organization}
            />
          ))}
        </ContentCardGrid>
      </section>

      {/* ── Newsletter ── */}
      <div className="st-card clip-lg" style={{ padding: '40px 36px', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: 'var(--font2)',
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
          lineHeight: 1.08,
          marginBottom: 8,
        }}>
          Stay informed
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--type-body)', marginBottom: 24 }}>
          Market intelligence delivered weekly. No spam.
        </p>
        <form
          action="#"
          method="post"
          style={{ display: 'flex', gap: 8, maxWidth: 400, margin: '0 auto' }}
        >
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="st-input"
            autoComplete="email"
            aria-label="Email address"
          />
          <button type="submit" className="st-btn">Subscribe</button>
        </form>
      </div>
    </div>
  );
}
