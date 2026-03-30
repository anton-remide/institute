/** Display names for jurisdiction codes — breadcrumbs, reports, filters */
export const JURISDICTION_NAMES: Record<string, string> = {
  SG: 'Singapore',
  AE: 'UAE',
  HK: 'Hong Kong',
  US: 'United States',
  GB: 'United Kingdom',
  JP: 'Japan',
  NG: 'Nigeria',
  KE: 'Kenya',
  ZA: 'South Africa',
  DE: 'Germany',
  FR: 'France',
  CH: 'Switzerland',
  AU: 'Australia',
  CA: 'Canada',
  BR: 'Brazil',
  IN: 'India',
  KR: 'South Korea',
  PH: 'Philippines',
};

/** Short breadcrumb label for report URL slug (e.g. sg-2026-03 → "March 2026") */
export function reportSlugBreadcrumbLabel(slug: string): string {
  const m = slug.match(/^([a-z]{2})-(\d{4})-(\d{2})$/i);
  if (m) {
    const [, , y, mo] = m;
    const d = new Date(`${y}-${mo}-01T12:00:00Z`);
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }
  }
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}
