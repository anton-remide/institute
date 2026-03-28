import { supabase } from '../lib/supabase';
import type { CountryReport, Source } from '../types/content';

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

interface ReportRow {
  id: string;
  jurisdiction_code: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  highlights: string[];
  period_start: string;
  period_end: string;
  sources: Source[];
  tags: string[];
  published_at: string | null;
  status: string;
  metadata: Record<string, unknown>;
}

function mapReport(row: ReportRow): CountryReport {
  return {
    id: row.id,
    jurisdictionCode: row.jurisdiction_code,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    body: row.body,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    periodStart: row.period_start,
    periodEnd: row.period_end,
    sources: Array.isArray(row.sources) ? row.sources : [],
    tags: row.tags ?? [],
    publishedAt: row.published_at ?? '',
    status: row.status as CountryReport['status'],
    metadata: row.metadata ?? {},
  };
}

export async function getReportsByJurisdiction(
  code: string,
  limit = 12,
): Promise<CountryReport[]> {
  const cacheKey = `reports:${code}:${limit}`;
  const cached = getCached<CountryReport[]>(cacheKey);
  if (cached) return cached;

  if (!supabase) return [];

  const { data, error } = await supabase
    .from('country_reports')
    .select('*')
    .eq('jurisdiction_code', code.toUpperCase())
    .eq('status', 'published')
    .order('period_end', { ascending: false })
    .limit(limit);

  if (error) {
    console.error(`Failed to load reports for ${code}: ${error.message}`);
    return [];
  }

  const result = (data as ReportRow[]).map(mapReport);
  setCache(cacheKey, result);
  return result;
}

export async function getReportBySlug(slug: string): Promise<CountryReport | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('country_reports')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (error || !data) return null;
  return mapReport(data as ReportRow);
}

export async function getLatestReports(limit = 10): Promise<CountryReport[]> {
  const cacheKey = `reports:latest:${limit}`;
  const cached = getCached<CountryReport[]>(cacheKey);
  if (cached) return cached;

  if (!supabase) return [];

  const { data, error } = await supabase
    .from('country_reports')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error(`Failed to load latest reports: ${error.message}`);
    return [];
  }

  const result = (data as ReportRow[]).map(mapReport);
  setCache(cacheKey, result);
  return result;
}

export async function getAdjacentReports(
  jurisdictionCode: string,
  currentPeriodEnd: string,
): Promise<{ prev: CountryReport | null; next: CountryReport | null }> {
  if (!supabase) return { prev: null, next: null };

  const [{ data: prevData }, { data: nextData }] = await Promise.all([
    supabase
      .from('country_reports')
      .select('*')
      .eq('jurisdiction_code', jurisdictionCode)
      .eq('status', 'published')
      .lt('period_end', currentPeriodEnd)
      .order('period_end', { ascending: false })
      .limit(1),
    supabase
      .from('country_reports')
      .select('*')
      .eq('jurisdiction_code', jurisdictionCode)
      .eq('status', 'published')
      .gt('period_end', currentPeriodEnd)
      .order('period_end', { ascending: true })
      .limit(1),
  ]);

  return {
    prev: prevData?.[0] ? mapReport(prevData[0] as ReportRow) : null,
    next: nextData?.[0] ? mapReport(nextData[0] as ReportRow) : null,
  };
}
