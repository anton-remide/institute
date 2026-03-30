import { useEffect, useState } from 'react';

interface TokenEntry {
  name: string;
  value: string;
  computedValue: string;
  basedOn: string | null;
  isReview: boolean;
  category: string;
}

const INST_TOKENS: Array<{ name: string; raw: string; basedOn: string | null; review: boolean; category: string }> = [
  // Layout
  { name: '--content-max-width', raw: '1200px', basedOn: null, review: false, category: 'Layout' },
  { name: '--article-column-width', raw: '720px', basedOn: null, review: false, category: 'Layout' },
  { name: '--sidebar-width', raw: '240px', basedOn: null, review: false, category: 'Layout' },
  { name: '--sidebar-width-collapsed', raw: '64px', basedOn: null, review: true, category: 'Layout' },
  { name: '--header-height', raw: '56px', basedOn: null, review: false, category: 'Layout' },
  { name: '--inst-header-z', raw: '50', basedOn: null, review: false, category: 'Layout' },
  { name: '--inst-sidebar-z', raw: '200', basedOn: null, review: false, category: 'Layout' },
  { name: '--inst-overlay-z', raw: '190', basedOn: null, review: false, category: 'Layout' },
  // Table density
  { name: '--table-row-height', raw: '44px', basedOn: null, review: true, category: 'Table' },
  { name: '--table-row-compact', raw: '32px', basedOn: null, review: true, category: 'Table' },
  // Status semantics
  { name: '--status-licensed', raw: 'var(--color-success)', basedOn: '--color-success', review: true, category: 'Status' },
  { name: '--status-pending', raw: 'var(--color-warning)', basedOn: '--color-warning', review: true, category: 'Status' },
  { name: '--status-revoked', raw: 'var(--color-danger)', basedOn: '--color-danger', review: true, category: 'Status' },
  { name: '--status-unknown', raw: 'var(--color-neutral)', basedOn: '--color-neutral', review: true, category: 'Status' },
  // Aliases
  { name: '--white', raw: 'var(--color-surface)', basedOn: '--color-surface', review: false, category: 'Alias' },
  { name: '--black', raw: 'var(--color-primary)', basedOn: '--color-primary', review: false, category: 'Alias' },
  { name: '--text', raw: 'var(--color-text-main)', basedOn: '--color-text-main', review: false, category: 'Alias' },
  { name: '--text-muted', raw: 'var(--color-text-secondary)', basedOn: '--color-text-secondary', review: false, category: 'Alias' },
  { name: '--border', raw: 'var(--color-border)', basedOn: '--color-border', review: false, category: 'Alias' },
  { name: '--accent', raw: 'var(--color-accent)', basedOn: '--color-accent', review: false, category: 'Alias' },
  { name: '--bg-light', raw: '#fdfdfc', basedOn: null, review: false, category: 'Alias' },
];

function isColorValue(value: string): boolean {
  return /^(#|rgb|hsl|oklch|color)/.test(value.trim()) ||
    ['transparent', 'currentColor', 'inherit'].includes(value.trim());
}

function ColorSwatch({ color }: { color: string }) {
  if (!isColorValue(color)) return null;
  return (
    <span
      style={{
        display: 'inline-block',
        width: 20,
        height: 20,
        borderRadius: 4,
        backgroundColor: color,
        border: '1px solid rgba(0,0,0,0.1)',
        verticalAlign: 'middle',
        marginRight: 8,
      }}
    />
  );
}

function SpacingPreview({ value }: { value: string }) {
  const px = parseInt(value, 10);
  if (isNaN(px) || px > 200) return null;
  return (
    <span
      style={{
        display: 'inline-block',
        width: Math.min(px, 120),
        height: 8,
        backgroundColor: 'var(--color-accent-subtle)',
        border: '1px solid var(--color-accent)',
        borderRadius: 2,
        verticalAlign: 'middle',
        marginRight: 8,
      }}
    />
  );
}

export default function TokenShowcase() {
  const [entries, setEntries] = useState<TokenEntry[]>([]);

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const resolved = INST_TOKENS.map((t) => ({
      name: t.name,
      value: t.raw,
      computedValue: style.getPropertyValue(t.name).trim(),
      basedOn: t.basedOn,
      isReview: t.review,
      category: t.category,
    }));
    setEntries(resolved);
  }, []);

  const categories = [...new Set(entries.map((e) => e.category))];

  return (
    <div>
      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: 'var(--space-8)' }}>
          <h3>{cat}</h3>
          <table className="inst-article__table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Token</th>
                <th>Value</th>
                <th>Computed</th>
                <th>Based On</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {entries
                .filter((e) => e.category === cat)
                .map((entry) => (
                  <tr key={entry.name} style={entry.isReview ? { backgroundColor: 'var(--color-warning-subtle)' } : undefined}>
                    <td><code>{entry.name}</code></td>
                    <td><code>{entry.value}</code></td>
                    <td>
                      <ColorSwatch color={entry.computedValue} />
                      <SpacingPreview value={entry.computedValue} />
                      <code>{entry.computedValue || '(empty)'}</code>
                    </td>
                    <td>{entry.basedOn ? <code>{entry.basedOn}</code> : '—'}</td>
                    <td>{entry.isReview ? '🔍 REVIEW' : '✓'}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
