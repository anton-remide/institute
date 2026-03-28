import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://cydzgjrvcclkigcizddc.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
);

const libraryItems = [
  {
    slug: 'citi-gps-stablecoins-2030',
    title: 'Stablecoins 2030: Web3 to Wall Street',
    organization: 'Citi GPS',
    external_url: 'https://www.citivelocity.com/citigps/stablecoins/',
    curator_note: 'Citi projects $3.7T stablecoin market by 2030. Core thesis: stablecoins are becoming the payment rail for institutional finance, not just crypto. Key data on Treasury holdings by issuers.',
    key_findings: ['$3.7T projected market by 2030', 'Institutional adoption driving growth', 'Treasury holdings by issuers approaching sovereign levels'],
    tags: ['stablecoin-regulation', 'cross-border-payments'],
    jurisdictions: ['US'],
  },
  {
    slug: 'mckinsey-stable-door-opens',
    title: 'The Stable Door Opens',
    organization: 'McKinsey',
    external_url: 'https://www.mckinsey.com/industries/financial-services/our-insights',
    curator_note: 'McKinsey analysis of how stablecoins are entering traditional payment flows. Focus on B2B cross-border settlement and correspondent banking disruption.',
    key_findings: ['Stablecoins entering traditional payment flows', 'B2B cross-border settlement use cases growing', 'Correspondent banking disruption accelerating'],
    tags: ['cross-border-payments', 'correspondent-banking'],
    jurisdictions: [],
  },
  {
    slug: 'bis-annual-2025-monetary-system',
    title: 'Annual Report 2025 — Next-Generation Monetary System',
    organization: 'BIS',
    external_url: 'https://www.bis.org/publ/arpdf/ar2025e.htm',
    curator_note: 'BIS vision for the future monetary system. Chapters on tokenized assets, CBDC interoperability, and the role of stablecoins in the "unified ledger" concept.',
    key_findings: ['Unified ledger concept for tokenized assets', 'CBDC interoperability frameworks', 'Stablecoin integration with central bank infrastructure'],
    tags: ['cbdc', 'stablecoin-regulation'],
    jurisdictions: [],
  },
  {
    slug: 'fatf-recommendation-16-travel-rule',
    title: 'Recommendation 16 — Travel Rule Guidance',
    organization: 'FATF',
    external_url: 'https://www.fatf-gafi.org/en/publications/Fatfrecommendations/R16-updated-guidance.html',
    curator_note: 'The foundational document for crypto travel rule compliance. Defines VASP obligations, threshold amounts, and data requirements for cross-border virtual asset transfers.',
    key_findings: ['VASP-to-VASP transfer requirements', 'Threshold amounts for data sharing', 'Sunrise period considerations'],
    tags: ['travel-rule', 'compliance', 'vasp-licensing'],
    jurisdictions: [],
  },
  {
    slug: 'stanford-law-new-era-stablecoins',
    title: 'A New Era of Stablecoins',
    organization: 'Stanford Law',
    external_url: 'https://law.stanford.edu/publications/',
    curator_note: 'Legal analysis of stablecoin regulatory frameworks across jurisdictions. Comparative study of EU MiCA, US proposed legislation, and Singapore MAS approach.',
    key_findings: ['Comparative regulatory framework analysis', 'MiCA as global template', 'Reserve requirement variations across jurisdictions'],
    tags: ['stablecoin-regulation', 'compliance'],
    jurisdictions: ['US', 'EU', 'SG'],
  },
  {
    slug: 'eu-mica-regulation',
    title: 'MiCA Regulation (2023/1114)',
    organization: 'EU',
    external_url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R1114',
    curator_note: 'The Markets in Crypto-Assets regulation — the world\'s most comprehensive crypto regulatory framework. Defines EMT, ART, and CASP categories.',
    key_findings: ['E-Money Token (EMT) framework', 'Asset-Referenced Token (ART) requirements', 'CASP authorization process'],
    tags: ['stablecoin-regulation', 'vasp-licensing', 'compliance'],
    jurisdictions: ['EU'],
  },
  {
    slug: 'chainalysis-geography-crypto-2024',
    title: 'Geography of Cryptocurrency 2024',
    organization: 'Chainalysis',
    external_url: 'https://www.chainalysis.com/blog/2024-global-crypto-adoption-index/',
    curator_note: 'Annual global adoption index. Key insight: emerging markets lead adoption, with stablecoins as the primary use case in Sub-Saharan Africa and Southeast Asia.',
    key_findings: ['Emerging markets lead crypto adoption', 'Stablecoins as primary use case in Africa/SEA', 'P2P volume concentration in restricted markets'],
    tags: ['emerging-markets', 'africa', 'southeast-asia'],
    jurisdictions: ['NG', 'KE', 'VN', 'PH', 'IN'],
  },
  {
    slug: 'world-bank-remittance-prices',
    title: 'Remittance Prices Worldwide',
    organization: 'World Bank',
    external_url: 'https://remittanceprices.worldbank.org/',
    curator_note: 'Quarterly report on the cost of sending remittances. Global average remains above 6%. Sub-Saharan Africa is the most expensive corridor at ~8%. Stablecoins offer a structural cost advantage.',
    key_findings: ['Global average remittance cost >6%', 'Sub-Saharan Africa ~8% (most expensive)', 'Stablecoin corridors operating at <1%'],
    tags: ['cross-border-payments', 'africa', 'emerging-markets'],
    jurisdictions: [],
  },
  {
    slug: 'trm-labs-stablecoin-adoption-index',
    title: 'Stablecoin Adoption Index',
    organization: 'TRM Labs',
    external_url: 'https://www.trmlabs.com/resources',
    curator_note: 'Data-driven index measuring stablecoin adoption across jurisdictions. Includes on-chain volume, wallet activity, and merchant acceptance metrics.',
    key_findings: ['On-chain volume metrics by jurisdiction', 'Wallet activity growth rates', 'Merchant acceptance expanding in EM'],
    tags: ['stablecoin-regulation', 'emerging-markets'],
    jurisdictions: [],
  },
  {
    slug: 'keyrock-bitso-trillion-dollar-opportunity',
    title: 'Stablecoin: The Trillion Dollar Opportunity',
    organization: 'Keyrock & Bitso',
    external_url: 'https://keyrock.eu/research/',
    curator_note: 'Joint research from European market maker and LatAm exchange. Focus on stablecoin liquidity infrastructure and the market-making gap in emerging corridors.',
    key_findings: ['Liquidity infrastructure gaps in EM corridors', 'Market-making requirements for stablecoin payments', 'LatAm as the next stablecoin growth frontier'],
    tags: ['cross-border-payments', 'emerging-markets'],
    jurisdictions: ['MX', 'BR', 'CO'],
  },
  {
    slug: 'bcg-ripple-tokenized-assets',
    title: 'Tokenized Asset Market Projections',
    organization: 'BCG & Ripple',
    external_url: 'https://web-assets.bcg.com/tokeniaztion-overview-2022.pdf',
    curator_note: 'Projection of $16T tokenized asset market by 2030. Stablecoins as the settlement layer for tokenized real-world assets.',
    key_findings: ['$16T tokenized asset market by 2030', 'Stablecoins as settlement layer', 'Real-world asset tokenization drivers'],
    tags: ['stablecoin-regulation', 'cross-border-payments'],
    jurisdictions: [],
  },
  {
    slug: 'fireblocks-bank-stablecoin-survey',
    title: 'Bank Stablecoin Integration Survey',
    organization: 'Fireblocks',
    external_url: 'https://www.fireblocks.com/resources/',
    curator_note: 'Survey of 200+ financial institutions on stablecoin adoption. 75% plan to integrate stablecoins within 2 years. Key barriers: compliance tooling and custody.',
    key_findings: ['75% of FIs plan stablecoin integration within 2 years', 'Compliance tooling is primary barrier', 'Custody solutions driving enterprise adoption'],
    tags: ['stablecoin-regulation', 'compliance'],
    jurisdictions: [],
  },
  {
    slug: 'deloitte-digital-banking-reimagined',
    title: 'Digital Banking Reimagined',
    organization: 'Deloitte',
    external_url: 'https://www2.deloitte.com/insights/banking',
    curator_note: 'How digital assets are reshaping banking infrastructure. Chapter on stablecoin-powered B2B payments and the convergence of traditional and crypto rails.',
    key_findings: ['Stablecoin-powered B2B payment growth', 'Banking infrastructure convergence', 'Digital asset custody as new revenue stream'],
    tags: ['correspondent-banking', 'cross-border-payments'],
    jurisdictions: [],
  },
  {
    slug: 'oliver-wyman-future-of-payments',
    title: 'The Future of Payments',
    organization: 'Oliver Wyman',
    external_url: 'https://www.oliverwyman.com/our-expertise/insights/payments.html',
    curator_note: 'Strategic outlook on payment infrastructure evolution. Analysis of how stablecoins compete with and complement SWIFT gpi, real-time payment systems, and CBDCs.',
    key_findings: ['Stablecoins vs SWIFT gpi analysis', 'Real-time payment system competition', 'CBDC complementarity thesis'],
    tags: ['cross-border-payments', 'cbdc', 'correspondent-banking'],
    jurisdictions: [],
  },
  {
    slug: 'kpmg-cryptoassets-banking',
    title: 'Cryptoassets for Banking',
    organization: 'KPMG',
    external_url: 'https://kpmg.com/banking-cryptoassets',
    curator_note: 'Guide for banking executives on cryptoasset integration. Covers regulatory requirements, risk management frameworks, and operational considerations for stablecoin services.',
    key_findings: ['Banking executive guide to crypto integration', 'Risk management frameworks for stablecoins', 'Operational requirements for stablecoin services'],
    tags: ['compliance', 'stablecoin-regulation'],
    jurisdictions: [],
  },
  {
    slug: 'arxiv-banking-2-stablecoin-revolution',
    title: 'Banking 2.0: The Stablecoin Banking Revolution',
    organization: 'arXiv',
    external_url: 'https://arxiv.org/',
    curator_note: 'Academic paper analyzing the structural shift from Banking 1.0 (fractional reserve) to Banking 2.0 (full-reserve stablecoin model). Examines monetary policy implications.',
    key_findings: ['Banking 1.0 vs 2.0 structural comparison', 'Full-reserve model analysis', 'Monetary policy implications of stablecoin banking'],
    tags: ['stablecoin-regulation', 'cbdc'],
    jurisdictions: [],
  },
];

async function main() {
  console.log(`Seeding ${libraryItems.length} library items...`);

  for (const item of libraryItems) {
    const { error } = await supabase
      .from('library_items')
      .upsert(item, { onConflict: 'slug' });

    if (error) {
      console.error(`Failed to insert ${item.slug}:`, error.message);
    } else {
      console.log(`  ✓ ${item.organization}: ${item.title}`);
    }
  }

  const { count } = await supabase
    .from('library_items')
    .select('id', { count: 'exact', head: true });

  console.log(`\nDone. ${count} library items in database.`);
}

main();
