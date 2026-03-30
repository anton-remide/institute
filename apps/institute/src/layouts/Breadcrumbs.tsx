import { Link, useLocation } from 'react-router-dom';

const ROUTE_LABELS: Record<string, string> = {
  research: 'Research',
  perspectives: 'Perspectives',
  explains: 'Explains',
  library: 'Library',
  archive: 'Archive',
  data: 'Data',
  entities: 'Entities',
  jurisdictions: 'Jurisdictions',
  reports: 'Reports',
  stablecoins: 'Stablecoins',
  cbdcs: 'CBDCs',
  issuers: 'Issuers',
  map: 'World Map',
  remide: 'RemiDe',
  'how-it-works': 'How It Works',
  marketplace: 'Marketplace',
  alternatives: 'Alternatives',
  participants: 'Participants',
  story: 'Story',
  stakeholders: 'Stakeholders',
  faq: 'FAQ',
  contact: 'Contact',
  search: 'Search',
  login: 'Login',
  signup: 'Sign Up',
};

/** Report detail: in-page doc trail only (avoids duplicating jurisdiction + slug in the shell). */
const JURISDICTION_REPORT_PATH = /^\/data\/jurisdictions\/[^/]+\/reports\/[^/]+$/i;

export default function Breadcrumbs() {
  const { pathname } = useLocation();

  if (pathname === '/') return null;

  if (JURISDICTION_REPORT_PATH.test(pathname)) return null;

  const segments = pathname.split('/').filter(Boolean);
  const crumbs = segments.map((seg, i) => {
    const path = '/' + segments.slice(0, i + 1).join('/');
    const label = ROUTE_LABELS[seg] || decodeURIComponent(seg);
    const isLast = i === segments.length - 1;
    return { path, label, isLast };
  });

  return (
    <nav className="inst-breadcrumbs" aria-label="Breadcrumb">
      <Link to="/" className="inst-breadcrumbs__link">Home</Link>
      {crumbs.map(({ path, label, isLast }) => (
        <span key={path}>
          <span className="inst-breadcrumbs__sep">/</span>
          {isLast ? (
            <span className="inst-breadcrumbs__current">{label}</span>
          ) : (
            <Link to={path} className="inst-breadcrumbs__link">{label}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
