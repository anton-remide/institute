import { useCallback, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  getJurisdictionByCode,
  getEntitiesByCountry,
  getEntitiesByRegion,
  getStablecoinsByCountry,
  getCbdcsByCountry,
  getTrackerJurisdictions,
} from '../../data/trackerDataLoader';
import type { Entity, Jurisdiction, Stablecoin, Cbdc } from '../../types/tracker';
import { REGIME_CHIP_COLORS, TRAVEL_RULE_COLORS, STATUS_COLORS, SECTOR_COLORS, STABLECOIN_TYPE_COLORS, CBDC_STATUS_COLORS } from '../../tracker/theme';
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useTableState } from '../../hooks/useTableState';
import { useQuery } from '../../hooks/useQuery';
import { countryCodeToFlag } from '../../utils/countryFlags';
import { Badge, DataTable, SegmentedControl, type Column } from '@remide/ui';
import WorldMap, { type MapColorMode } from '../../components/map/WorldMap';
import { getMentionedIn } from '../../data/contentLoader';
import { getReportsByJurisdiction } from '../../data/reportLoader';
import type { CountryReport } from '../../types/content';

const STABLECOIN_STAGE_LABELS: Record<number, string> = {
  3: 'Live',
  2: 'In Progress',
  1: 'Developing',
  0: 'No Framework',
};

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
  const { code: rawCode } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const code = (rawCode ?? '').toUpperCase();
  const isEU = code === 'EU';

  const jurisdictionFetcher = useCallback(() => getJurisdictionByCode(code), [code]);
  const entitiesFetcher = useCallback(
    () => (code ? (isEU ? getEntitiesByRegion(code) : getEntitiesByCountry(code)) : Promise.resolve([])),
    [code, isEU],
  );
  const stablecoinsFetcher = useCallback(
    () => (code ? getStablecoinsByCountry(code) : Promise.resolve([])),
    [code],
  );
  const cbdcsFetcher = useCallback(
    () => (code ? getCbdcsByCountry(code) : Promise.resolve([])),
    [code],
  );

  const { data: jurisdiction, loading: jLoading, error: jError } = useSupabaseQuery(jurisdictionFetcher, [code]);
  const { data: entities, loading: eLoading, error: eError } = useSupabaseQuery(entitiesFetcher, [code]);
  const { data: stablecoins } = useSupabaseQuery(stablecoinsFetcher, [code]);
  const { data: cbdcs } = useSupabaseQuery(cbdcsFetcher, [code]);
  const { data: mapJurisdictions } = useSupabaseQuery(() => getTrackerJurisdictions(), []);
  const { data: reports } = useQuery(() => getReportsByJurisdiction(code, 6), [code]);
  const { data: mentions } = useQuery(() => getMentionedIn(code), [code]);

  const [detailMapMode, setDetailMapMode] = useState<MapColorMode>('regime');

  const loading = jLoading || eLoading;
  const error = jError || eError;

  const safeEntities = useMemo(
    () => (entities ?? []).filter((e) => !e.isGarbage),
    [entities],
  );

  const filterFn = useCallback((e: Entity, q: string) => {
    const w = (e.website || '').toLowerCase();
    return (
      e.name.toLowerCase().includes(q) ||
      e.country.toLowerCase().includes(q) ||
      e.sector.toLowerCase().includes(q) ||
      w.includes(q)
    );
  }, []);

  const table = useTableState(safeEntities, filterFn, { field: 'name', direction: 'asc' });

  const entityColumns: Column<Entity>[] = useMemo(
    () => [
      {
        key: 'name',
        label: 'Name',
        sortable: true,
        render: (r) => (
          <span style={{ fontWeight: 500 }}>
            {r.name}
            {r.dnsStatus === 'dead' && (
              <span title="Website is dead" style={{ fontSize: '0.75rem', marginLeft: 4 }}>
                💀
              </span>
            )}
          </span>
        ),
      },
      {
        key: 'sector',
        label: 'Sector',
        sortable: true,
        render: (r) => <Badge label={r.sector} colorMap={SECTOR_COLORS} />,
      },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        render: (r) => <Badge label={r.status} colorMap={STATUS_COLORS} />,
      },
      { key: 'regulator', label: 'Regulator', sortable: true },
    ],
    [],
  );

  const stablecoinColumns: Column<Stablecoin>[] = useMemo(
    () => [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'ticker', label: 'Ticker', sortable: true, width: '90px' },
      {
        key: 'type',
        label: 'Type',
        sortable: true,
        render: (r) => <Badge label={r.type} colorMap={STABLECOIN_TYPE_COLORS} />,
      },
    ],
    [],
  );

  const cbdcColumns: Column<Cbdc>[] = useMemo(
    () => [
      { key: 'name', label: 'Name', sortable: true },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        render: (r) => <Badge label={r.status} colorMap={CBDC_STATUS_COLORS} />,
      },
    ],
    [],
  );

  const stablecoinStageLabel =
    jurisdiction?.stablecoinStage != null ? STABLECOIN_STAGE_LABELS[jurisdiction.stablecoinStage] ?? '—' : '—';

  useDocumentMeta({
    title: jurisdiction ? `${jurisdiction.name} — Jurisdiction` : code ? 'Jurisdiction' : 'RemiDe Institute',
    description: jurisdiction
      ? `${jurisdiction.name}: ${jurisdiction.regime} regime, Travel Rule ${jurisdiction.travelRule}. ${safeEntities.length} regulated entities.`
      : 'Jurisdiction details',
    path: code ? `/data/jurisdictions/${code}` : undefined,
    jsonLd: jurisdiction
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          name: `${jurisdiction.name} — regulatory overview`,
          description: `Cryptocurrency regulation in ${jurisdiction.name}.`,
          url: `https://institute.remide.xyz/data/jurisdictions/${code}`,
          publisher: { '@type': 'Organization', name: 'RemiDe' },
          about: { '@type': 'Country', name: jurisdiction.name },
        }
      : undefined,
  });

  if (!code) {
    return (
      <div className="st-page">
        <p className="st-text st-text--secondary">Invalid jurisdiction.</p>
        <Link to="/data/jurisdictions" className="st-btn st-btn-outline st-btn-sm" style={{ marginTop: 16 }}>
          Back to jurisdictions
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="st-page" style={{ paddingTop: 'var(--space-12)', textAlign: 'center' }}>
        <div className="st-loading-pulse" />
        <p style={{ color: 'var(--color-text-secondary)', marginTop: 16 }}>Loading jurisdiction…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="st-page">
        <p style={{ color: 'var(--color-danger)' }}>{error}</p>
        <button type="button" className="st-btn st-btn-sm" style={{ marginTop: 12 }} onClick={() => navigate(0)}>
          Retry
        </button>
      </div>
    );
  }

  if (!jurisdiction) {
    return (
      <div className="st-page">
        <h1 style={{ fontFamily: 'var(--font2)' }}>Jurisdiction not found</h1>
        <p className="st-text st-text--secondary">
          No tracker data for <strong>{code}</strong>. Try another country from the map or table.
        </p>
        <Link to="/data/jurisdictions" className="st-btn st-btn-outline" style={{ marginTop: 16, display: 'inline-flex' }}>
          <ArrowLeft size={16} style={{ marginRight: 8 }} />
          Back to jurisdictions
        </Link>
      </div>
    );
  }

  const j = jurisdiction as Jurisdiction;
  const sc = stablecoins ?? [];
  const cb = cbdcs ?? [];
  const safeMapJurisdictions = mapJurisdictions ?? [];
  const codeSegment = (rawCode ?? code).toLowerCase();

  return (
    <div className="st-page">
      <Link
        to="/data/jurisdictions"
        className="st-text st-text--secondary"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--type-body-sm)', marginBottom: 16, textDecoration: 'none' }}
      >
        <ArrowLeft size={16} />
        All jurisdictions
      </Link>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <span style={{ fontSize: '2rem', lineHeight: 1 }} aria-hidden="true">{countryCodeToFlag(j.code)}</span>
        <h1 style={{ fontFamily: 'var(--font2)', margin: 0, lineHeight: 1.1 }}>{j.name}</h1>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        <Badge label={j.regime} colorMap={REGIME_CHIP_COLORS} />
        <Badge label={j.travelRule} colorMap={TRAVEL_RULE_COLORS} />
        {j.stablecoinStage != null && (
          <span
            style={{
              display: 'inline-block',
              padding: '4px 10px',
              borderRadius: 6,
              fontSize: '0.8125rem',
              fontWeight: 500,
              background: 'var(--color-neutral-subtle)',
              color: 'var(--color-text-main)',
            }}
          >
            Stablecoin framework: {stablecoinStageLabel}
          </span>
        )}
      </div>

      <div
        className="st-card clip-lg"
        style={{ padding: '20px 24px', marginBottom: 24, background: 'var(--color-surface-raised)' }}
      >
        <dl style={{ margin: 0, display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
          <div>
            <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Regulator</dt>
            <dd style={{ margin: 0, fontWeight: 500 }}>{j.regulator || '—'}</dd>
          </div>
          <div>
            <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Entities (tracker)</dt>
            <dd style={{ margin: 0, fontWeight: 500 }}>{safeEntities.length}</dd>
          </div>
          {j.currency ? (
            <div>
              <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Currency</dt>
              <dd style={{ margin: 0, fontWeight: 500 }}>{j.currency}</dd>
            </div>
          ) : null}
        </dl>
        {j.description ? (
          <p style={{ margin: '16px 0 0', fontSize: 'var(--type-body)', lineHeight: 1.55, color: 'var(--color-text-secondary)' }}>
            {j.description}
          </p>
        ) : null}
      </div>

      <div className="st-map-section" style={{ marginBottom: 24 }}>
        <div className="st-map-frame">
          <WorldMap
            jurisdictions={safeMapJurisdictions}
            colorMode={detailMapMode}
            focusCountry={j.code}
            compact
            onCountryClick={(c) => navigate(`/data/jurisdictions/${c.toLowerCase()}`)}
          />
          <div className="st-map-toggles-overlay">
            <SegmentedControl
              options={[
                { value: 'regime', label: 'Regulation' },
                { value: 'travelRule', label: 'Travel Rule' },
                { value: 'stablecoin', label: 'Stablecoins' },
                { value: 'cbdc', label: 'CBDCs' },
              ]}
              value={detailMapMode}
              onChange={(v) => setDetailMapMode(v as MapColorMode)}
            />
          </div>
        </div>
      </div>

      <h2 style={{ fontFamily: 'var(--font2)', fontSize: 'var(--type-heading-3)', marginBottom: 12 }}>Regulated entities</h2>
      <DataTable
        columns={entityColumns}
        data={table.paginated as (Entity & Record<string, unknown>)[]}
        sort={table.sort}
        onSort={table.toggleSort}
        onRowClick={(row) => navigate(`/data/entities/${(row as unknown as Entity).id}`)}
        page={table.page}
        totalPages={table.totalPages}
        onPageChange={table.setPage}
        totalFiltered={table.totalFiltered}
        totalCount={safeEntities.length}
        pageSize={table.pageSize}
        onPageSizeChange={table.setPageSize}
        search={table.search}
        onSearchChange={table.setSearch}
        searchPlaceholder="Search entities…"
      />

      {sc.length > 0 && (
        <>
          <h2 style={{ fontFamily: 'var(--font2)', fontSize: 'var(--type-heading-3)', margin: '32px 0 12px' }}>Stablecoins</h2>
          <DataTable
            columns={stablecoinColumns}
            data={sc as (Stablecoin & Record<string, unknown>)[]}
            sort={{ field: 'name', direction: 'asc' }}
            onSort={() => {}}
            onRowClick={(row) => navigate(`/data/stablecoins/${(row as unknown as Stablecoin).id}`)}
            page={1}
            totalPages={1}
            onPageChange={() => {}}
            totalFiltered={sc.length}
            totalCount={sc.length}
            searchPlaceholder=""
          />
        </>
      )}

      {cb.length > 0 && (
        <>
          <h2 style={{ fontFamily: 'var(--font2)', fontSize: 'var(--type-heading-3)', margin: '32px 0 12px' }}>CBDCs</h2>
          <DataTable
            columns={cbdcColumns}
            data={cb as (Cbdc & Record<string, unknown>)[]}
            sort={{ field: 'name', direction: 'asc' }}
            onSort={() => {}}
            onRowClick={(row) => navigate(`/data/cbdcs/${(row as unknown as Cbdc).id}`)}
            page={1}
            totalPages={1}
            onPageChange={() => {}}
            totalFiltered={cb.length}
            totalCount={cb.length}
            searchPlaceholder=""
          />
        </>
      )}

      <section className="inst-reports-section" style={{ marginTop: 32 }} aria-label="Monthly reports">
        <div className="inst-reports-section-header">
          <h2 style={{ fontFamily: 'var(--font2)', fontSize: 'var(--type-heading-3)', margin: 0 }}>Monthly Reports</h2>
          {(reports ?? []).length > 3 && (
            <Link to={`/data/jurisdictions/${codeSegment}/reports`} className="inst-reports-view-all">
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
              Monthly regulatory reports for {j.name} will appear here.
            </p>
          </div>
        )}
      </section>

      {(mentions ?? []).length > 0 && (
        <section className="inst-mentioned-in" style={{ marginTop: 32 }} aria-label="Mentioned in content">
          <h2 style={{ fontFamily: 'var(--font2)', fontSize: 'var(--type-heading-3)', marginBottom: 12 }}>Mentioned In</h2>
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
