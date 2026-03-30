import { useState } from 'react';
import { Badge, ContentCard, ContentCardGrid, FilterChipGroup } from '@remide/ui';
import { useQuery } from '../../hooks/useQuery';
import { getPublishedContent } from '../../data/contentLoader';
import type { InstituteContent } from '../../types/content';

const KIND_COLORS: Record<string, { bg: string; text: string }> = {
  research: { bg: 'rgba(43, 122, 75, 0.08)', text: '#2B7A4B' },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ResearchCatalog() {
  const { data: items, loading } = useQuery(() => getPublishedContent('research'), []);
  const articles = (items ?? []) as InstituteContent[];
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());

  const allTags = [...new Set(articles.flatMap((a) => a.tags))].sort();
  const filtered = selectedTags.size > 0
    ? articles.filter((a) => a.tags.some((t) => selectedTags.has(t)))
    : articles;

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
        <h1 style={{ fontFamily: 'var(--font2)', margin: 0 }}>Research</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--type-body)', marginTop: 8, maxWidth: 480 }}>
          Data analysis and market intelligence. Heavily sourced.
        </p>
      </div>

      {allTags.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <FilterChipGroup
            options={allTags.map((t) => ({ id: t, label: t }))}
            selected={selectedTags}
            onChange={setSelectedTags}
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-text-secondary)' }}>
          <p>No research articles found{selectedTags.size > 0 ? ' for selected tags' : ''}.</p>
        </div>
      ) : (
        <ContentCardGrid columns={2}>
          {filtered.map((article) => (
            <ContentCard
              key={article.id}
              title={article.title}
              description={article.excerpt}
              to={`/research/${article.slug}`}
              badge={<Badge label="Research" colorMap={KIND_COLORS} size="sm" />}
              meta={[
                article.sources.length > 0 && `${article.sources.length} sources`,
                article.estimatedReadTime > 0 && `${article.estimatedReadTime} min`,
                formatDate(article.publishedAt),
              ].filter(Boolean).join(' · ')}
            />
          ))}
        </ContentCardGrid>
      )}
    </div>
  );
}
