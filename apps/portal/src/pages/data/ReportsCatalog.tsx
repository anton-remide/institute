import { useState, useMemo } from 'react';
import { Badge, ContentCard, ContentCardGrid, FilterChipGroup } from '@remide/ui';
import { useQuery } from '../../hooks/useQuery';
import { getLatestReports } from '../../data/reportLoader';
import type { CountryReport } from '../../types/content';
import { JURISDICTION_NAMES } from '../../constants/jurisdictionLabels';

const JURISDICTION_COLORS: Record<string, { bg: string; text: string }> = {
  SG: { bg: 'rgba(43, 122, 75, 0.08)', text: '#2B7A4B' },
  AE: { bg: 'rgba(67, 56, 202, 0.08)', text: '#4338CA' },
  HK: { bg: 'rgba(220, 38, 38, 0.08)', text: '#DC2626' },
  NG: { bg: 'rgba(5, 150, 105, 0.08)', text: '#059669' },
  GB: { bg: 'rgba(37, 99, 235, 0.08)', text: '#2563EB' },
  KE: { bg: 'rgba(217, 119, 6, 0.08)', text: '#D97706' },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatPeriod(start: string, end: string): string {
  const s = new Date(start);
  return s.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export default function ReportsCatalog() {
  const { data: reports, loading } = useQuery(() => getLatestReports(50), []);
  const allReports = (reports ?? []) as CountryReport[];
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<Set<string>>(new Set());

  const jurisdictionOptions = useMemo(() => {
    const codes = [...new Set(allReports.map((r) => r.jurisdictionCode))].sort();
    return codes.map((code) => ({
      id: code,
      label: JURISDICTION_NAMES[code] || code,
    }));
  }, [allReports]);

  const filtered = selectedJurisdictions.size > 0
    ? allReports.filter((r) => selectedJurisdictions.has(r.jurisdictionCode))
    : allReports;

  if (loading) {
    return (
      <div style={{ paddingTop: 'var(--space-12)', textAlign: 'center' }}>
        <div className="st-loading-pulse" />
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h6 className="st-section-label" style={{ marginBottom: 8 }}>Data</h6>
        <h1 style={{ fontFamily: 'var(--font2)', margin: 0 }}>Country Reports</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--type-body)', marginTop: 8, maxWidth: 540 }}>
          Monthly regulatory intelligence by jurisdiction. Entity changes, new regulations, enforcement actions, and market outlook.
        </p>
      </div>

      {jurisdictionOptions.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <FilterChipGroup
            options={jurisdictionOptions}
            selected={selectedJurisdictions}
            onChange={setSelectedJurisdictions}
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-text-secondary)' }}>
          <p>No reports found{selectedJurisdictions.size > 0 ? ' for selected jurisdictions' : ''}.</p>
        </div>
      ) : (
        <ContentCardGrid columns={2}>
          {filtered.map((report) => (
            <ContentCard
              key={report.id}
              title={report.title}
              description={report.summary}
              to={`/data/jurisdictions/${report.jurisdictionCode.toLowerCase()}/reports/${report.slug}`}
              badge={
                <Badge
                  label={JURISDICTION_NAMES[report.jurisdictionCode] || report.jurisdictionCode}
                  colorMap={JURISDICTION_COLORS}
                  size="sm"
                />
              }
              meta={[
                formatPeriod(report.periodStart, report.periodEnd),
                report.highlights.length > 0 && `${report.highlights.length} highlights`,
                formatDate(report.publishedAt),
              ].filter(Boolean).join(' · ')}
            />
          ))}
        </ContentCardGrid>
      )}
    </div>
  );
}
