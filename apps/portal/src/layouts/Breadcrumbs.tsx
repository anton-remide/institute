import { useLocation } from 'react-router-dom';
import { Breadcrumb } from '@remide/ui';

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

/** Country report pages use in-page doc navigation only (avoids duplicating trail + period + title). */
const JURISDICTION_REPORT_PATH = /^\/data\/jurisdictions\/[^/]+\/reports\/[^/]+$/i;

export default function Breadcrumbs() {
  const { pathname } = useLocation();

  if (pathname === '/') return null;

  if (JURISDICTION_REPORT_PATH.test(pathname)) return null;

  const segments = pathname.split('/').filter(Boolean);
  const crumbs = [
    { label: 'Home', to: '/' },
    ...segments.map((seg, i) => {
      const path = '/' + segments.slice(0, i + 1).join('/');
      const label = ROUTE_LABELS[seg] || decodeURIComponent(seg);
      const isLast = i === segments.length - 1;
      return { label, to: isLast ? undefined : path };
    }),
  ];

  return <Breadcrumb crumbs={crumbs} />;
}
