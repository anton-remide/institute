import GithubSlugger from 'github-slugger';

/** Strip common inline markdown for slugging (headings may contain ** or [text](url)) */
export function stripHeadingForSlug(line: string): string {
  return line
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

/** Remove `:::inst-big-number` / `:::big-stat` blocks (hero stats are not outline entries) */
export function stripInstBigNumberBlocks(body: string): string {
  return body.replace(
    new RegExp(
      `(?::::inst-big-number|:::big-stat|:::inst-big-stat)\\s*\\r?\\n[\\s\\S]*?\\r?\\n\\s*:::\\s*`,
      'g',
    ),
    '',
  );
}

/** Headings that look like hero stats (legacy `# $120B`) — exclude from outline */
function looksLikeHeroStatHeading(text: string): boolean {
  const t = stripHeadingForSlug(text).trim();
  if (!t) return true;
  if (/^[$€£]\s*[\d,.]+[–-]?[\d,.]*\s*[BMTK]?$/i.test(t)) return true;
  if (/^\d+([.,]\d+)?%$/.test(t)) return true;
  if (/^\$\s*[\d,.]+[BMTK%]?$/i.test(t)) return true;
  return false;
}

/** Remove Notion-style `<aside>` blocks so TOC reflects main article outline only */
export function stripMarkdownAsides(body: string): string {
  return body.replace(/<aside\b[^>]*>[\s\S]*?<\/aside>/gi, '');
}

function isBreadcrumbHeading(text: string): boolean {
  const t = text.trim();
  return /^←\s*Back\s+to/i.test(t) || /^\[←\s*Back/i.test(t) || /^←\s*Back/i.test(t);
}

/**
 * Outline / TOC: all `#`–`###` lines except breadcrumb, after removing `:::inst-big-number` blocks.
 * `<aside>` sections stay in scope so section titles (e.g. `### THE SCARCITY FLYWHEEL`) appear in the outline;
 * hero stats must use `:::inst-big-number`, not `#`, so they never appear here.
 */
export function extractHeadingToc(body: string): Array<{ level: number; text: string; id: string }> {
  const slugger = new GithubSlugger();
  const scope = stripInstBigNumberBlocks(body);
  const re = /^#{1,3}\s+(.+)$/gm;
  const out: Array<{ level: number; text: string; id: string }> = [];
  let m;
  while ((m = re.exec(scope)) !== null) {
    const level = m[0].match(/^#+/)![0].length;
    const raw = m[1].trim();
    const text = stripHeadingForSlug(raw);
    if (!text || isBreadcrumbHeading(text) || looksLikeHeroStatHeading(text)) continue;
    out.push({ level, text, id: slugger.slug(text) });
  }
  return out;
}

function normHeading(s: string): string {
  return s.replace(/\s+/g, ' ').trim().toLowerCase();
}

/**
 * Inject id="" into <h1>–<h3> that match extractHeadingToc order (including inside `<aside>`).
 * Headings not in the TOC list (e.g. stray markup) keep unchanged.
 */
export function injectHeadingIds(html: string, body: string): string {
  const toc = extractHeadingToc(body);
  let ti = 0;

  return html.replace(/<h([1-3])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi, (match, level: string, attrs: string | undefined, inner: string) => {
    if (attrs && String(attrs).includes('id=')) return match;
    if (ti >= toc.length) return match;
    const plain = stripHeadingForSlug(inner.replace(/<[^>]+>/g, ' '));
    if (!plain) return match;
    if (normHeading(plain) !== normHeading(toc[ti].text)) return match;
    const id = toc[ti].id;
    ti++;
    const a = attrs ?? '';
    return `<h${level} id="${id}"${a}>${inner}</h${level}>`;
  });
}
