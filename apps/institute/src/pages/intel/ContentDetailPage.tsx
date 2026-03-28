import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getContentBySlug, getRelatedContent } from '../../data/contentLoader';
import type { InstituteContent, ResearchContent } from '../../types/content';
import { useActiveHeadingId } from '../../hooks/useActiveHeadingId';
import { extractHeadingToc } from '../../lib/headingToc';
import { renderArticleHtml } from '../../lib/renderArticleHtml';

export type ContentDetailKind = 'research' | 'perspective' | 'explains';

export type ContentDetailPageProps = {
  kind: ContentDetailKind;
};

const KIND_LABELS: Record<ContentDetailKind, string> = {
  research: 'Research',
  perspective: 'Perspective',
  explains: 'Explains',
};

const kindRoute: Record<string, string> = {
  research: 'research',
  perspective: 'perspectives',
  explains: 'explains',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

const TOC_CLOSE_MS = 240;
const TOC_MEDIA = '(min-width: 901px)';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const fn = () => setMatches(mq.matches);
    fn();
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, [query]);
  return matches;
}

type OutlineNavProps = {
  headings: Array<{ id: string; level: number; text: string }>;
  onNavigate?: () => void;
  className?: string;
  id?: string;
};

function TocDockMinimap({
  headings,
  activeId,
}: {
  headings: Array<{ id: string; level: number; text: string }>;
  activeId: string | null;
}) {
  return (
    <nav className="inst-toc-dock__edge" aria-label="Article sections">
      <ul className="inst-toc-dock__ticks">
        {headings.map((h) => (
          <li key={h.id} className="inst-toc-dock__tick-item">
            <a
              href={`#${h.id}`}
              className={`inst-toc-dock__tick${activeId === h.id ? ' is-active' : ''}`}
              data-level={h.level}
              title={h.text}
              aria-label={h.text}
              aria-current={activeId === h.id ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(h.id);
                if (!el) return;
                const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
                window.history.replaceState(null, '', `#${h.id}`);
              }}
            >
              <span className="inst-toc-dock__tick-line" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ArticleOutlineNav({ headings, onNavigate, className, id }: OutlineNavProps) {
  return (
    <nav className={className} id={id} aria-label="On this page">
      <p className="inst-article__toc-label">On this page</p>
      <ol className="inst-article__toc-list">
        {headings.map((h) => (
          <li key={h.id} data-level={h.level}>
            <a
              href={`#${h.id}`}
              onClick={() => onNavigate?.()}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function ContentDetailPage({ kind }: ContentDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();

  const { data: content, loading } = useQuery(
    () => slug ? getContentBySlug(slug) : Promise.resolve(null),
    [slug],
  );

  const { data: related } = useQuery(
    () => content ? getRelatedContent(content) : Promise.resolve([]),
    [content?.id],
  );

  const headings = useMemo(() => {
    if (!content?.body) return [];
    return extractHeadingToc(content.body);
  }, [content?.body]);

  const showOutline =
    !!content && content.format === 'long-form' && headings.length > 2;
  const headingIdsForSpy = showOutline ? headings.map((h) => h.id) : [];
  const activeHeadingId = useActiveHeadingId(headingIdsForSpy);

  const isDesktop = useMediaQuery(TOC_MEDIA);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelOutlineClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleOutlineClose = useCallback(() => {
    cancelOutlineClose();
    closeTimer.current = setTimeout(() => setOutlineOpen(false), TOC_CLOSE_MS);
  }, [cancelOutlineClose]);

  const openOutline = useCallback(() => {
    cancelOutlineClose();
    setOutlineOpen(true);
  }, [cancelOutlineClose]);

  useEffect(() => {
    if (!outlineOpen || isDesktop) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [outlineOpen, isDesktop]);

  useEffect(() => {
    if (!outlineOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOutlineOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [outlineOpen]);

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="inst-page inst-article">
        <div className="inst-article__skeleton">
          <div className="inst-skeleton-block inst-skeleton-block--narrow" />
          <div className="inst-skeleton-block inst-skeleton-block--wide" style={{ height: 40 }} />
          <div className="inst-skeleton-block" />
          <div className="inst-skeleton-block" style={{ height: 200, marginTop: 'var(--space-8)' }} />
        </div>
      </div>
    );
  }

  /* ── 404 ── */
  if (!content) {
    return (
      <div className="inst-page inst-article">
        <div className="inst-empty-state">
          <h1>Content not found</h1>
          <p>No published article at <code>/{kindRoute[kind]}/{slug}</code></p>
          <Link to={`/${kindRoute[kind]}`} className="inst-btn inst-btn--secondary">← Back to {KIND_LABELS[kind]}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="inst-page inst-article">
      {/* ── Breadcrumb (= st-breadcrumb) ── */}
      <nav className="inst-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span className="inst-breadcrumb__sep">/</span>
        <Link to={`/${kindRoute[kind]}`}>{KIND_LABELS[kind]}</Link>
        <span className="inst-breadcrumb__sep">/</span>
        <span className="inst-breadcrumb__current">{content.title}</span>
      </nav>

      <div className={showOutline ? 'inst-article__layout inst-article__layout--longform' : undefined}>
        {/* ── Outline: desktop = hover strip on right; mobile = FAB + sheet ── */}
        {showOutline && isDesktop && (
          <div
            className="inst-toc-dock"
            onMouseEnter={openOutline}
            onMouseLeave={scheduleOutlineClose}
            aria-label="Page outline"
            title="On this page — hover to open"
          >
            <TocDockMinimap headings={headings} activeId={activeHeadingId} />
            <ArticleOutlineNav
              headings={headings}
              className={`inst-article__toc inst-toc-dock__panel${outlineOpen ? ' is-open' : ''}`}
            />
          </div>
        )}
        {showOutline && !isDesktop && (
          <>
            <button
              type="button"
              className="inst-toc-fab"
              aria-expanded={outlineOpen}
              aria-controls="inst-article-outline-panel"
              onClick={() => setOutlineOpen((o) => !o)}
            >
              On this page
            </button>
            {outlineOpen && (
              <button
                type="button"
                className="inst-toc-sheet__backdrop"
                aria-label="Close outline"
                onClick={() => setOutlineOpen(false)}
              />
            )}
            <div
              id="inst-article-outline-panel"
              className={`inst-toc-sheet${outlineOpen ? ' is-open' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-label="On this page"
              aria-hidden={!outlineOpen}
            >
              <div className="inst-toc-sheet__header">
                <span className="inst-toc-sheet__title">On this page</span>
                <button
                  type="button"
                  className="inst-toc-sheet__close"
                  aria-label="Close"
                  onClick={() => setOutlineOpen(false)}
                >
                  ×
                </button>
              </div>
              <ArticleOutlineNav
                headings={headings}
                onNavigate={() => setOutlineOpen(false)}
                className="inst-article__toc inst-toc-sheet__nav"
              />
            </div>
          </>
        )}

        <article className="inst-article__main">
          {/* ── Header ── */}
          <header className="inst-article__header">
            <div className="inst-article__badges">
              <span className="inst-badge inst-badge--neutral">{KIND_LABELS[kind]}</span>
              {content.featured && <span className="inst-badge inst-badge--accent">Featured</span>}
            </div>
            <h1 className="inst-article__title">{content.title}</h1>
            {content.subtitle && <p className="inst-article__subtitle">{content.subtitle}</p>}
            <div className="inst-article__byline">
              <span className="inst-article__author">{content.author.name}</span>
              <span className="inst-article__byline-sep">·</span>
              <time dateTime={content.publishedAt}>{formatDate(content.publishedAt)}</time>
              {content.estimatedReadTime > 0 && (
                <>
                  <span className="inst-article__byline-sep">·</span>
                  <span>{content.estimatedReadTime} min read</span>
                </>
              )}
              {content.sources.length > 0 && (
                <>
                  <span className="inst-article__byline-sep">·</span>
                  <span>{content.sources.length} sources</span>
                </>
              )}
            </div>
            {content.kind === 'research' && (
              (content as ResearchContent).dataAsOf || (content.jurisdictions?.length ?? 0) > 0
            ) && (
              <div className="inst-article__research-meta" aria-label="Research metadata">
                {(content as ResearchContent).dataAsOf && (
                  <span className="inst-article__data-asof">
                    Data as of {(content as ResearchContent).dataAsOf}
                  </span>
                )}
                {(content.jurisdictions?.length ?? 0) > 0 && (
                  <div className="inst-article__jurisdictions">
                    {content.jurisdictions!.map((code) => (
                      <span key={code} className="inst-badge inst-badge--neutral">{code}</span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </header>

          {/* ── Key Findings callout (research only) ── */}
          {content.kind === 'research' && (content as ResearchContent).keyFindings?.length > 0 && (
            <div className="inst-article__callout">
              <p className="inst-article__callout-label">Key findings</p>
              <ul className="inst-article__callout-list">
                {(content as ResearchContent).keyFindings.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
          )}

          {/* ── Body (= st-prose) ── */}
          <div
            className="inst-prose"
            role="region"
            aria-label="Article body"
            dangerouslySetInnerHTML={{ __html: renderArticleHtml(content.body) }}
          />

          {/* ── Tags ── */}
          {content.tags.length > 0 && (
            <section className="inst-article__section">
              <h2 className="inst-article__section-heading">Tags</h2>
              <div className="inst-chip-group">
                {content.tags.map((t) => (
                  <Link key={t} to={`/search?tag=${t}`} className="inst-chip inst-chip--link">{t}</Link>
                ))}
              </div>
            </section>
          )}

          {/* ── Sources (= st-related-link list style) ── */}
          {content.sources.length > 0 && (
            <section className="inst-article__section">
              <h2 className="inst-article__section-heading">Sources</h2>
              <div className="inst-article__sources">
                {content.sources.map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    className="inst-article__source-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="inst-article__source-name">{s.name}</span>
                    <span className="inst-article__source-arrow">→</span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* ── Related content ── */}
          {(related ?? []).length > 0 && (
            <section className="inst-article__section">
              <h2 className="inst-article__section-heading">Related content</h2>
              <div className="inst-article__related">
                {(related ?? []).map((r: InstituteContent) => (
                  <Link key={r.id} to={`/${kindRoute[r.kind]}/${r.slug}`} className="inst-article__related-link">
                    <span className="inst-badge inst-badge--neutral" style={{ fontSize: 'var(--type-nano)' }}>{r.kind}</span>
                    <span>{r.title}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
