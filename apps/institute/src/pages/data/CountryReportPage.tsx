import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useQuery } from '../../hooks/useQuery';
import { getReportBySlug, getAdjacentReports } from '../../data/reportLoader';
import { getJurisdictionByCode } from '../../data/dataLoader';
import { supabase } from '../../lib/supabase';
import { renderArticleHtml } from '../../lib/renderArticleHtml';
import { splitReportHtmlByH2 } from '../../utils/splitReportHtmlByH2';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatPeriod(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  return `${s.toLocaleDateString('en-US', { month: 'long' })} – ${e.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
}

function stripLeadingDuplicateH1(html: string, title: string): string {
  const trimmed = html.trim();
  const re = /^<h1[^>]*>([\s\S]*?)<\/h1>\s*/i;
  const m = trimmed.match(re);
  if (!m) return html;
  const innerText = m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const t = title.replace(/\s+/g, ' ').trim().toLowerCase();
  if (!innerText || !t) return html;
  if (innerText === t || t.includes(innerText) || innerText.includes(t.slice(0, Math.min(48, t.length)))) {
    return trimmed.slice(m[0].length).trim();
  }
  return html;
}

export default function CountryReportPage() {
  const { code: routeCode, slug } = useParams<{ code: string; slug: string }>();
  const upperCode = routeCode?.toUpperCase() ?? '';

  const { data: report, loading, error: reportError } = useQuery(
    () => (slug ? getReportBySlug(slug, upperCode || undefined) : Promise.resolve(null)),
    [slug, upperCode],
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

  const bodyHtml = useMemo(() => {
    if (!report?.body) return '';
    try {
      const raw = renderArticleHtml(report.body);
      return stripLeadingDuplicateH1(raw, report.title);
    } catch (e) {
      console.error('[CountryReportPage] renderArticleHtml failed', e);
      return '<p class="inst-prose">This report could not be rendered. Check the markdown body.</p>';
    }
  }, [report?.body, report?.title]);

  const bodySections = useMemo(() => splitReportHtmlByH2(bodyHtml, 'Overview'), [bodyHtml]);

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

  if (!report || !slug) {
    const noClient = !supabase;
    return (
      <div className="inst-page inst-report-detail">
        <h1 className="inst-report-detail__title">Report not found</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          {reportError
            ? `Could not load the report: ${reportError}`
            : noClient
              ? 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to apps/institute/.env.local, then restart the dev server.'
              : 'No published row matches this URL. Apply migration 002_country_reports, ensure status is published, and load seed data — see apps/institute/scripts/seed-reports.ts.'}
        </p>
        {routeCode ? (
          <Link to={`/data/jurisdictions/${routeCode.toLowerCase()}`} className="inst-btn inst-btn--secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ArrowLeft size={16} aria-hidden />
            Back to jurisdiction
          </Link>
        ) : (
          <Link to="/data/jurisdictions" className="inst-btn inst-btn--secondary">
            All jurisdictions
          </Link>
        )}
      </div>
    );
  }

  const jurisdictionName = jurisdiction?.name ?? report.jurisdictionCode;
  const codeLower = (routeCode ?? report.jurisdictionCode).toLowerCase();
  const jPath = `/data/jurisdictions/${codeLower}`;

  const hasAccordionBlock =
    report.highlights.length > 0 || bodySections.length > 0 || report.sources.length > 0;

  return (
    <article className="inst-page inst-report-detail inst-report-detail--article">
      <nav className="inst-report-detail__doc-nav" aria-label="Document location">
        <Link to="/" className="inst-report-detail__doc-nav-link">
          Home
        </Link>
        <ChevronRight size={14} className="inst-report-detail__doc-nav-chevron" aria-hidden />
        <Link to="/data" className="inst-report-detail__doc-nav-link">
          Data
        </Link>
        <ChevronRight size={14} className="inst-report-detail__doc-nav-chevron" aria-hidden />
        <Link to="/data/jurisdictions" className="inst-report-detail__doc-nav-link">
          Jurisdictions
        </Link>
        <ChevronRight size={14} className="inst-report-detail__doc-nav-chevron" aria-hidden />
        <Link to={jPath} className="inst-report-detail__doc-nav-link">
          {jurisdictionName}
        </Link>
      </nav>

      <header className="inst-report-detail__header">
        <div className="inst-report-detail__eyebrow-row">
          <span className="inst-section-label inst-report-detail__eyebrow-label">Country report</span>
          {report.tags.length > 0 && (
            <div className="inst-report-detail__eyebrow-tags">
              {report.tags.map((tag) => (
                <span key={tag} className="inst-chip">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <h1 className="inst-report-detail__title">{report.title}</h1>

        {report.summary ? <p className="inst-report-detail__summary">{report.summary}</p> : null}

        <p className="inst-report-detail__meta-line">
          <span>{formatPeriod(report.periodStart, report.periodEnd)}</span>
          <span className="inst-report-detail__meta-sep" aria-hidden>
            ·
          </span>
          <span>
            Published <time dateTime={report.publishedAt}>{formatDate(report.publishedAt)}</time>
          </span>
        </p>
      </header>

      <div className="inst-report-detail__rule" role="presentation" />

      {hasAccordionBlock && (
        <div className="inst-prose inst-report-detail__accordion-stack">
          <div className="inst-accordion-group">
          {report.highlights.length > 0 && (
            <details className="inst-accordion" open>
              <summary>
                <span>Key highlights</span>
                <span className="inst-report-detail__accordion-count">{report.highlights.length}</span>
              </summary>
              <div className="inst-accordion__body inst-report-detail__accordion-body">
                <ul className="inst-article__callout-list">
                  {report.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </details>
          )}
          {bodySections.map((sec, i) => (
            <details
              key={`${sec.title}-${i}`}
              className="inst-accordion"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary>
                <span>{sec.title}</span>
              </summary>
              <div
                className="inst-accordion__body inst-prose inst-report-detail__accordion-body"
                dangerouslySetInnerHTML={{ __html: sec.html }}
              />
            </details>
          ))}
          {report.sources.length > 0 && (
            <details className="inst-accordion">
              <summary>
                <span>Sources</span>
                <span className="inst-report-detail__accordion-count">{report.sources.length}</span>
              </summary>
              <div className="inst-accordion__body inst-report-detail__accordion-body">
                <div className="inst-article__sources">
                  {report.sources.map((s, i) => (
                    <a key={i} href={s.url} className="inst-article__source-link" target="_blank" rel="noopener noreferrer">
                      <span>{s.name}</span>
                      <span className="inst-article__source-arrow">→</span>
                    </a>
                  ))}
                </div>
              </div>
            </details>
          )}
          </div>
        </div>
      )}

      <div className="inst-report-detail__rule inst-report-detail__rule--loose" role="presentation" />

      <nav className="inst-report-nav" aria-label="Adjacent reports">
        {adjacent?.prev ? (
          <Link
            to={`/data/jurisdictions/${adjacent.prev.jurisdictionCode.toLowerCase()}/reports/${adjacent.prev.slug}`}
            className="inst-report-nav__link"
          >
            <span className="inst-report-nav__label">← Previous</span>
            <span className="inst-report-nav__title">{adjacent.prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {adjacent?.next ? (
          <Link
            to={`/data/jurisdictions/${adjacent.next.jurisdictionCode.toLowerCase()}/reports/${adjacent.next.slug}`}
            className="inst-report-nav__link inst-report-nav__link--next"
          >
            <span className="inst-report-nav__label">Next →</span>
            <span className="inst-report-nav__title">{adjacent.next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <div className="inst-detail-back">
        <Link to={jPath} className="inst-btn inst-btn--secondary">
          ← Back to {jurisdictionName}
        </Link>
      </div>
    </article>
  );
}
