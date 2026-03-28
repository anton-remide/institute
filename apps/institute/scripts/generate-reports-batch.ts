/**
 * Batch Country Report Generator
 *
 * Generates monthly reports for all active jurisdictions.
 * Designed to run as a monthly cron job (GitHub Actions, Supabase cron, etc.)
 *
 * Run:
 *   PARALLEL_API_KEY=xxx SUPABASE_URL=xxx SUPABASE_SERVICE_KEY=xxx \
 *     pnpm tsx scripts/generate-reports-batch.ts
 *
 *   PARALLEL_API_KEY=xxx pnpm tsx scripts/generate-reports-batch.ts --dry-run
 *   PARALLEL_API_KEY=xxx pnpm tsx scripts/generate-reports-batch.ts --tier=1
 *
 * Cost tiers (controls which jurisdictions get reports):
 *
 * ┌──────┬─────────────────────┬────────────┬─────────────────────────────┐
 * │ Tier │ Jurisdictions       │ ~Cost/mo   │ Description                 │
 * ├──────┼─────────────────────┼────────────┼─────────────────────────────┤
 * │  1   │ 12 (major hubs)     │ ~$0.58     │ SG, AE, HK, US, GB, JP,    │
 * │      │                     │            │ KR, CH, DE, AU, CA, FR      │
 * │  2   │ +18 (30 total)      │ ~$1.44     │ + EU, LATAM, MENA, SEA      │
 * │  3   │ +30 (60 total)      │ ~$2.88     │ + Africa, E.Europe, Pacific │
 * │  4   │ all (~100)          │ ~$4.80     │ Full coverage               │
 * └──────┴─────────────────────┴────────────┴─────────────────────────────┘
 */

const TIER_1 = ['SG', 'AE', 'HK', 'US', 'GB', 'JP', 'KR', 'CH', 'DE', 'AU', 'CA', 'FR'];

const TIER_2 = [
  ...TIER_1,
  'NL', 'ES', 'IT', 'IE', 'MT', 'EE', 'LT',  // EU
  'BR', 'MX', 'AR',                             // LATAM
  'SA', 'BH', 'QA',                             // MENA
  'TH', 'PH', 'ID', 'MY', 'VN',                // SEA
];

const TIER_3 = [
  ...TIER_2,
  'NG', 'ZA', 'KE', 'GH', 'RW', 'MU', 'EG',  // Africa
  'PL', 'CZ', 'RO', 'BG', 'HR',               // E. Europe
  'IN', 'PK', 'BD', 'LK',                      // South Asia
  'NZ', 'TW', 'IL', 'TR',                      // Pacific / Med
  'GI', 'LI', 'JE', 'BM', 'KY', 'BS',         // OFCs
  'SE', 'NO', 'FI', 'DK', 'IS',                // Nordics
  'PT', 'LU', 'CY', 'LV', 'GR',               // More EU
];

const TIER_4 = [
  ...TIER_3,
  'AT', 'BE', 'HU', 'SK', 'SI',
  'CL', 'CO', 'PE', 'VE', 'PA',
  'TZ', 'UG', 'ET', 'MA', 'TN',
  'MM', 'GG', 'IM',
];

const TIERS: Record<number, string[]> = { 1: TIER_1, 2: TIER_2, 3: TIER_3, 4: TIER_4 };

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const tierArg = args.find((a) => a.startsWith('--tier='));
  const tier = tierArg ? parseInt(tierArg.split('=')[1], 10) : 2;

  const codes = TIERS[tier] ?? TIER_2;

  console.log(`=== Batch Report Generation ===`);
  console.log(`Tier: ${tier} (${codes.length} jurisdictions)`);
  console.log(`Estimated cost: ~$${(codes.length * 0.048).toFixed(2)}`);
  console.log(`Dry run: ${dryRun}`);
  console.log(`Codes: ${codes.join(', ')}\n`);

  if (dryRun) {
    console.log('[DRY RUN] Would generate reports for all codes above.');
    console.log('\nCost breakdown per report:');
    console.log('  Search (3 queries):     $0.015');
    console.log('  Extract (8 URLs):       $0.008');
    console.log('  Task (core, 1 run):     $0.025');
    console.log('  ────────────────────────────');
    console.log('  Total per report:       $0.048');
    console.log(`\n  Monthly total (${codes.length}×): $${(codes.length * 0.048).toFixed(2)}`);
    return;
  }

  const results: Array<{ code: string; success: boolean; error?: string }> = [];

  for (const code of codes) {
    try {
      // Dynamically import the single-report generator
      const { execSync } = await import('child_process');
      execSync(
        `pnpm tsx scripts/generate-country-report.ts --code=${code}`,
        { stdio: 'inherit', env: process.env as Record<string, string> },
      );
      results.push({ code, success: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[${code}] Failed: ${message}`);
      results.push({ code, success: false, error: message });
    }

    // Rate limit: 2 second pause between jurisdictions
    await new Promise((r) => setTimeout(r, 2000));
  }

  console.log('\n=== Batch Complete ===');
  const succeeded = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;
  console.log(`Success: ${succeeded}/${results.length}`);
  if (failed > 0) {
    console.log(`Failed: ${results.filter((r) => !r.success).map((r) => r.code).join(', ')}`);
  }
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
