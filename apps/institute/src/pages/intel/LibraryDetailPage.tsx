import { Link, useParams } from 'react-router-dom';
import { useQuery } from '../../hooks/useQuery';
import { getLibraryItemBySlug } from '../../data/contentLoader';

export default function LibraryDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: item, loading } = useQuery(
    () => slug ? getLibraryItemBySlug(slug) : Promise.resolve(null),
    [slug],
  );

  if (loading) {
    return <div className="inst-page"><div className="inst-loading-skeleton"><div className="inst-skeleton-block" /><div className="inst-skeleton-block inst-skeleton-block--wide" /><div className="inst-skeleton-block inst-skeleton-block--narrow" /></div></div>;
  }

  if (!item) {
    return (
      <div className="inst-page inst-not-found">
        <div className="inst-not-found-inner">
          <h1>Library item not found</h1>
          <p>No item at <code>/library/{slug}</code></p>
          <Link to="/library" className="inst-btn inst-btn--secondary">← Back to Library</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="inst-page inst-library-detail">
      <article className="inst-detail-article">
        {/* Hero header */}
        <header className="inst-detail-hero">
          <div className="inst-detail-hero-badges">
            <span className="inst-badge inst-badge--neutral">Library</span>
            <span className="inst-badge inst-badge--accent">{item.organization}</span>
          </div>
          <h1 className="inst-detail-title">{item.title}</h1>
          <a
            href={item.externalUrl}
            className="inst-btn inst-btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open original report →
          </a>
        </header>

        {/* Curator note card */}
        <section className="inst-detail-card">
          <div className="inst-detail-card-label">Curator note</div>
          <p className="inst-detail-card-body">{item.curatorNote}</p>
        </section>

        {/* Key findings */}
        {item.keyFindings.length > 0 && (
          <section className="inst-detail-card">
            <div className="inst-detail-card-label">Key findings</div>
            <ul className="inst-detail-findings">
              {item.keyFindings.map((finding, i) => (
                <li key={i}>{finding}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Info grid */}
        <section className="inst-detail-info-card">
          <div className="inst-info-row">
            <span className="inst-info-label">Organization</span>
            <span className="inst-info-value">{item.organization}</span>
          </div>
          <div className="inst-info-row">
            <span className="inst-info-label">Source</span>
            <span className="inst-info-value">
              <a href={item.externalUrl} target="_blank" rel="noopener noreferrer">
                {new URL(item.externalUrl).hostname.replace('www.', '')}
              </a>
            </span>
          </div>
          {item.tags.length > 0 && (
            <div className="inst-info-row">
              <span className="inst-info-label">Tags</span>
              <span className="inst-info-value">
                <div className="inst-badge-group">
                  {item.tags.map((t) => (
                    <Link key={t} to={`/search?tag=${t}`} className="inst-badge inst-badge--info">{t}</Link>
                  ))}
                </div>
              </span>
            </div>
          )}
          {item.jurisdictions.length > 0 && (
            <div className="inst-info-row">
              <span className="inst-info-label">Jurisdictions</span>
              <span className="inst-info-value">
                <div className="inst-badge-group">
                  {item.jurisdictions.map((code) => (
                    <Link key={code} to={`/data/jurisdictions/${code}`} className="inst-badge inst-badge--success">{code}</Link>
                  ))}
                </div>
              </span>
            </div>
          )}
        </section>

        {/* Back nav */}
        <nav className="inst-detail-back">
          <Link to="/library" className="inst-btn inst-btn--secondary">← All Library Items</Link>
        </nav>
      </article>
    </div>
  );
}
