#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$REPO_ROOT/remide/src"
DST="$REPO_ROOT/../remide-ui/src"

echo "Syncing @remide/ui from remide/src..."

# ── CSS: split app.css into tokens + components ──
python3 -c "
src = '$SRC/styles/app.css'
with open(src) as f:
    lines = f.readlines()

# Find end of density block (last line of tokens)
split = 0
for i, line in enumerate(lines):
    if line.strip().startswith('/* =') and 'Base Reset' in line:
        split = i
        break

with open('$DST/styles/tokens.css', 'w') as f:
    f.writelines(lines[:split])

with open('$DST/styles/components.css', 'w') as f:
    f.write('/* @remide/ui — Component Styles */\n')
    f.write('/* Requires tokens.css to be loaded first */\n\n')
    f.writelines(lines[split:])

print(f'  tokens.css:     {split} lines')
print(f'  components.css: {len(lines) - split + 3} lines')
"

# ── Components: copy .tsx/.ts files (exclude app-specific) ──
EXCLUDE="PaywallGate.tsx FloatingPaywallCTA.tsx HeroWorldMapCanvas.tsx"

copied=0
for f in "$SRC/components/ui/"*.tsx "$SRC/components/ui/"*.ts; do
  [ -f "$f" ] || continue
  base=$(basename "$f")
  skip=false
  for ex in $EXCLUDE; do
    [ "$base" = "$ex" ] && skip=true
  done
  $skip && continue
  cp "$f" "$DST/components/$base"
  copied=$((copied + 1))
done
echo "  Components:     $copied files"

# ── Fix internal imports ──
if [[ "$(uname)" == "Darwin" ]]; then
  SED_I=(sed -i '')
else
  SED_I=(sed -i)
fi

"${SED_I[@]}" "s|from '../../context/ThemeProvider'|from '../providers/ThemeProvider'|g" "$DST/components/MermaidDiagram.tsx" 2>/dev/null || true
"${SED_I[@]}" "s|from '../../types'|from '../types'|g" "$DST/components/DataTable.tsx" "$DST/components/ColumnHeaderFilter.tsx" 2>/dev/null || true
"${SED_I[@]}" "s|from '../../constants/breakpoints'|from '../constants/breakpoints'|g" "$DST/components/ColumnHeaderFilter.tsx" 2>/dev/null || true

# ── Supporting files ──
cp "$SRC/context/ThemeProvider.tsx" "$DST/providers/ThemeProvider.tsx"
cp "$SRC/constants/breakpoints.ts" "$DST/constants/breakpoints.ts"

echo "  ThemeProvider + breakpoints: synced"
echo "Done! Run 'pnpm dev:portal' to see changes."
