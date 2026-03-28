/**
 * Renders Institute article bodies: Mintlify-style blocks + `<aside>` (Notion) + GFM (tables).
 * Uses `marked` for full-document and aside-inner parsing.
 */
import { marked } from 'marked';
import { injectHeadingIds } from './headingToc';

marked.setOptions({
  gfm: true,
  breaks: false,
});

function renderAccordionGroup(block: string): string {
  const items: string[] = [];
  const re = /<Accordion\s+title="([^"]+)"(\s+defaultOpen)?>([\s\S]*?)<\/Accordion>/g;
  let m;
  while ((m = re.exec(block)) !== null) {
    const title = m[1];
    const isOpen = !!m[2];
    const innerMd = m[3].trim();
    const innerHtml = marked.parse(innerMd) as string;
    items.push(
      `<details class="inst-accordion"${isOpen ? ' open' : ''}>` +
        `<summary>${escapeHtmlPlain(title)}</summary>` +
        `<div class="inst-accordion__body">${innerHtml}</div>` +
        `</details>`,
    );
  }
  return `<div class="inst-accordion-group">${items.join('')}</div>`;
}

function escapeHtmlPlain(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHighlight(block: string, variant: string): string {
  const innerHtml = marked.parse(block.trim()) as string;
  return `<div class="inst-highlight inst-highlight--${escapeHtmlPlain(variant)}">${innerHtml}</div>`;
}

/** Aside inner = markdown (headings, tables, lists) */
function preprocessAsides(markdown: string): string {
  return markdown.replace(/<aside\b[^>]*>([\s\S]*?)<\/aside>/gi, (_, inner: string) => {
    const html = marked.parse(inner.trim()) as string;
    return `<aside class="inst-prose-aside">${html}</aside>`;
  });
}

const BIG_STAT_DIRECTIVE =
  'inst-big-number|big-stat|inst-big-stat';

/**
 * Hero stats (e.g. $120B, 34.2%) — **not** headings, so they never appear in the outline / TOC.
 * Use in markdown (any of these openers — equivalent):
 * :::inst-big-number  /  :::big-stat  /  :::inst-big-stat
 *
 * $120B
 * **Caption line (markdown OK)**
 * :::
 */
function preprocessInstBigNumber(markdown: string): string {
  const re = new RegExp(
    `:::(${BIG_STAT_DIRECTIVE})\\s*\\r?\\n([\\s\\S]*?)\\r?\\n\\s*:::\\s*(?=\\r?\\n|$)`,
    'g',
  );
  return markdown.replace(re, (_, _name: string, inner: string) => {
    const trimmed = inner.trim();
    const nl = trimmed.indexOf('\n');
    const value = nl === -1 ? trimmed : trimmed.slice(0, nl).trim();
    const captionMd = nl === -1 ? '' : trimmed.slice(nl + 1).trim();
    const captionHtml = captionMd ? (marked.parse(captionMd) as string) : '';
    return (
      `<div class="inst-big-stat inst-prose-big-number">` +
      `<p class="inst-prose-big-number__value inst-big-stat__value">${escapeHtmlPlain(value)}</p>` +
      (captionHtml
        ? `<div class="inst-prose-big-number__caption inst-big-stat__caption">${captionHtml}</div>`
        : '') +
      `</div>`
    );
  });
}

function preprocessChecklists(markdown: string): string {
  return markdown.replace(/(^✓\s+.+$(?:\n|$))+/gm, (block) => {
    const items = block
      .trim()
      .split('\n')
      .map((line) => `<li>${line.replace(/^✓\s+/, '')}</li>`)
      .join('');
    return `<ul class="inst-checklist">${items}</ul>`;
  });
}

/**
 * Mintlify / custom blocks → HTML fragments, then `marked` parses the full string.
 */
export function renderArticleHtml(body: string): string {
  let processed = body;

  processed = processed.replace(/<AccordionGroup>([\s\S]*?)<\/AccordionGroup>/g, (_m, inner) =>
    renderAccordionGroup(inner),
  );

  processed = processed.replace(
    /<Accordion\s+title="([^"]+)"(\s+defaultOpen)?>([\s\S]*?)<\/Accordion>/g,
    (_m, title, isOpen, inner) => {
      const innerHtml = marked.parse((inner as string).trim()) as string;
      return (
        `<div class="inst-accordion-group"><details class="inst-accordion"${isOpen ? ' open' : ''}>` +
        `<summary>${escapeHtmlPlain(title as string)}</summary>` +
        `<div class="inst-accordion__body">${innerHtml}</div>` +
        `</details></div>`
      );
    },
  );

  processed = processed.replace(/:::highlight\s+(\w+)\n([\s\S]*?):::/g, (_m, variant, inner) =>
    renderHighlight(inner as string, variant as string),
  );

  processed = preprocessChecklists(processed);
  processed = processed.replace(/<br\s*\/?>/g, '<br/>');

  /* Stat heroes — before asides so aside inner can mix HTML + markdown */
  processed = preprocessInstBigNumber(processed);

  processed = preprocessAsides(processed);

  let html = marked.parse(processed) as string;

  /* Scroll + DS class on GFM tables (= st-table-scroll + st-table) */
  html = html.replace(/<table>/g, '<div class="inst-table-scroll"><table class="inst-data-table">');
  html = html.replace(/<\/table>/g, '</table></div>');

  /* External links open in new tab */
  html = html.replace(
    /<a href="(https?:\/\/[^"]+)">/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer">',
  );

  html = injectHeadingIds(html, body);
  return html;
}
