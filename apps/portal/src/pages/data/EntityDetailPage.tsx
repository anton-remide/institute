import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { getEntityById, getJurisdictionByCode } from '../../data/trackerDataLoader';
import type { Entity } from '../../types/tracker';
import { STATUS_COLORS, SECTOR_COLORS, REGIME_CHIP_COLORS, TRAVEL_RULE_COLORS } from '../../tracker/theme';
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { countryCodeToFlag } from '../../utils/countryFlags';
import { Badge } from '@remide/ui';

export default function EntityDetailPage() {
  const { id } = useParams<{ id: string }>();

  const entityFetcher = useCallback(() => getEntityById(id ?? ''), [id]);
  const { data: entity, loading, error, refetch } = useSupabaseQuery(entityFetcher, [id]);

  const jurisdictionFetcher = useCallback(
    () => (entity ? getJurisdictionByCode(entity.countryCode) : Promise.resolve(null)),
    [entity],
  );
  const { data: jurisdiction } = useSupabaseQuery(jurisdictionFetcher, [entity?.countryCode]);

  useDocumentMeta({
    title: entity ? `${entity.name} — Entity` : 'Entity',
    description: entity
      ? `${entity.name} — ${entity.status} in ${entity.country}.`
      : 'Entity profile',
    path: id ? `/data/entities/${id}` : undefined,
    jsonLd: entity
      ? {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: entity.name,
          url: entity.website || `https://institute.remide.xyz/data/entities/${id}`,
          address: { '@type': 'PostalAddress', addressCountry: entity.countryCode },
        }
      : undefined,
  });

  if (!id) {
    return (
      <div className="st-page">
        <p className="st-text st-text--secondary">Missing entity id.</p>
        <Link to="/data/entities" className="st-btn st-btn-outline st-btn-sm" style={{ marginTop: 16 }}>
          Back to entities
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="st-page" style={{ paddingTop: 'var(--space-12)', textAlign: 'center' }}>
        <div className="st-loading-pulse" />
        <p style={{ color: 'var(--color-text-secondary)', marginTop: 16 }}>Loading entity…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="st-page" style={{ textAlign: 'center', paddingTop: 'var(--space-12)' }}>
        <h2 style={{ fontFamily: 'var(--font2)', marginBottom: 8 }}>Could not load entity</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--type-body)', marginBottom: 24 }}>{error}</p>
        <button type="button" className="st-btn st-btn-sm" onClick={refetch}>
          Retry
        </button>
        <div style={{ marginTop: 16 }}>
          <Link to="/data/entities" className="st-text st-text--secondary" style={{ fontSize: 'var(--type-body-sm)' }}>
            ← Back to entities
          </Link>
        </div>
      </div>
    );
  }

  if (!entity) {
    return (
      <div className="st-page">
        <h1 style={{ fontFamily: 'var(--font2)' }}>Entity not found</h1>
        <p className="st-text st-text--secondary">This id is not in the tracker.</p>
        <Link to="/data/entities" className="st-btn st-btn-outline" style={{ marginTop: 16, display: 'inline-flex' }}>
          Back to entities
        </Link>
      </div>
    );
  }

  const e = entity as Entity;

  return (
    <div className="st-page">
      <Link
        to="/data/entities"
        className="st-text st-text--secondary"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--type-body-sm)', marginBottom: 16, textDecoration: 'none' }}
      >
        ← All entities
      </Link>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
        <h1 style={{ fontFamily: 'var(--font2)', margin: 0, lineHeight: 1.1, flex: '1 1 240px' }}>{e.name}</h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Badge label={e.status} colorMap={STATUS_COLORS} />
          <Badge label={e.sector} colorMap={SECTOR_COLORS} />
        </div>
      </div>

      <div
        className="st-card clip-lg"
        style={{ padding: '20px 24px', marginBottom: 24, background: 'var(--color-surface-raised)' }}
      >
        <dl style={{ margin: 0, display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
          <div>
            <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Country</dt>
            <dd style={{ margin: 0, fontWeight: 500 }}>
              <span style={{ marginRight: 8 }} aria-hidden="true">{countryCodeToFlag(e.countryCode)}</span>
              {e.country}
              {' '}
              <Link to={`/data/jurisdictions/${e.countryCode}`} style={{ fontSize: 'var(--type-body-sm)', color: 'var(--color-accent)' }}>
                Jurisdiction →
              </Link>
            </dd>
          </div>
          <div>
            <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Regulator</dt>
            <dd style={{ margin: 0, fontWeight: 500 }}>{e.regulator || '—'}</dd>
          </div>
          <div>
            <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>License type</dt>
            <dd style={{ margin: 0, fontWeight: 500 }}>{e.licenseType || '—'}</dd>
          </div>
          {e.licenseNumber ? (
            <div>
              <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>License number</dt>
              <dd style={{ margin: 0, fontFamily: 'var(--font1)', fontWeight: 500 }}>{e.licenseNumber}</dd>
            </div>
          ) : null}
          {e.website ? (
            <div style={{ gridColumn: '1 / -1' }}>
              <dt style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>Website</dt>
              <dd style={{ margin: 0 }}>
                <a href={e.website.startsWith('http') ? e.website : `https://${e.website}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {e.website}
                  <ExternalLink size={14} aria-hidden />
                </a>
              </dd>
            </div>
          ) : null}
        </dl>

        {jurisdiction ? (
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: 'var(--type-caption)', color: 'var(--color-text-secondary)', marginBottom: 8 }}>Jurisdiction snapshot</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <Badge label={jurisdiction.regime} colorMap={REGIME_CHIP_COLORS} />
              <Badge label={jurisdiction.travelRule} colorMap={TRAVEL_RULE_COLORS} />
            </div>
          </div>
        ) : null}

        {e.description ? (
          <p style={{ margin: '20px 0 0', fontSize: 'var(--type-body)', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
            {e.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
