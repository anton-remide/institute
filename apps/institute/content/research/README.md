# Research bodies (source files)

- `africa-120b-notion.md` — full Notion export for **Africa's $120 Billion Dollar Crisis** (published to Supabase via `scripts/publish-africa-notion-report.mjs`).

To update the live article, edit the `.md` file and run:

```bash
cd apps/institute && node scripts/publish-africa-notion-report.mjs
```

## Hero stats (not in the table of contents)

Large headline numbers (e.g. `$120B`, `34.2%`) must **not** use `#` headings, or they appear in the outline. Use a **directive block** (any opener — equivalent):

```markdown
:::big-stat
$120B

**Short caption line (markdown OK)**
:::
```

Also valid: `:::inst-big-number` or `:::inst-big-stat`.

Rendered as **`.inst-big-stat`** / `.inst-prose-big-number` (semantic `<div>`, not `<h1>`–`<h3>`), so they never appear in the TOC.

After editing, republish so Supabase isn’t serving an older body that still used `#` for stats.
