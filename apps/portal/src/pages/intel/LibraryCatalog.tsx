import { ContentCard, ContentCardGrid } from '@remide/ui';
import { useQuery } from '../../hooks/useQuery';
import { getLibraryItems } from '../../data/contentLoader';
import type { LibraryItem } from '../../types/content';

export default function LibraryCatalog() {
  const { data: items, loading } = useQuery(() => getLibraryItems(), []);
  const reports = items ?? [];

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
        <h6 className="st-section-label" style={{ marginBottom: 8 }}>Intel</h6>
        <h1 style={{ fontFamily: 'var(--font2)', margin: 0 }}>Library</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--type-body)', marginTop: 8 }}>
          Curated external research with editorial framing
        </p>
      </div>

      {reports.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-text-secondary)' }}>
          <p>No library items available yet.</p>
        </div>
      ) : (
        <ContentCardGrid columns={3}>
          {reports.map((item: LibraryItem) => (
            <ContentCard
              key={item.id}
              title={item.title}
              description={item.curatorNote}
              to={`/library/${item.slug}`}
              meta={item.organization}
            />
          ))}
        </ContentCardGrid>
      )}
    </div>
  );
}
