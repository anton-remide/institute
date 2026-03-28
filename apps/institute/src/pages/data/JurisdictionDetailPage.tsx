import { Link, useParams } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getJurisdictionByCode, getEntitiesByCountry } from '../../data/dataLoader';
import { getMentionedIn } from '../../data/contentLoader';
import { getReportsByJurisdiction } from '../../data/reportLoader';
import type { CountryReport } from '../../types/content';

const kindRoute: Record<string, string> = {
  research: 'research',
  perspective: 'perspectives',
  explains: 'explains',
  library: 'library',
};

function formatReportPeriod(start: string, end: string): string {
  const endDate = new Date(end);
  return endDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function formatMonthShort(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short' });
}

function formatYear(dateStr: string): string {
  return new Date(dateStr).getFullYear().toString();
}

function ReportCard({ report }: { report: CountryReport }) {
  return (
    <Link
      to={`/data/jurisdictions/${report.jurisdictionCode.toLowerCase()}/reports/${report.slug}`}
      className="inst-report-card"
    >
      <div className="inst-report-card__date-col">
        <span className="inst-report-card__month">{formatMonthShort(report.periodEnd)}</span>
        <span className="inst-report-card__year">{formatYear(report.periodEnd)}</span>
        <div className="inst-report-card__dot" />
      </div>
      <div className="inst-report-card__content">
        <h3 className="inst-report-card__title">{report.title}</h3>
        <p className="inst-report-card__summary">{report.summary}</p>
        {report.highlights.length > 0 && (
          <ul className="inst-report-card__highlights">
            {report.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="inst-report-card__highlight">{h}</li>
            ))}
          </ul>
        )}
        <div className="inst-report-card__meta">
          <span>{formatReportPeriod(report.periodStart, report.periodEnd)}</span>
          {report.sources.length > 0 && <span>{report.sources.length} sources</span>}
        </div>
      </div>
    </Link>
  );
}

export default function JurisdictionDetailPage() {
  const { code } = useParams<{ code: string }>();
  const upperCode = code?.toUpperCase() ?? '';

  const { data: jurisdiction, loading } = useQuery(
    () => getJurisdictionByCode(upperCode),
    [upperCode],
  );
  const { data: entities } = useQuery(
    () => getEntitiesByCountry(upperCode),
    [upperCode],
  );
  const { data: mentions } = useQuery(
    () => getMentionedIn(upperCode),
    [upperCode],
  );
  const { data: reports } = useQuery(
    () => getReportsByJurisdiction(upperCode, 6),
    [upperCode],
  );

  if (loading) {
    return <div className="inst-page"><p className="inst-loading">Loading...</p></div>;
  }

  if (!jurisdiction) {
    return (
      <div className="inst-page">
        <h1>Jurisdiction not found</h1>
        <Link to="/data/jurisdictions">← Back to Jurisdictions</Link>
      </div>
    );
  }

  return (
    <div className="inst-page inst-jurisdiction-detail">
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/data/jurisdictions" className="inst-breadcrumb-link">Jurisdictions</Link>
        <span className="inst-breadcrumb-sep" aria-hidden="true">/</span>
        <span className="inst-breadcrumb-current">{jurisdiction.name}</span>
      </nav>

      <header className="inst-profile-header">
        <h1 className="inst-page-title">{jurisdiction.name}</h1>
        <p className="inst-profile-id">Code: {jurisdiction.code}</p>
      </header>

      <section className="inst-profile-grid" aria-label="Jurisdiction profile">
        <dl className="inst-profile-dl">
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Regime</dt>
            <dd className="inst-profile-dd"><span className="inst-regime-badge">{jurisdiction.regime || 'Various'}</span></dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Regulator</dt>
            <dd className="inst-profile-dd">{jurisdiction.regulator || '—'}</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Travel rule</dt>
            <dd className="inst-profile-dd">{jurisdiction.travelRule || '—'}</dd>
          </div>
          <div className="inst-profile-row">
            <dt className="inst-profile-dt">Entities</dt>
            <dd className="inst-profile-dd">{jurisdiction.entityCount}</dd>
          </div>
        </dl>
      </section>

      {(entities ?? []).length > 0 && (
        <section className="inst-jurisdiction-entities" aria-label="Entities in jurisdiction">
          <h2 className="inst-section-heading">Entities ({(entities ?? []).length})</h2>
          <div className="inst-table-wrap">
            <table className="inst-data-table">
              <caption className="inst-visually-hidden">Entities in {jurisdiction.name}</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Sector</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {(entities ?? []).slice(0, 50).map((e) => (
                  <tr key={e.id}>
                    <td><Link to={`/data/entities/${e.id}`} className="inst-entity-link">{e.name}</Link></td>
                    <td>{e.sector}</td>
                    <td><span className={`inst-status-badge inst-status-badge--${e.status.toLowerCase()}`}>{e.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="inst-reports-section" aria-label="Monthly reports">
        <div className="inst-reports-section-header">
          <h2 className="inst-section-heading">Monthly Reports</h2>
          {(reports ?? []).length > 3 && (
            <Link
              to={`/data/jurisdictions/${code}/reports`}
              className="inst-reports-view-all"
            >
              View all reports →
            </Link>
          )}
        </div>
        {(reports ?? []).length > 0 ? (
          <div className="inst-reports-timeline">
            {(reports ?? []).slice(0, 3).map((r) => (
              <ReportCard key={r.id} report={r} />
            ))}
          </div>
        ) : (
          <div className="inst-reports-empty">
            <span className="inst-badge inst-badge--neutral">Coming soon</span>
            <p style={{ margin: 'var(--space-3) 0 0' }}>
              Monthly regulatory reports for {jurisdiction?.name ?? 'this jurisdiction'} will appear here.
            </p>
          </div>
        )}
      </section>

      {(mentions ?? []).length > 0 && (
        <section className="inst-mentioned-in" aria-label="Mentioned in content">
          <h2 className="inst-section-heading">Mentioned In</h2>
          <ul className="inst-mentioned-list">
            {(mentions ?? []).map((m, i) => (
              <li key={i} className="inst-mentioned-item">
                <Link to={`/${kindRoute[m.kind] ?? m.kind}/${m.slug}`} className="inst-mentioned-link">
                  <span className="inst-kind-badge inst-kind-badge--small">{m.kind}</span> {m.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
