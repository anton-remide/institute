/**
 * Token Validation Script
 *
 * Checks for:
 * 1. Name collisions between base tokens (remide.tokens) and extension tokens (inst.tokens)
 * 2. Unresolved var() references
 * 3. Extension token count (warns if >30)
 * 4. Lists all [REVIEW] tokens
 */

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const STYLES_DIR = resolve(__dirname, '../src/styles');

function extractTokens(css) {
  const tokens = new Map();
  const regex = /--([\w-]+)\s*:/g;
  let match;
  while ((match = regex.exec(css)) !== null) {
    const name = `--${match[1]}`;
    tokens.set(name, css.substring(match.index, css.indexOf(';', match.index) + 1).trim());
  }
  return tokens;
}

function extractVarRefs(css) {
  const refs = new Set();
  const regex = /var\(\s*(--([\w-]+))\s*[,)]/g;
  let match;
  while ((match = regex.exec(css)) !== null) {
    refs.add(match[1]);
  }
  return refs;
}

function extractReviewTokens(css) {
  const reviews = [];
  const lines = css.split('\n');
  for (const line of lines) {
    if (line.includes('[REVIEW]')) {
      const nameMatch = line.match(/--([\w-]+)\s*:/);
      if (nameMatch) {
        reviews.push(`--${nameMatch[1]}`);
      }
    }
  }
  return reviews;
}

let hasError = false;
let hasWarning = false;

const baseCss = readFileSync(resolve(STYLES_DIR, 'institute.css'), 'utf-8');
const extCss = readFileSync(resolve(STYLES_DIR, 'inst-tokens.css'), 'utf-8');

const baseTokens = extractTokens(baseCss);
const extTokens = extractTokens(extCss);

// 1. Check collisions
console.log('=== Token Collision Check ===');
const collisions = [];
for (const name of extTokens.keys()) {
  if (baseTokens.has(name)) {
    collisions.push(name);
  }
}
if (collisions.length > 0) {
  console.error(`ERROR: ${collisions.length} token name collision(s):`);
  collisions.forEach((n) => console.error(`  - ${n}`));
  hasError = true;
} else {
  console.log('OK: No collisions between base and extension tokens.');
}

// 2. Check var() references
console.log('\n=== var() Reference Check ===');
const allTokens = new Map([...baseTokens, ...extTokens]);
const allRefs = new Set([...extractVarRefs(baseCss), ...extractVarRefs(extCss)]);
const unresolved = [];
for (const ref of allRefs) {
  if (!allTokens.has(ref)) {
    unresolved.push(ref);
  }
}
if (unresolved.length > 0) {
  // Not an error — could reference browser-native or @remide/ui tokens
  console.warn(`WARNING: ${unresolved.length} var() reference(s) not found in local tokens:`);
  unresolved.forEach((r) => console.warn(`  - ${r}`));
  // Don't set hasWarning for external refs — this is expected
} else {
  console.log('OK: All var() references resolve locally.');
}

// 3. Extension token count
console.log('\n=== Extension Token Count ===');
const extCount = extTokens.size;
console.log(`Extension tokens: ${extCount}`);
if (extCount > 30) {
  console.warn(`WARNING: More than 30 extension tokens (${extCount}). Consider proposing some for adoption into @remide/ui.`);
  hasWarning = true;
} else {
  console.log('OK: Under threshold.');
}

// 4. [REVIEW] tokens
const reviewTokens = extractReviewTokens(extCss);
console.log(`\n=== [REVIEW] Tokens (${reviewTokens.length}) ===`);
if (reviewTokens.length > 0) {
  reviewTokens.forEach((t) => console.log(`  - ${t}`));
} else {
  console.log('None — all tokens adopted or approved.');
}

// Summary
console.log('\n=== Summary ===');
console.log(`Base tokens:      ${baseTokens.size}`);
console.log(`Extension tokens: ${extTokens.size}`);
console.log(`[REVIEW] tokens:  ${reviewTokens.length}`);
console.log(`Collisions:       ${collisions.length}`);

if (hasError) {
  console.error('\nFAILED — fix errors above.');
  process.exit(1);
} else if (hasWarning) {
  console.warn('\nPASSED with warnings.');
} else {
  console.log('\nPASSED.');
}
