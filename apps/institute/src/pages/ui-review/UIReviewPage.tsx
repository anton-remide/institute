import TokenShowcase from './TokenShowcase';

export default function UIReviewPage() {
  return (
    <div className="inst-layout__shell">
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h1>UI Token Review</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
          This page is <strong>dev-only</strong> — it does not ship to production.
          It shows all institute extension tokens for Sasha / Alex to review.
        </p>

        <div
          style={{
            padding: 'var(--space-4)',
            backgroundColor: 'var(--color-info-subtle)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-8)',
            fontSize: 'var(--type-body-sm)',
          }}
        >
          <strong>Workflow:</strong>
          <ol style={{ margin: 'var(--space-2) 0 0', paddingLeft: 'var(--space-6)' }}>
            <li>Institute adds extension tokens to <code>inst-tokens.css</code> with <code>[REVIEW]</code> marker</li>
            <li>Sasha reviews tokens on this page — live values, swatches, references</li>
            <li>Approved tokens get adopted into <code>@remide/ui</code></li>
            <li>We delete the adopted token from <code>inst-tokens.css</code> — zero renaming</li>
          </ol>
        </div>

        <h2>Extension Tokens</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
          Highlighted rows are marked <code>[REVIEW]</code> — pending Sasha's approval.
          All tokens follow Sasha's naming convention: <code>--&#123;category&#125;-&#123;descriptor&#125;</code>.
        </p>

        <TokenShowcase />

        <hr style={{ margin: 'var(--space-8) 0', borderColor: 'var(--color-border)' }} />

        <h2>Layer Cascade</h2>
        <pre style={{
          padding: 'var(--space-4)',
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--type-body-sm)',
          overflow: 'auto',
        }}>
{`@layer remide.tokens      → base design system (Sasha's tokens)
@layer remide.components  → base components (st-* classes)
@layer inst.tokens        → institute extensions (this page shows these)
@layer inst.components    → institute component overrides
@layer inst.pages         → page-specific styles, reset, typography`}
        </pre>
      </div>
    </div>
  );
}
