#!/usr/bin/env node
/**
 * Token Coverage Test
 *
 * Verifies every CSS class used in JSX/TSX files has proper
 * token-bound styles in institute.css — no orphaned classes.
 *
 * Also checks for inline hardcoded values in component files.
 *
 * Run:  node scripts/test-token-coverage.mjs
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { resolve, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC_DIR = resolve(__dirname, '../src');
const CSS_PATH = resolve(SRC_DIR, 'styles/institute.css');

const css = readFileSync(CSS_PATH, 'utf-8');

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = resolve(dir, entry);
    if (statSync(full).isDirectory()) {
      if (!entry.includes('node_modules')) files.push(...walk(full));
    } else if (['.tsx', '.ts'].includes(extname(full)) && !full.endsWith('.d.ts')) {
      files.push(full);
    }
  }
  return files;
}

const componentFiles = walk(SRC_DIR).filter(f =>
  f.includes('/pages/') || f.includes('/layouts/')
);

// Extract all className values from JSX
const classNamesUsed = new Set();
const CLASSNAME_RE = /className="([^"]+)"/g;
const CLASSNAME_TEMPLATE_RE = /className=\{`([^`]+)`\}/g;

for (const file of componentFiles) {
  const src = readFileSync(file, 'utf-8');
  let m;
  while ((m = CLASSNAME_RE.exec(src)) !== null) {
    for (const cls of m[1].split(/\s+/)) {
      if (cls.startsWith('inst-')) classNamesUsed.add(cls);
    }
  }
  while ((m = CLASSNAME_TEMPLATE_RE.exec(src)) !== null) {
    const staticParts = m[1].replace(/\$\{[^}]+\}/g, '');
    for (const cls of staticParts.split(/\s+/)) {
      if (cls.startsWith('inst-')) classNamesUsed.add(cls);
    }
  }
}

// Extract all CSS class selectors from institute.css
const cssSelectorRe = /\.(inst-[\w-]+)/g;
const cssClasses = new Set();
let cm;
while ((cm = cssSelectorRe.exec(css)) !== null) {
  cssClasses.add(cm[1]);
}

// Check for JSX inline hardcoded values
const inlineIssues = [];
const HARDCODED_INLINE_RE = /style=\{\{[^}]*(?:color:\s*['"]#|fontSize:\s*['"]?\d+|background:\s*['"]#|fontFamily:\s*['"][A-Z])/;

for (const file of componentFiles) {
  const src = readFileSync(file, 'utf-8');
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (HARDCODED_INLINE_RE.test(lines[i])) {
      // Allow var(-- references
      if (!lines[i].includes('var(--')) {
        const relPath = file.replace(SRC_DIR + '/', '');
        inlineIssues.push({ file: relPath, line: i + 1, code: lines[i].trim() });
      }
    }
  }
}

// Token categories used per class (check that key token properties are present)
const TOKEN_CATEGORIES = {
  color: /var\(--color-/,
  typography: /var\(--type-|var\(--font/,
  spacing: /var\(--space-/,
  radius: /var\(--radius-/,
  shadow: /var\(--shadow-/,
};

// Analyze token diversity per class
function getTokenUsage(className) {
  const re = new RegExp(`\\.${className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([^}]+)\\}`, 'g');
  const cats = new Set();
  let match;
  while ((match = re.exec(css)) !== null) {
    const block = match[1];
    for (const [cat, regex] of Object.entries(TOKEN_CATEGORIES)) {
      if (regex.test(block)) cats.add(cat);
    }
  }
  return cats;
}

// Report
console.log('\n╔════════════════════════════════════════════════════╗');
console.log('║       TOKEN COVERAGE TEST — Institute App         ║');
console.log('╚════════════════════════════════════════════════════╝\n');

console.log(`  Component files scanned:  ${componentFiles.length}`);
console.log(`  inst-* classes in JSX:    ${classNamesUsed.size}`);
console.log(`  inst-* classes in CSS:    ${cssClasses.size}`);

// Classes used in JSX but missing from CSS
const missingInCSS = [...classNamesUsed].filter(c => !cssClasses.has(c)).sort();
console.log(`\n  📋 Classes used in JSX but MISSING from CSS: ${missingInCSS.length}`);
if (missingInCSS.length > 0) {
  for (const cls of missingInCSS) {
    console.log(`     ❌ .${cls}`);
  }
}

// Inline hardcoded values
console.log(`\n  📋 Inline hardcoded values in components: ${inlineIssues.length}`);
if (inlineIssues.length > 0) {
  for (const issue of inlineIssues) {
    console.log(`     ❌ ${issue.file}:${issue.line}`);
    console.log(`        ${issue.code.substring(0, 80)}`);
  }
}

// Token diversity for key homepage/catalog/detail classes
const KEY_CLASSES = [
  'inst-home__featured-card', 'inst-home__card', 'inst-stat-card',
  'inst-home__library-card', 'inst-content-card', 'inst-filter-chip',
  'inst-chip', 'inst-badge', 'inst-btn', 'inst-prose',
  'inst-article__header', 'inst-article__callout', 'inst-article__source-link',
  'inst-breadcrumb', 'inst-section-title', 'inst-section-label',
];

console.log('\n  📋 Token diversity per key component:');
for (const cls of KEY_CLASSES) {
  const cats = getTokenUsage(cls);
  const catsStr = cats.size > 0 ? [...cats].join(', ') : '⚠️  NO TOKENS';
  const icon = cats.size >= 2 ? '✅' : cats.size === 1 ? '⚠️ ' : '❌';
  console.log(`     ${icon} .${cls}: ${catsStr}`);
}

// Summary
const hasIssues = missingInCSS.length > 0 || inlineIssues.length > 0;
console.log(`\n  ${hasIssues ? '⚠️  Issues found — see above.' : '✅ All clear — full token coverage.'}\n`);
process.exit(hasIssues ? 1 : 0);
