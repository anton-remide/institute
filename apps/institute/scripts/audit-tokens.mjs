#!/usr/bin/env node
/**
 * Token Binding Audit
 *
 * Scans institute.css for hardcoded values that should reference DS tokens.
 * Run:  node scripts/audit-tokens.mjs
 *
 * Exit 1 if violations found (suitable for CI).
 */

import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CSS_PATH = resolve(__dirname, '../src/styles/institute.css');

const css = readFileSync(CSS_PATH, 'utf-8');
const lines = css.split('\n');

const TOKEN_SECTION_END = 110;

const FONT_SIZE_RE = /font-size:\s*([\d.]+)(px|rem|em)/;
const COLOR_HEX_RE = /(^|[^-])#([0-9a-fA-F]{3,8})\b/;
const COLOR_RGB_RE = /(?<!--)rgba?\(\s*\d/;
const BG_COLOR_RE = /background(?:-color)?:\s*#/;
const BORDER_COLOR_HEX_RE = /border(?:-color)?:.*#[0-9a-fA-F]/;

const ALLOWLIST_PATTERNS = [
  /^\/\*/,        // comments
  /^\s*\*/,       // multi-line comment continuation
  /--[\w-]+:/,    // CSS custom property definitions
  /content:/,     // content strings
  /mask-image/,   // SVG masks
  /data:/,        // data URIs
  /url\(/,        // url() references
  /0\.9em/,       // relative code font-size (acceptable)
  /color-mix/,    // color-mix() is token-bound
  /@keyframes/,   // keyframe definitions
  /animation/,    // animation values
];

function isTokenDefinition(line) {
  return line.match(/^\s*--[\w-]+\s*:/);
}

function isInTokenBlock(lineNum) {
  return lineNum <= TOKEN_SECTION_END;
}

function isAllowed(line) {
  return ALLOWLIST_PATTERNS.some(re => re.test(line.trim()));
}

const violations = [];

for (let i = 0; i < lines.length; i++) {
  const lineNum = i + 1;
  const line = lines[i];
  const trimmed = line.trim();

  if (isInTokenBlock(lineNum)) continue;
  if (isTokenDefinition(line)) continue;
  if (isAllowed(line)) continue;
  if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) continue;

  // Check hardcoded font-size
  const fontMatch = trimmed.match(FONT_SIZE_RE);
  if (fontMatch) {
    const val = parseFloat(fontMatch[1]);
    const unit = fontMatch[2];
    // Allow 0 and very small relative values
    if (unit !== 'em' && val > 0) {
      violations.push({
        line: lineNum,
        type: 'FONT_SIZE',
        value: `${val}${unit}`,
        code: trimmed,
        fix: 'Use --type-* token (e.g., var(--type-body), var(--type-caption))',
      });
    }
  }

  // Check hardcoded hex colors in property values (not in custom prop definitions)
  if (COLOR_HEX_RE.test(trimmed) && !isTokenDefinition(line)) {
    // Exclude #fff in box-shadow inset (acceptable browser pattern)
    if (!/box-shadow.*#fff/i.test(trimmed) && !/inset/.test(trimmed)) {
      violations.push({
        line: lineNum,
        type: 'HARDCODED_COLOR',
        value: trimmed.match(/#[0-9a-fA-F]{3,8}/)?.[0],
        code: trimmed,
        fix: 'Use --color-* token (e.g., var(--color-accent), var(--color-surface))',
      });
    }
  }

  // Check rgba() in property values (outside custom prop definitions)
  if (COLOR_RGB_RE.test(trimmed) && !isTokenDefinition(line)) {
    // Allow rgba in box-shadow and overlay (these are structural, token shadows handle most)
    if (!/box-shadow/.test(trimmed) && !/backdrop/.test(trimmed) && !/overlay/.test(trimmed)) {
      if (!/background:\s*rgba\(28/.test(trimmed)) { // overlay bg
        violations.push({
          line: lineNum,
          type: 'HARDCODED_RGBA',
          value: trimmed.match(/rgba?\([^)]+\)/)?.[0],
          code: trimmed,
          fix: 'Use --color-* or --shadow-* token',
        });
      }
    }
  }
}

// Summary
console.log('\n╔════════════════════════════════════════════════════╗');
console.log('║        TOKEN BINDING AUDIT — institute.css        ║');
console.log('╚════════════════════════════════════════════════════╝\n');

// Stats
const totalRules = css.match(/\{[^}]+\}/g)?.length ?? 0;
const varUsages = (css.match(/var\(--/g) || []).length;
console.log(`  Total CSS rule blocks:   ${totalRules}`);
console.log(`  var(--token) usages:     ${varUsages}`);
console.log(`  Violations found:        ${violations.length}\n`);

if (violations.length === 0) {
  console.log('  ✅ All values are token-bound. No hardcoded bypasses found.\n');
  process.exit(0);
}

// Group by type
const byType = {};
for (const v of violations) {
  (byType[v.type] ??= []).push(v);
}

for (const [type, items] of Object.entries(byType)) {
  console.log(`  ⚠️  ${type} (${items.length} violations):`);
  for (const v of items) {
    console.log(`     Line ${v.line}: ${v.value}  →  ${v.fix}`);
    console.log(`       ${v.code.substring(0, 80)}`);
  }
  console.log('');
}

console.log(`\n  Total: ${violations.length} hardcoded values should use tokens.`);
console.log('  Fix these before deploying.\n');
process.exit(1);
