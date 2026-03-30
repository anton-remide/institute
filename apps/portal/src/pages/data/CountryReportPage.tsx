import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  Badge,
  BulletItem,
  Divider,
  IconInsight,
} from '@remide/ui';
import { marked } from 'marked';
import { useQuery } from '../../hooks/useQuery';
import { getReportBySlug, getAdjacentReports } from '../../data/reportLoader';
import { JURISDICTION_NAMES } from '../../constants/jurisdictionLabels';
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
  const upperCode = routeCode?.trim().toUpperCase() ?? '';
  const { data: report, loading } = useQuery(
    () => getReportBySlug(slug!, upperCode || undefined),
    [slug, upperCode],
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
    const raw = marked.parse(report.body, { async: false }) as string;
    return stripLeadingDuplicateH1(raw, report.title);
  }, [report?.body, report?.title]);

  const bodySections = useMemo(() => splitReportHtmlByH2(bodyHtml, 'Overview'), [bodyHtml]);

  if (loading) {
    return (
      <div className="st-page" style={{ paddingTop: 'var(--space-12)', textAlign: 'center' }}>
        <div className="st-loading-pulse" />
        <p style={{ color: 'var(--color-text-secondary)', marginTop: 16, fontSize: 'var(--type-body-sm)' }}>
          Loading report…
        </p>
      </div>
    );
  }

  if (!report || !slug) {
    return (
      <div className="st-page portal-report-page" style={{ textAlign: 'center', paddingTop: 'var(--space-12)' }}>
        <h1 className="portal-report-page__title portal-report-page__title--standalone">Report not found</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>This slug is missing or not published.</p>
        <Link to="/data/reports" className="st-btn st-btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <ArrowLeft size={16} aria-hidden />
          All reports
        </Link>
      </div>
    );
  }

  const jurisdictionName = JURISDICTION_NAMES[report.jurisdictionCode] || report.jurisdictionCode;
  const codeLower = (routeCode ?? report.jurisdictionCode).toLowerCase();
  const jPath = `/data/jurisdictions/${codeLower}`;

  return (
    <article className="st-page portal-report-page">
      <nav className="portal-report-page__doc-nav" aria-label="Document location">
        <Link to="/" className="portal-report-page__doc-nav-link">
          Home
        </Link>
        <ChevronRight size={14} className="portal-report-page__doc-nav-chevron" aria-hidden />
        <Link to="/data" className="portal-report-page__doc-nav-link">
          Data
        </Link>
        <ChevronRight size={14} className="portal-report-page__doc-nav-chevron" aria-hidden />
        <Link to="/data/reports" className="portal-report-page__doc-nav-link">
          Reports
        </Link>
        <ChevronRight size={14} className="portal-report-page__doc-nav-chevron" aria-hidden />
        <Link to={jPath} className="portal-report-page__doc-nav-link">
          {jurisdictionName}
        </Link>
      </nav>

      <header className="portal-report-page__header">
        <div className="portal-report-page__eyebrow-row">
          <span className="st-section-label portal-report-page__eyebrow-label">Country report</span>
          {report.tags.length > 0 && (
            <div className="portal-report-page__eyebrow-tags">
              {report.tags.map((tag) => (
                <Badge key={tag} label={tag} variant="neutral" size="sm" />
              ))}
            </div>
          )}
        </div>

        <h1 className="portal-report-page__title">{report.title}</h1>

        {report.summary ? <p className="portal-report-page__summary">{report.summary}</p> : null}

        <p className="portal-report-page__meta">
          <span className="portal-report-page__meta-period">{formatPeriod(report.periodStart, report.periodEnd)}</span>
          <span className="portal-report-page__meta-sep" aria-hidden>
            ·
          </span>
          <span>
            Published <time dateTime={report.publishedAt}>{formatDate(report.publishedAt)}</time>
          </span>
        </p>
      </header>

      <Divider className="portal-report-page__divider" />

      {(report.highlights.length > 0 || bodySections.length > 0 || report.sources.length > 0) && (
        <div className="portal-report-page__accordion-stack">
          <Accordion className="portal-report-page__accordion">
            {report.highlights.length > 0 && (
              <AccordionItem
                title="Key highlights"
                defaultOpen
                badge={<span className="portal-report-page__accordion-count">{report.highlights.length}</span>}
              >
                <div className="portal-report-page__bullet-stack">
                  {report.highlights.map((h, i) => (
                    <BulletItem key={i} icon={<IconInsight />}>
                      {h}
                    </BulletItem>
                  ))}
                </div>
              </AccordionItem>
            )}
            {bodySections.map((sec, i) => (
              <AccordionItem key={`${sec.title}-${i}`} title={sec.title} defaultOpen={i === 0}>
                <div className="portal-prose portal-prose--report" dangerouslySetInnerHTML={{ __html: sec.html }} />
              </AccordionItem>
            ))}
            {report.sources.length > 0 && (
              <AccordionItem
                title="Sources"
                defaultOpen={false}
                badge={<span className="portal-report-page__accordion-count">{report.sources.length}</span>}
              >
                <ul className="portal-report-page__disc-list">
                  {report.sources.map((s, i) => (
                    <li key={i}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="portal-report-page__source-link">
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </AccordionItem>
            )}
          </Accordion>
        </div>
      )}

      <Divider className="portal-report-page__divider portal-report-page__divider--loose" />

      <nav className="portal-report-page__pager" aria-label="Adjacent reports">
        {adjacent?.prev ? (
          <Link
            to={`/data/jurisdictions/${adjacent.prev.jurisdictionCode.toLowerCase()}/reports/${adjacent.prev.slug}`}
            className="portal-report-page__pager-link portal-report-page__pager-link--prev"
          >
            <span className="portal-report-page__pager-dir">Previous</span>
            <span className="portal-report-page__pager-label">
              {JURISDICTION_NAMES[adjacent.prev.jurisdictionCode] || adjacent.prev.jurisdictionCode}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {adjacent?.next ? (
          <Link
            to={`/data/jurisdictions/${adjacent.next.jurisdictionCode.toLowerCase()}/reports/${adjacent.next.slug}`}
            className="portal-report-page__pager-link portal-report-page__pager-link--next"
          >
            <span className="portal-report-page__pager-dir">Next</span>
            <span className="portal-report-page__pager-label">
              {JURISDICTION_NAMES[adjacent.next.jurisdictionCode] || adjacent.next.jurisdictionCode}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
