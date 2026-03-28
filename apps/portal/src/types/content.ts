export interface Source {
  name: string;
  url: string;
}

export interface AuthorRef {
  name: string;
  slug?: string;
  avatar?: string;
}

export const BRAND_AUTHOR: AuthorRef = {
  name: 'RemiDe',
  slug: 'remide',
};

export interface ContentBase {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  body: string;
  sources: Source[];
  author: AuthorRef;
  tags: string[];
  jurisdictions?: string[];
  entities?: string[];
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  format: 'standard' | 'long-form';
  canonicalUrl: string;
  substackUrl?: string;
  ogImage: string;
  estimatedReadTime: number;
}

export interface ResearchContent extends ContentBase {
  kind: 'research';
  dataAsOf: string;
  reviewDate: string;
  keyFindings: string[];
  methodology?: string;
}

export interface PerspectiveContent extends ContentBase {
  kind: 'perspective';
  actionItems?: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[];
}

export interface ExplainsContent extends ContentBase {
  kind: 'explains';
  definitionOf: string;
  relatedExplains?: string[];
  prerequisites?: string[];
}

export type InstituteContent = ResearchContent | PerspectiveContent | ExplainsContent;
export type ContentKind = InstituteContent['kind'];

export interface LibraryItem {
  id: string;
  slug: string;
  title: string;
  organization: string;
  externalUrl: string;
  curatorNote: string;
  keyFindings: string[];
  tags: string[];
  jurisdictions: string[];
  entities: string[];
  relatedSlugs: string[];
  publishedAt: string;
}

// ── Country Monthly Reports ──

export interface CountryReport {
  id: string;
  jurisdictionCode: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  highlights: string[];
  periodStart: string;
  periodEnd: string;
  sources: Source[];
  tags: string[];
  publishedAt: string;
  status: 'draft' | 'published' | 'archived';
  metadata: Record<string, unknown>;
}

export const STARTER_TAGS = [
  'travel-rule',
  'cross-border-payments',
  'stablecoin-regulation',
  'correspondent-banking',
  'emerging-markets',
  'vasp-licensing',
  'compliance',
  'cbdc',
  'africa',
  'southeast-asia',
] as const;
