import { Link, useParams } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getReportBySlug, getAdjacentReports } from '../../data/reportLoader';
import { getJurisdictionByCode } from '../../data/dataLoader';
import { renderArticleHtml } from '../../lib/renderArticleHtml';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatPeriod(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const sMonth = s.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const eMonth = e.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `${sMonth} – ${eMonth}`;
}

export default function CountryReportPage() {
  const { code, slug } = useParams<{ code: string; slug: string }>();
  const upperCode = code?.toUpperCase() ?? '';

  const { data: report, loading } = useQuery(
    () => slug ? getReportBySlug(slug) : Promise.resolve(null),
    [slug],
  );

  const { data: jurisdiction } = useQuery(
    () => getJurisdictionByCode(upperCode),
    [upperCode],
  );

  const { data: adjacent } = useQuery(
    () =>
      report
        ? getAdjacentReports(report.jurisdictionCode, report.periodEnd)
        : Promise.resolve({ prev: null, next: null }),
    [report?.id],
  );

  if (loading) {
    return (
      <div className="inst-page">
        <div className="inst-loading-skeleton">
          <div className="inst-skeleton-block inst-skeleton-block--narrow" />
          <div className="inst-skeleton-block inst-skeleton-block--wide" style={{ height: 40 }} />
          <div className="inst-skeleton-block" />
          <div className="inst-skeleton-block" style={{ height: 200 }} />
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="inst-page">
        <div className="inst-empty-state">
          <h1>Report not found</h1>
          <p>
            No published report at{' '}
            <code>/data/jurisdictions/{code}/reports/{slug}</code>
          </p>
          <Link
            to={`/data/jurisdictions/${code}`}
            className="inst-btn inst-btn--secondary"
          >
            ← Back to {jurisdiction?.name ?? 'jurisdiction'}
          </Link>
        </div>
      </div>
    );
  }

  const jurisdictionName = jurisdiction?.name ?? report.jurisdictionCode;

  return (
    <div className="inst-page inst-report-detail">
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/data/jurisdictions" className="inst-breadcrumb-link">
          Jurisdictions
        </Link>
        <span className="inst-breadcrumb__sep" aria-hidden="true">/</span>
        <Link to={`/data/jurisdictions/${code}`} className="inst-breadcrumb-link">
          {jurisdictionName}
        </Link>
        <span className="inst-breadcrumb__sep" aria-hidden="true">/</span>
        <span className="inst-breadcrumb__current">Monthly Report</span>
      </nav>

      <header>
        <div className="inst-report-detail__period">
          <span className="inst-badge inst-badge--accent">Monthly Report</span>
          <span>{formatPeriod(report.periodStart, report.periodEnd)}</span>
        </div>

        <h1 className="inst-report-detail__title">{report.title}</h1>

        {report.summary && (
          <p className="inst-report-detail__summary">{report.summary}</p>
        )}

        <div className="inst-report-detail__byline">
          <span style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>
            RemiDe
          </span>
          <span className="inst-report-detail__byline-sep">·</span>
          <time dateTime={report.publishedAt}>
            {formatDate(report.publishedAt)}
          </time>
          {report.sources.length > 0 && (
            <>
              <span className="inst-report-detail__byline-sep">·</span>
              <span>{report.sources.length} sources</span>
            </>
          )}
        </div>
      </header>

      {report.highlights.length > 0 && (
        <div className="inst-article__callout">
          <p className="inst-article__callout-label">Key Highlights</p>
          <ul className="inst-article__callout-list">
            {report.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      <div
        className="inst-prose"
        role="region"
        aria-label="Report body"
        dangerouslySetInnerHTML={{ __html: renderArticleHtml(report.body) }}
      />

      {report.tags.length > 0 && (
        <section className="inst-article__section">
          <h2 className="inst-article__section-heading">Tags</h2>
          <div className="inst-chip-group">
            {report.tags.map((t) => (
              <Link key={t} to={`/search?tag=${t}`} className="inst-chip inst-chip--link">
                {t}
              </Link>
            ))}
          </div>
        </section>
      )}

      {report.sources.length > 0 && (
        <section className="inst-article__section">
          <h2 className="inst-article__section-heading">Sources</h2>
          <div className="inst-article__sources">
            {report.sources.map((s, i) => (
              <a
                key={i}
                href={s.url}
                className="inst-article__source-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{s.name}</span>
                <span className="inst-article__source-arrow">→</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {(adjacent?.prev || adjacent?.next) && (
        <nav className="inst-report-nav" aria-label="Adjacent reports">
          {adjacent.prev ? (
            <Link
              to={`/data/jurisdictions/${code}/reports/${adjacent.prev.slug}`}
              className="inst-report-nav__link"
            >
              <span className="inst-report-nav__label">← Previous</span>
              <span className="inst-report-nav__title">
                {adjacent.prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {adjacent.next && (
            <Link
              to={`/data/jurisdictions/${code}/reports/${adjacent.next.slug}`}
              className="inst-report-nav__link inst-report-nav__link--next"
            >
              <span className="inst-report-nav__label">Next →</span>
              <span className="inst-report-nav__title">
                {adjacent.next.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      <div className="inst-detail-back">
        <Link
          to={`/data/jurisdictions/${code}`}
          className="inst-btn inst-btn--secondary"
        >
          ← Back to {jurisdictionName}
        </Link>
      </div>
    </div>
  );
}
