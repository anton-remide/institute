import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Badge, ContentCard, ContentCardGrid, FilterChipGroup, SegmentedControl } from '@remide/ui';
import { useQuery } from '../../hooks/useQuery';
import { getPublishedContent } from '../../data/contentLoader';
import type { InstituteContent } from '../../types/content';

const KIND_COLORS: Record<string, { bg: string; text: string }> = {
  research: { bg: 'rgba(43, 122, 75, 0.08)', text: '#2B7A4B' },
  perspective: { bg: 'rgba(67, 56, 202, 0.08)', text: '#4338CA' },
  explains: { bg: 'rgba(255, 95, 15, 0.08)', text: '#FF5F0F' },
};

const kindRoute: Record<string, string> = {
  research: 'research',
  perspective: 'perspectives',
  explains: 'explains',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const TYPE_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'research', label: 'Research' },
  { value: 'perspective', label: 'Perspectives' },
  { value: 'explains', label: 'Explains' },
];

export default function ArchivePage() {
  const [params, setParams] = useSearchParams();
  const { data: items, loading } = useQuery(() => getPublishedContent(), []);
  const articles = items ?? [];

  const typeFilter = params.get('type') ?? 'all';
  const tagParam = params.get('tag');
  const [selectedTags, setSelectedTags] = useState<Set<string>>(
    tagParam ? new Set(tagParam.split(',')) : new Set(),
  );

  const allTags = useMemo(
    () => [...new Set(articles.flatMap((a) => a.tags))].sort(),
    [articles],
  );

  const filtered = useMemo(() => {
    let result = articles;
    if (typeFilter !== 'all') result = result.filter((a) => a.kind === typeFilter);
    if (selectedTags.size > 0) result = result.filter((a) => a.tags.some((t) => selectedTags.has(t)));
    return result;
  }, [articles, typeFilter, selectedTags]);

  function handleTypeChange(value: string) {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete('type');
    else next.set('type', value);
    setParams(next, { replace: true });
  }

  function handleTagChange(next: Set<string>) {
    setSelectedTags(next);
    const p = new URLSearchParams(params);
    if (next.size === 0) p.delete('tag');
    else p.set('tag', [...next].join(','));
    setParams(p, { replace: true });
  }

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
        <h1 style={{ fontFamily: 'var(--font2)', margin: 0 }}>Archive</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--type-body)', marginTop: 8 }}>
          All published content. Filter by type and tags.
        </p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <SegmentedControl
          options={TYPE_OPTIONS}
          value={typeFilter}
          onChange={handleTypeChange}
        />
      </div>

      {allTags.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <FilterChipGroup
            options={allTags.map((t) => ({ id: t, label: t }))}
            selected={selectedTags}
            onChange={handleTagChange}
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-text-secondary)' }}>
          <p>No content found for the selected filters.</p>
        </div>
      ) : (
        <ContentCardGrid columns={2}>
          {filtered.map((article: InstituteContent) => (
            <ContentCard
              key={article.id}
              title={article.title}
              description={article.excerpt}
              to={`/${kindRoute[article.kind]}/${article.slug}`}
              badge={<Badge label={article.kind} colorMap={KIND_COLORS} size="sm" />}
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
