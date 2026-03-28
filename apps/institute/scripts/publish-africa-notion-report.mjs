#!/usr/bin/env node
/**
 * Publishes content/research/africa-120b-notion.md to institute_content (slug: africa-stablecoin-liquidity-deficit).
 * Preserves Notion structure: <aside>, GFM tables, blockquotes.
 *
 * Usage: node scripts/publish-africa-notion-report.mjs [path-to.md]
 */

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_MD = resolve(__dirname, '../content/research/africa-120b-notion.md');

const supabase = createClient(
  'https://cydzgjrvcclkigcizddc.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
);

const METADATA = {
  dataAsOf: '2025-02-01',
  reviewDate: '2025-08-01',
  keyFindings: [
    '$100–120B annual trade finance gap (Afreximbank, AfDB)',
    '34.2% decline in correspondent banking (2011–2022, SWIFT BI Watch)',
    '~70% of external public debt in USD; parallel markets dominate in key corridors',
    'Basel IV + CBR exit create whitespace for compliant non-bank rails',
    'RemiDe Direct + Match: FI-to-FI clearing and auction-based off-ramps',
  ],
};

const SOURCES_NOTE =
  '29 verified sources per original report — multilateral, SWIFT/CPMI, McKinsey, central banks, Basel, public filings. See “About This Report” section in body.';

async function main() {
  const path = process.argv[2] || DEFAULT_MD;
  if (!existsSync(path)) {
    console.error('Missing file:', path);
    console.error('Create it from the Notion export (see content/research/README.md).');
    process.exit(1);
  }

  let body = readFileSync(path, 'utf-8');
  body = body.replace(
    /\[← Back to all reports\]\([^)]+\)/,
    '[← Back to Research](/research)',
  );

  const titleMatch = body.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : "Africa's $120 Billion Dollar Crisis";

  const { data, error } = await supabase
    .from('institute_content')
    .update({
      title,
      body,
      format: 'long-form',
      read_time_min: 45,
      excerpt:
        'The structural USD liquidity deficit blocking Sub-Saharan Africa’s growth — and the stablecoin infrastructure opportunity it creates.',
      sources: [{ name: SOURCES_NOTE, url: 'https://remide.xyz' }],
      metadata: METADATA,
    })
    .eq('slug', 'africa-stablecoin-liquidity-deficit')
    .select('slug, title, format');

  if (error) {
    console.error(error);
    process.exit(1);
  }
  console.log('Published:', data);
}

main();
