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
  highlights: unknown;
  period_start: string;
  period_end: string;
  sources: unknown;
  tags: unknown;
  published_at: string | null;
  status: string;
  metadata: Record<string, unknown>;
}

/** Supabase jsonb sometimes arrives as a JSON string, or as objects/null entries — coerce to clean strings. */
function normalizeStringList(raw: unknown): string[] {
  let arr: unknown[] = [];
  if (raw == null) {
    arr = [];
  } else if (typeof raw === 'string') {
    const t = raw.trim();
    if (!t) arr = [];
    else {
      try {
        const p = JSON.parse(t) as unknown;
        arr = Array.isArray(p) ? p : [p];
      } catch {
        arr = [t];
      }
    }
  } else if (Array.isArray(raw)) {
    arr = raw;
  } else {
    arr = [];
  }

  const out: string[] = [];
  for (const item of arr) {
    if (item == null) continue;
    if (typeof item === 'string') {
      const s = item.trim();
      if (s) out.push(s);
      continue;
    }
    if (typeof item === 'object' && item !== null && 'text' in item) {
      const s = String((item as { text: unknown }).text).trim();
      if (s) out.push(s);
      continue;
    }
    const s = String(item).trim();
    if (s && s !== '[object Object]') out.push(s);
  }
  return out;
}

function normalizeSources(raw: unknown): Source[] {
  if (!Array.isArray(raw)) return [];
  const out: Source[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const o = item as Record<string, unknown>;
    const name = typeof o.name === 'string' ? o.name.trim() : '';
    const url = typeof o.url === 'string' ? o.url.trim() : '';
    if (name && url) out.push({ name, url });
  }
  return out;
}

function mapReport(row: ReportRow): CountryReport {
  return {
    id: row.id,
    jurisdictionCode: row.jurisdiction_code,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    body: typeof row.body === 'string' ? row.body : String(row.body ?? ''),
    highlights: normalizeStringList(row.highlights),
    periodStart: row.period_start,
    periodEnd: row.period_end,
    sources: normalizeSources(row.sources),
    tags: normalizeStringList(row.tags),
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

export async function getReportBySlug(
  slug: string,
  jurisdictionCode?: string,
): Promise<CountryReport | null> {
  if (!supabase) return null;
  const client = supabase;

  const s = slug.trim();
  if (!s) return null;

  const base = () =>
    client.from('country_reports').select('*').eq('slug', s).eq('status', 'published');

  const jc = jurisdictionCode?.trim();
  if (jc) {
    const { data, error } = await base().eq('jurisdiction_code', jc.toUpperCase()).maybeSingle();
    if (error) {
      console.error('[country_reports] getReportBySlug:', error.message, error.code ?? '');
      return null;
    }
    if (data) return mapReport(data as ReportRow);

    const { data: lo, error: errLo } = await base().ilike('jurisdiction_code', jc).maybeSingle();
    if (errLo) {
      console.error('[country_reports] getReportBySlug ilike:', errLo.message, errLo.code ?? '');
      return null;
    }
    if (lo) return mapReport(lo as ReportRow);
  }

  const { data: anyJ, error: errAny } = await base().maybeSingle();
  if (errAny) {
    console.error('[country_reports] getReportBySlug:', errAny.message, errAny.code ?? '');
    return null;
  }
  return anyJ ? mapReport(anyJ as ReportRow) : null;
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
