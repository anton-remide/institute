import { supabase } from '../lib/supabase';
import type {
  InstituteContent,
  ContentKind,
  LibraryItem,
  ResearchContent,
  PerspectiveContent,
  ExplainsContent,
  Source,
  BRAND_AUTHOR,
} from '../types/content';
import { SEED_CONTENT, SEED_LIBRARY } from './seedData';

const CACHE_TTL = 5 * 60_000;
const cache = new Map<string, { data: unknown; ts: number }>();

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry || Date.now() - entry.ts > CACHE_TTL) return null;
  return entry.data as T;
}

function setCache(key: string, data: unknown): void {
  cache.set(key, { data, ts: Date.now() });
}

interface ContentRow {
  id: string;
  kind: string;
  slug: string;
  title: string;
  subtitle: string | null;
  excerpt: string;
  body: string;
  author_id: string | null;
  tags: string[];
  jurisdictions: string[];
  entities: string[];
  sources: Source[];
  published_at: string | null;
  updated_at: string;
  status: string;
  featured: boolean;
  format: string;
  canonical_url: string | null;
  substack_url: string | null;
  og_image: string | null;
  read_time_min: number | null;
  metadata: Record<string, unknown>;
}

interface LibraryRow {
  id: string;
  slug: string;
  title: string;
  organization: string;
  external_url: string;
  curator_note: string;
  key_findings: string[];
  tags: string[];
  jurisdictions: string[];
  entities: string[];
  related_slugs: string[];
  published_at: string;
}

function mapContent(row: ContentRow): InstituteContent {
  const base = {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    excerpt: row.excerpt,
    body: row.body,
    sources: Array.isArray(row.sources) ? row.sources : [],
    author: { name: 'RemiDe', slug: 'remide' },
    tags: row.tags ?? [],
    jurisdictions: row.jurisdictions ?? [],
    entities: row.entities ?? [],
    publishedAt: row.published_at ?? row.updated_at,
    updatedAt: row.updated_at,
    status: row.status as 'draft' | 'published' | 'archived',
    featured: row.featured ?? false,
    format: row.format as 'standard' | 'long-form',
    canonicalUrl: row.canonical_url ?? `https://institute.remide.xyz/${row.kind === 'perspective' ? 'perspectives' : row.kind}/${row.slug}`,
    substackUrl: row.substack_url ?? undefined,
    ogImage: row.og_image ?? '',
    estimatedReadTime: row.read_time_min ?? 0,
  };

  const meta = row.metadata ?? {};

  switch (row.kind) {
    case 'research':
      return {
        ...base,
        kind: 'research',
        dataAsOf: (meta.dataAsOf as string) ?? '',
        reviewDate: (meta.reviewDate as string) ?? '',
        keyFindings: (meta.keyFindings as string[]) ?? [],
        methodology: (meta.methodology as string) ?? undefined,
      } satisfies ResearchContent;

    case 'perspective':
      return {
        ...base,
        kind: 'perspective',
        actionItems: (meta.actionItems as string[]) ?? undefined,
        difficulty: (meta.difficulty as 'beginner' | 'intermediate' | 'advanced') ?? undefined,
        prerequisites: (meta.prerequisites as string[]) ?? undefined,
      } satisfies PerspectiveContent;

    case 'explains':
      return {
        ...base,
        kind: 'explains',
        definitionOf: (meta.definitionOf as string) ?? '',
        relatedExplains: (meta.relatedExplains as string[]) ?? undefined,
        prerequisites: (meta.prerequisites as string[]) ?? undefined,
      } satisfies ExplainsContent;

    default:
      return { ...base, kind: 'research', dataAsOf: '', reviewDate: '', keyFindings: [] } as ResearchContent;
  }
}

function mapLibraryItem(row: LibraryRow): LibraryItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    organization: row.organization,
    externalUrl: row.external_url,
    curatorNote: row.curator_note,
    keyFindings: row.key_findings ?? [],
    tags: row.tags ?? [],
    jurisdictions: row.jurisdictions ?? [],
    entities: row.entities ?? [],
    relatedSlugs: row.related_slugs ?? [],
    publishedAt: row.published_at,
  };
}

// ── Content queries ──

export async function getPublishedContent(kind?: ContentKind): Promise<InstituteContent[]> {
  const cacheKey = `content:${kind ?? 'all'}`;
  const cached = getCached<InstituteContent[]>(cacheKey);
  if (cached) return cached;

  if (!supabase) {
    const fallback = kind ? SEED_CONTENT.filter((c) => c.kind === kind) : SEED_CONTENT;
    return fallback;
  }

  let query = supabase
    .from('institute_content')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (kind) query = query.eq('kind', kind);

  const { data, error } = await query;
  if (error) {
    console.error(`Failed to load content: ${error.message}`);
    const fallback = kind ? SEED_CONTENT.filter((c) => c.kind === kind) : SEED_CONTENT;
    return fallback;
  }

  const result = (data as ContentRow[]).map(mapContent);
  if (result.length === 0) {
    const fallback = kind ? SEED_CONTENT.filter((c) => c.kind === kind) : SEED_CONTENT;
    return fallback;
  }
  setCache(cacheKey, result);
  return result;
}

export async function getContentBySlug(slug: string): Promise<InstituteContent | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('institute_content')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (error || !data) return null;
  return mapContent(data as ContentRow);
}

export async function getFeaturedContent(): Promise<InstituteContent | null> {
  if (!supabase) return SEED_CONTENT.find((c) => c.featured) ?? null;

  const { data, error } = await supabase
    .from('institute_content')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('published_at', { ascending: false })
    .limit(1)
    .single();

  if (error || !data) return SEED_CONTENT.find((c) => c.featured) ?? null;
  return mapContent(data as ContentRow);
}

export async function getContentByTag(tag: string): Promise<InstituteContent[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('institute_content')
    .select('*')
    .eq('status', 'published')
    .contains('tags', [tag])
    .order('published_at', { ascending: false });

  if (error) return [];
  return (data as ContentRow[]).map(mapContent);
}

export async function getRelatedContent(content: InstituteContent, limit = 3): Promise<InstituteContent[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('institute_content')
    .select('*')
    .eq('status', 'published')
    .neq('id', content.id)
    .or(`jurisdictions.ov.{${(content.jurisdictions ?? []).join(',')}},entities.ov.{${(content.entities ?? []).join(',')}}`)
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) return [];
  return (data as ContentRow[]).map(mapContent);
}

// ── Mentioned In (cross-referencing: IA Section 8) ──

export async function getMentionedIn(
  jurisdictionCode?: string,
  entityId?: string,
): Promise<Array<{ title: string; slug: string; kind: string; source: 'content' | 'library'; publishedAt: string }>> {
  if (!supabase) return [];

  const results: Array<{ title: string; slug: string; kind: string; source: 'content' | 'library'; publishedAt: string }> = [];

  if (jurisdictionCode) {
    const { data: contentData } = await supabase
      .from('institute_content')
      .select('title, slug, kind, published_at')
      .eq('status', 'published')
      .contains('jurisdictions', [jurisdictionCode]);

    if (contentData) {
      results.push(...contentData.map((r: { title: string; slug: string; kind: string; published_at: string }) => ({
        title: r.title, slug: r.slug, kind: r.kind, source: 'content' as const, publishedAt: r.published_at,
      })));
    }

    const { data: libraryData } = await supabase
      .from('library_items')
      .select('title, slug, published_at')
      .contains('jurisdictions', [jurisdictionCode]);

    if (libraryData) {
      results.push(...libraryData.map((r: { title: string; slug: string; published_at: string }) => ({
        title: r.title, slug: r.slug, kind: 'library', source: 'library' as const, publishedAt: r.published_at,
      })));
    }
  }

  results.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return results;
}

// ── Library queries ──

export async function getLibraryItems(): Promise<LibraryItem[]> {
  const cached = getCached<LibraryItem[]>('library');
  if (cached) return cached;

  if (!supabase) return SEED_LIBRARY;

  const { data, error } = await supabase
    .from('library_items')
    .select('*')
    .order('published_at', { ascending: false });

  if (error) return SEED_LIBRARY;
  const result = (data as LibraryRow[]).map(mapLibraryItem);
  if (result.length === 0) return SEED_LIBRARY;
  setCache('library', result);
  return result;
}

export async function getLibraryItemBySlug(slug: string): Promise<LibraryItem | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('library_items')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) return null;
  return mapLibraryItem(data as LibraryRow);
}

// ── Tag aggregation ──

export async function getTagCounts(): Promise<Map<string, number>> {
  const content = await getPublishedContent();
  const counts = new Map<string, number>();
  for (const item of content) {
    for (const tag of item.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return counts;
}
