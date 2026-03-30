import { supabase } from '../lib/supabase';
import { SEED_STATS } from './seedData';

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

// ── Types (simplified from tracker) ──

export interface Jurisdiction {
  code: string;
  name: string;
  regime: string;
  regulator: string;
  travelRule: string;
  entityCount: number;
}

export interface Entity {
  id: string;
  name: string;
  countryCode: string;
  country: string;
  sector: string;
  licenseType: string;
  status: string;
  website: string;
}

export interface EntityStats {
  total: number;
  crypto: number;
  jurisdictionCount: number;
}

// ── Jurisdictions ──

export async function getJurisdictions(): Promise<Jurisdiction[]> {
  const cached = getCached<Jurisdiction[]>('jurisdictions');
  if (cached) return cached;
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('jurisdictions')
    .select('code, name, regime, regulator, travel_rule, entity_count')
    .order('entity_count', { ascending: false });

  if (error) { console.error(error.message); return []; }

  const result = (data ?? []).map((r: Record<string, unknown>) => ({
    code: r.code as string,
    name: r.name as string,
    regime: r.regime as string,
    regulator: r.regulator as string,
    travelRule: r.travel_rule as string,
    entityCount: r.entity_count as number,
  }));

  setCache('jurisdictions', result);
  return result;
}

export async function getJurisdictionByCode(code: string): Promise<Jurisdiction | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('jurisdictions')
    .select('code, name, regime, regulator, travel_rule, entity_count')
    .eq('code', code.toUpperCase())
    .single();

  if (error || !data) return null;

  return {
    code: data.code,
    name: data.name,
    regime: data.regime,
    regulator: data.regulator,
    travelRule: data.travel_rule,
    entityCount: data.entity_count,
  };
}

// ── Entities ──

const ENTITY_COLS = 'id, canonical_name, name, country_code, country, sector, license_type, status, website, is_garbage';

export async function getEntities(limit = 100, offset = 0): Promise<Entity[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('entities')
    .select(ENTITY_COLS)
    .not('canonical_name', 'is', null)
    .eq('is_garbage', false)
    .order('canonical_name')
    .range(offset, offset + limit - 1);

  if (error) { console.error(error.message); return []; }

  return (data ?? []).map((r: Record<string, unknown>) => ({
    id: r.id as string,
    name: (r.canonical_name || r.name) as string,
    countryCode: r.country_code as string,
    country: r.country as string,
    sector: (r.sector || 'Crypto') as string,
    licenseType: (r.license_type || '') as string,
    status: (r.status || 'Unknown') as string,
    website: (r.website || '') as string,
  }));
}

export async function getEntityById(id: string): Promise<Entity | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('entities')
    .select(ENTITY_COLS)
    .eq('id', id)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    name: (data.canonical_name || data.name) as string,
    countryCode: data.country_code,
    country: data.country,
    sector: (data.sector || 'Crypto') as string,
    licenseType: (data.license_type || '') as string,
    status: (data.status || 'Unknown') as string,
    website: (data.website || '') as string,
  };
}

export async function getEntitiesByCountry(code: string): Promise<Entity[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('entities')
    .select(ENTITY_COLS)
    .eq('country_code', code.toUpperCase())
    .not('canonical_name', 'is', null)
    .eq('is_garbage', false)
    .order('canonical_name');

  if (error) return [];

  return (data ?? []).map((r: Record<string, unknown>) => ({
    id: r.id as string,
    name: (r.canonical_name || r.name) as string,
    countryCode: r.country_code as string,
    country: r.country as string,
    sector: (r.sector || 'Crypto') as string,
    licenseType: (r.license_type || '') as string,
    status: (r.status || 'Unknown') as string,
    website: (r.website || '') as string,
  }));
}

// ── Stats ──

export async function getEntityStats(): Promise<EntityStats> {
  const cached = getCached<EntityStats>('entityStats');
  if (cached) return cached;
  if (!supabase) return SEED_STATS;

  const { count: total } = await supabase
    .from('entities')
    .select('id', { count: 'exact', head: true })
    .not('canonical_name', 'is', null)
    .eq('is_garbage', false);

  const { count: crypto } = await supabase
    .from('entities')
    .select('id', { count: 'exact', head: true })
    .not('canonical_name', 'is', null)
    .eq('is_garbage', false)
    .eq('crypto_related', true);

  const jurisdictions = await getJurisdictions();

  const stats = {
    total: total ?? 0,
    crypto: crypto ?? 0,
    jurisdictionCount: jurisdictions.length,
  };

  setCache('entityStats', stats);
  return stats;
}

// ── Search ──

export async function searchGlobal(query: string): Promise<{ entities: Entity[]; jurisdictions: Jurisdiction[] }> {
  if (!supabase || !query.trim()) return { entities: [], jurisdictions: [] };

  const q = query.trim();

  const { data: entityData } = await supabase
    .from('entities')
    .select(ENTITY_COLS)
    .not('canonical_name', 'is', null)
    .eq('is_garbage', false)
    .or(`canonical_name.ilike.%${q}%,name.ilike.%${q}%`)
    .limit(20);

  const { data: jurisdictionData } = await supabase
    .from('jurisdictions')
    .select('code, name, regime, regulator, travel_rule, entity_count')
    .ilike('name', `%${q}%`)
    .limit(10);

  return {
    entities: (entityData ?? []).map((r: Record<string, unknown>) => ({
      id: r.id as string,
      name: (r.canonical_name || r.name) as string,
      countryCode: r.country_code as string,
      country: r.country as string,
      sector: (r.sector || 'Crypto') as string,
      licenseType: (r.license_type || '') as string,
      status: (r.status || 'Unknown') as string,
      website: (r.website || '') as string,
    })),
    jurisdictions: (jurisdictionData ?? []).map((r: Record<string, unknown>) => ({
      code: r.code as string,
      name: r.name as string,
      regime: r.regime as string,
      regulator: r.regulator as string,
      travelRule: r.travel_rule as string,
      entityCount: r.entity_count as number,
    })),
  };
}
