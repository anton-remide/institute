function directElements(container: Element): Element[] {
  return Array.from(container.childNodes).filter((n): n is Element => n.nodeType === Node.ELEMENT_NODE);
}

/**
 * Marked often emits a single wrapping <div>. Split logic needs top-level block nodes so <h2> are visible.
 */
function unwrapSplitBlocks(root: Element): Element[] {
  let frontier = directElements(root);
  for (let depth = 0; depth < 12; depth++) {
    if (frontier.length !== 1) break;
    const el = frontier[0];
    const tag = el.tagName;
    if (tag !== 'DIV' && tag !== 'ARTICLE' && tag !== 'SECTION' && tag !== 'MAIN') break;
    const inner = directElements(el);
    if (inner.length === 0) break;
    if (inner.some((c) => c.tagName === 'H2')) {
      frontier = inner;
      break;
    }
    if (inner.length > 1) {
      frontier = inner;
      break;
    }
    frontier = inner;
  }
  return frontier;
}

/**
 * Split rendered markdown HTML into accordion sections at each <h2>.
 * First block before any h2 uses title "Overview" (or a passed default).
 */
export function splitReportHtmlByH2(html: string, firstSectionTitle = 'Overview'): { title: string; html: string }[] {
  if (!html.trim()) return [];
  if (typeof window === 'undefined') {
    return [{ title: 'Full report', html }];
  }

  try {
    const doc = new DOMParser().parseFromString(`<div class="split-root">${html}</div>`, 'text/html');
    const root = doc.querySelector('.split-root');
    if (!root) return [{ title: 'Full report', html }];

    const out: { title: string; html: string }[] = [];
    const acc: Element[] = [];
    let pendingTitle = firstSectionTitle;

    const flush = (title: string) => {
      if (acc.length === 0) return;
      const d = doc.createElement('div');
      acc.forEach((n) => d.appendChild(n.cloneNode(true) as Node));
      const inner = d.innerHTML.trim();
      if (inner) out.push({ title, html: d.innerHTML });
      acc.length = 0;
    };

    const blocks = unwrapSplitBlocks(root);
    for (const el of blocks) {
      if (el.tagName === 'H2') {
        flush(pendingTitle);
        pendingTitle = el.textContent?.trim() || 'Section';
        continue;
      }
      acc.push(el);
    }

    flush(pendingTitle);

    const nonEmpty = out.filter((s) => s.html.trim().length > 0);
    if (nonEmpty.length === 0) return [{ title: 'Full report', html }];
    return nonEmpty;
  } catch {
    return [{ title: 'Full report', html }];
  }
}
