/**
 * Country Monthly Report Generator — Parallel AI Pipeline
 *
 * 3-step pipeline:
 *   Step 1: Search  (find recent regulatory news for the jurisdiction)
 *   Step 2: Extract (pull full text from top sources)
 *   Step 3: Task    (synthesize into structured report)
 *
 * Run:
 *   PARALLEL_API_KEY=xxx pnpm tsx scripts/generate-country-report.ts --code=SG
 *   PARALLEL_API_KEY=xxx pnpm tsx scripts/generate-country-report.ts --code=AE --dry-run
 *
 * Environment:
 *   PARALLEL_API_KEY  — required
 *   SUPABASE_URL      — for publishing (optional in dry-run)
 *   SUPABASE_SERVICE_KEY — for publishing (optional in dry-run)
 */

// ─── Configuration ──────────────────────────────────────────────────

const PARALLEL_BASE = 'https://api.parallel.ai';

/**
 * Processor Selection Guide:
 *
 * ┌─────────────┬────────────┬───────────┬─────────────────────────────────────┐
 * │ Step        │ Processor  │ Cost/1000 │ Why                                 │
 * ├─────────────┼────────────┼───────────┼─────────────────────────────────────┤
 * │ 1. Search   │ Search API │ $5        │ 10 results + excerpts per query     │
 * │ 2. Extract  │ Extract    │ $1        │ Full-text from top 8 source URLs    │
 * │ 3. Synthesis│ core       │ $25       │ Cross-refs ~10 fields, 1-5 min      │
 * └─────────────┴────────────┴───────────┴─────────────────────────────────────┘
 *
 * Alternative processors for Step 3:
 *   - `base`  ($10/1000) — cheaper, but limited to ~5 fields, less synthesis
 *   - `core`  ($25/1000) — RECOMMENDED: cross-referenced, up to ~10 fields
 *   - `pro`   ($100/1000) — if you need deeper exploratory research
 *   - `ultra` ($300/1000) — overkill for monthly digests
 *
 * Cost per report:
 *   Search: 3 queries × $0.005       = $0.015
 *   Extract: ~8 URLs × $0.001        = $0.008
 *   Task (core): 1 run × $0.025      = $0.025
 *   ─────────────────────────────────────────
 *   Total per report:                ≈ $0.048
 *
 * Monthly cost (40 active jurisdictions): ≈ $1.92/month
 * Monthly cost (100 jurisdictions):       ≈ $4.80/month
 * Monthly cost (200 jurisdictions):       ≈ $9.60/month
 *
 * With `pro` processor for Step 3:
 *   Total per report:                ≈ $0.123
 *   Monthly (40 jurisdictions):      ≈ $4.92/month
 */

const SYNTHESIS_PROCESSOR = 'core';

// ─── Types ──────────────────────────────────────────────────────────

interface SearchResult {
  url: string;
  title: string;
  excerpt: string;
}

interface ExtractResult {
  url: string;
  content: string;
}

interface ReportOutput {
  title: string;
  summary: string;
  body: string;
  highlights: string[];
  tags: string[];
  sources: Array<{ name: string; url: string }>;
}

// ─── Parallel API helpers ───────────────────────────────────────────

const API_KEY = process.env.PARALLEL_API_KEY;
if (!API_KEY) {
  console.error('Missing PARALLEL_API_KEY');
  process.exit(1);
}

const headers = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
};

async function parallelSearch(
  objective: string,
  queries: string[],
): Promise<SearchResult[]> {
  const res = await fetch(`${PARALLEL_BASE}/v1beta/search`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      objective,
      search_queries: queries,
      mode: 'fast',
      excerpts: { max_chars_per_result: 8000 },
    }),
  });

  if (!res.ok) throw new Error(`Search failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return (data.results ?? []).map((r: Record<string, string>) => ({
    url: r.url,
    title: r.title,
    excerpt: r.excerpt ?? r.snippet ?? '',
  }));
}

async function parallelExtract(urls: string[], objective: string): Promise<ExtractResult[]> {
  const res = await fetch(`${PARALLEL_BASE}/v1beta/extract`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      urls,
      objective,
      excerpts: true,
      full_content: true,
    }),
  });

  if (!res.ok) throw new Error(`Extract failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return (data.results ?? []).map((r: Record<string, string>) => ({
    url: r.url,
    content: r.full_content ?? r.excerpt ?? '',
  }));
}

async function parallelTask(input: string, outputSchema: object): Promise<ReportOutput> {
  const createRes = await fetch(`${PARALLEL_BASE}/v1/tasks/runs`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      input,
      processor: SYNTHESIS_PROCESSOR,
      task_spec: {
        output_schema: {
          type: 'json',
          json_schema: outputSchema,
        },
      },
    }),
  });

  if (!createRes.ok) throw new Error(`Task create failed: ${createRes.status} ${await createRes.text()}`);
  const { run_id } = await createRes.json();

  // Poll for result
  const maxWait = 10 * 60_000; // 10 minutes
  const start = Date.now();
  while (Date.now() - start < maxWait) {
    await new Promise((r) => setTimeout(r, 5000));

    const pollRes = await fetch(`${PARALLEL_BASE}/v1/tasks/runs/${run_id}/result`, {
      method: 'GET',
      headers,
    });

    if (pollRes.status === 200) {
      const result = await pollRes.json();
      if (result.output?.content) {
        return typeof result.output.content === 'string'
          ? JSON.parse(result.output.content)
          : result.output.content;
      }
    }
  }

  throw new Error(`Task timed out after ${maxWait / 1000}s`);
}

// ─── Prompts ────────────────────────────────────────────────────────

function buildSearchQueries(country: string, periodEnd: Date): string[] {
  const monthYear = periodEnd.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const prevMonth = new Date(periodEnd);
  prevMonth.setMonth(prevMonth.getMonth() - 1);
  const prevMonthYear = prevMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return [
    `${country} cryptocurrency VASP regulation ${monthYear} ${prevMonthYear}`,
    `${country} crypto licensing travel rule compliance update ${monthYear}`,
    `${country} financial regulator digital assets stablecoin enforcement ${monthYear}`,
  ];
}

function buildSearchObjective(country: string, periodStart: Date, periodEnd: Date): string {
  const start = periodStart.toISOString().split('T')[0];
  const end = periodEnd.toISOString().split('T')[0];

  return `Find all significant regulatory developments related to cryptocurrency, VASPs (Virtual Asset Service Providers), stablecoins, CBDCs, travel rule, and digital asset licensing in ${country} between ${start} and ${end}. Include enforcement actions, new legislation, regulatory guidance, licensing updates, and industry compliance news. Focus on official government sources, major news outlets, and industry publications.`;
}

function buildExtractObjective(country: string): string {
  return `Extract information about cryptocurrency and VASP regulation in ${country}. Focus on: new laws or amendments, regulatory enforcement actions, licensing requirements, travel rule implementation, stablecoin regulation, CBDC developments, and compliance deadlines.`;
}

/**
 * SYNTHESIS PROMPT — the main prompt that generates the report.
 *
 * This is sent to the Task API with `core` processor.
 * The processor handles web research + reasoning + structured output.
 */
function buildSynthesisInput(
  country: string,
  countryCode: string,
  periodStart: Date,
  periodEnd: Date,
  searchResults: SearchResult[],
  extractedContent: ExtractResult[],
): string {
  const start = periodStart.toISOString().split('T')[0];
  const end = periodEnd.toISOString().split('T')[0];
  const monthYear = periodEnd.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const sourceSummaries = searchResults
    .map((r, i) => `[${i + 1}] ${r.title}\n    URL: ${r.url}\n    ${r.excerpt.slice(0, 500)}`)
    .join('\n\n');

  const fullTexts = extractedContent
    .map((r, i) => `--- Source ${i + 1}: ${r.url} ---\n${r.content.slice(0, 4000)}`)
    .join('\n\n');

  return `You are a regulatory intelligence analyst specializing in cryptocurrency and VASP regulation.

TASK: Write a monthly regulatory report for ${country} (${countryCode}) covering the period ${start} to ${end}.

AUDIENCE: Compliance officers, legal teams, and executives at VASPs, banks, and fintech companies operating in or considering ${country}.

TONE: Professional, factual, analytical. No marketing language. Cite specific regulations, dates, and entities by name.

STRUCTURE REQUIREMENTS:
- Title: "${country}: ${monthYear} Regulatory Report" (or a more specific title if a single dominant theme emerged)
- Summary: 2-3 sentences capturing the most important development(s)
- Body: Well-structured HTML with <h2> and <h3> sections. Cover:
  1. Regulatory developments (new laws, amendments, guidance)
  2. Enforcement actions (fines, sanctions, license revocations)
  3. Licensing updates (new licenses granted, applications, requirements changes)
  4. Travel rule & compliance (implementation progress, deadlines)
  5. Stablecoin & CBDC developments (if any)
  6. Industry impact & outlook (what this means for businesses)
  Only include sections where there is actual news. Skip empty sections.
- Highlights: 3-5 bullet points, each a single concise sentence about the most important developments
- Tags: Relevant tags from this list: travel-rule, vasp-licensing, compliance, enforcement, stablecoin-regulation, cbdc, cross-border-payments, emerging-markets, crypto-regulation, defi-regulation, aml-kyc

SOURCE MATERIAL (from web search and extraction):

== SEARCH RESULTS ==
${sourceSummaries}

== EXTRACTED CONTENT ==
${fullTexts}

If the source material is thin or no significant developments occurred, write a brief report noting the regulatory status quo and any pending developments to watch. Do not fabricate events.`;
}

const REPORT_OUTPUT_SCHEMA = {
  type: 'object' as const,
  properties: {
    title: {
      type: 'string',
      description: 'Report title, e.g. "Singapore: March 2026 Regulatory Report"',
    },
    summary: {
      type: 'string',
      description: '2-3 sentence summary of the most important developments in the period',
    },
    body: {
      type: 'string',
      description: 'Full report body in HTML with <h2>, <h3>, <p>, <ul>, <li> tags. Professional tone.',
    },
    highlights: {
      type: 'array',
      items: { type: 'string' },
      description: '3-5 key highlights, each a single concise sentence',
    },
    tags: {
      type: 'array',
      items: { type: 'string' },
      description: 'Relevant tags from the predefined list',
    },
    sources: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Source name or article title' },
          url: { type: 'string', description: 'Source URL' },
        },
        required: ['name', 'url'],
      },
      description: 'All sources referenced in the report',
    },
  },
  required: ['title', 'summary', 'body', 'highlights', 'tags', 'sources'],
  additionalProperties: false,
};

// ─── Main pipeline ──────────────────────────────────────────────────

interface GenerateOptions {
  countryCode: string;
  countryName: string;
  periodStart: Date;
  periodEnd: Date;
  dryRun?: boolean;
}

async function generateReport(opts: GenerateOptions): Promise<ReportOutput> {
  const { countryCode, countryName, periodStart, periodEnd, dryRun } = opts;

  console.log(`\n=== Generating report for ${countryName} (${countryCode}) ===`);
  console.log(`Period: ${periodStart.toISOString().split('T')[0]} → ${periodEnd.toISOString().split('T')[0]}`);
  console.log(`Processor: ${SYNTHESIS_PROCESSOR}`);

  // Step 1: Search
  console.log('\n[Step 1/3] Searching for regulatory news...');
  const objective = buildSearchObjective(countryName, periodStart, periodEnd);
  const queries = buildSearchQueries(countryName, periodEnd);

  if (dryRun) {
    console.log('  Queries:', queries);
    console.log('  Objective:', objective.slice(0, 200) + '...');
  }

  const searchResults = dryRun ? [] : await parallelSearch(objective, queries);
  console.log(`  Found ${searchResults.length} results`);

  // Step 2: Extract top sources
  console.log('\n[Step 2/3] Extracting content from top sources...');
  const topUrls = searchResults.slice(0, 8).map((r) => r.url);

  if (dryRun) {
    console.log(`  Would extract ${topUrls.length} URLs`);
  }

  const extracted = dryRun ? [] : await parallelExtract(
    topUrls,
    buildExtractObjective(countryName),
  );
  console.log(`  Extracted ${extracted.length} sources`);

  // Step 3: Synthesize report
  console.log(`\n[Step 3/3] Synthesizing report with \`${SYNTHESIS_PROCESSOR}\` processor...`);
  const synthesisInput = buildSynthesisInput(
    countryName,
    countryCode,
    periodStart,
    periodEnd,
    searchResults,
    extracted,
  );

  if (dryRun) {
    console.log('\n--- SYNTHESIS PROMPT (first 2000 chars) ---');
    console.log(synthesisInput.slice(0, 2000));
    console.log('--- END ---\n');
    console.log(`Prompt length: ${synthesisInput.length} chars`);
    return {
      title: `${countryName}: ${periodEnd.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} Regulatory Report`,
      summary: '[DRY RUN — no synthesis performed]',
      body: '<p>Dry run</p>',
      highlights: ['Dry run'],
      tags: [],
      sources: [],
    };
  }

  const report = await parallelTask(synthesisInput, REPORT_OUTPUT_SCHEMA);
  console.log(`  Report generated: "${report.title}"`);
  console.log(`  Highlights: ${report.highlights.length}, Sources: ${report.sources.length}`);

  return report;
}

// ─── Supabase publish ───────────────────────────────────────────────

async function publishReport(
  countryCode: string,
  periodStart: Date,
  periodEnd: Date,
  report: ReportOutput,
): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.log('\n[Publish] Skipped — SUPABASE_URL or SUPABASE_SERVICE_KEY not set');
    return;
  }

  const monthSlug = periodEnd.toISOString().slice(0, 7); // e.g. "2026-03"
  const slug = `${countryCode.toLowerCase()}-${monthSlug}`;

  const row = {
    jurisdiction_code: countryCode.toUpperCase(),
    slug,
    title: report.title,
    summary: report.summary,
    body: report.body,
    highlights: report.highlights,
    period_start: periodStart.toISOString().split('T')[0],
    period_end: periodEnd.toISOString().split('T')[0],
    sources: report.sources,
    tags: report.tags,
    published_at: new Date().toISOString(),
    status: 'published',
    metadata: { processor: SYNTHESIS_PROCESSOR, generated_at: new Date().toISOString() },
  };

  const res = await fetch(`${supabaseUrl}/rest/v1/country_reports`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify(row),
  });

  if (!res.ok) {
    console.error(`[Publish] Failed: ${res.status} ${await res.text()}`);
  } else {
    console.log(`[Publish] Published as slug="${slug}"`);
  }
}

// ─── CLI ────────────────────────────────────────────────────────────

// Jurisdiction name lookup (subset — extend as needed)
const JURISDICTION_NAMES: Record<string, string> = {
  SG: 'Singapore', AE: 'United Arab Emirates', HK: 'Hong Kong',
  US: 'United States', GB: 'United Kingdom', JP: 'Japan',
  KR: 'South Korea', CH: 'Switzerland', DE: 'Germany',
  FR: 'France', AU: 'Australia', CA: 'Canada',
  BR: 'Brazil', IN: 'India', NG: 'Nigeria',
  ZA: 'South Africa', KE: 'Kenya', PH: 'Philippines',
  ID: 'Indonesia', TH: 'Thailand', MY: 'Malaysia',
  BH: 'Bahrain', SA: 'Saudi Arabia', QA: 'Qatar',
  ES: 'Spain', IT: 'Italy', NL: 'Netherlands',
  SE: 'Sweden', NO: 'Norway', FI: 'Finland',
  PL: 'Poland', CZ: 'Czech Republic', PT: 'Portugal',
  IE: 'Ireland', LU: 'Luxembourg', MT: 'Malta',
  CY: 'Cyprus', EE: 'Estonia', LT: 'Lithuania',
  LV: 'Latvia', GR: 'Greece', RO: 'Romania',
  BG: 'Bulgaria', HR: 'Croatia', SK: 'Slovakia',
  SI: 'Slovenia', HU: 'Hungary', AT: 'Austria',
  BE: 'Belgium', DK: 'Denmark', IS: 'Iceland',
  MX: 'Mexico', AR: 'Argentina', CL: 'Chile',
  CO: 'Colombia', PE: 'Peru', VE: 'Venezuela',
  TW: 'Taiwan', VN: 'Vietnam', MM: 'Myanmar',
  BD: 'Bangladesh', PK: 'Pakistan', LK: 'Sri Lanka',
  NZ: 'New Zealand', IL: 'Israel', TR: 'Turkey',
  EG: 'Egypt', MA: 'Morocco', TN: 'Tunisia',
  GH: 'Ghana', TZ: 'Tanzania', UG: 'Uganda',
  RW: 'Rwanda', ET: 'Ethiopia', MU: 'Mauritius',
  BS: 'Bahamas', KY: 'Cayman Islands', BM: 'Bermuda',
  GI: 'Gibraltar', LI: 'Liechtenstein', JE: 'Jersey',
  GG: 'Guernsey', IM: 'Isle of Man', PA: 'Panama',
};

async function main() {
  const args = process.argv.slice(2);
  const codeArg = args.find((a) => a.startsWith('--code='));
  const dryRun = args.includes('--dry-run');

  if (!codeArg) {
    console.error('Usage: pnpm tsx scripts/generate-country-report.ts --code=SG [--dry-run]');
    process.exit(1);
  }

  const code = codeArg.split('=')[1].toUpperCase();
  const name = JURISDICTION_NAMES[code];
  if (!name) {
    console.error(`Unknown jurisdiction code: ${code}`);
    console.error(`Known codes: ${Object.keys(JURISDICTION_NAMES).join(', ')}`);
    process.exit(1);
  }

  // Default: last 30 days ending today
  const periodEnd = new Date();
  const periodStart = new Date();
  periodStart.setDate(periodStart.getDate() - 30);

  const report = await generateReport({
    countryCode: code,
    countryName: name,
    periodStart,
    periodEnd,
    dryRun,
  });

  if (!dryRun) {
    console.log('\n--- GENERATED REPORT ---');
    console.log(`Title: ${report.title}`);
    console.log(`Summary: ${report.summary}`);
    console.log(`Highlights:\n${report.highlights.map((h) => `  • ${h}`).join('\n')}`);
    console.log(`Tags: ${report.tags.join(', ')}`);
    console.log(`Sources: ${report.sources.length}`);
    console.log(`Body length: ${report.body.length} chars`);

    await publishReport(code, periodStart, periodEnd, report);
  }
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
