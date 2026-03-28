import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Canonical long-form body — keep in sync with publish-africa-notion-report.mjs */
function africa120bReportBody(): string {
  return readFileSync(join(__dirname, '../content/research/africa-120b-notion.md'), 'utf-8');
}

const supabase = createClient(
  'https://cydzgjrvcclkigcizddc.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
);

const research = [
  {
    kind: 'research',
    slug: 'pre-swift-moment',
    title: 'The Pre-SWIFT Moment',
    excerpt: 'How the current stablecoin landscape mirrors the pre-SWIFT era of correspondent banking — and what comes next.',
    body: '# The Pre-SWIFT Moment\n\nBefore SWIFT united 11,000+ banks under one messaging standard, cross-border payments were fragmented, expensive, and opaque. Today\'s stablecoin ecosystem is in the same position.\n\n## The Parallel\n\nIn 1973, 239 banks from 15 countries formed SWIFT to replace Telex-based transfers. The problem: no standard message format, no central directory, no settlement finality. Sound familiar?\n\n## Where We Are Now\n\nStablecoins have proven product-market fit for cross-border value transfer. But the infrastructure connecting them is fragmented across chains, compliance silos, and off-ramp providers.\n\n## What Comes Next\n\nThe market needs a clearing layer — not another chain, not another stablecoin, but a network that connects existing participants under a shared compliance and settlement standard.\n\n---\n\n*29 sources. Data as of March 2026.*',
    tags: ['cross-border-payments', 'stablecoin-regulation', 'compliance'],
    jurisdictions: [],
    entities: [],
    sources: [{ name: 'SWIFT History', url: 'https://www.swift.com/about-us/history' }],
    published_at: '2026-03-12T10:00:00Z',
    status: 'published',
    featured: true,
    metadata: { dataAsOf: '2026-03-10', reviewDate: '2026-06-10', keyFindings: ['Stablecoin infrastructure mirrors pre-SWIFT era', 'Clearing layer needed, not another chain', 'Compliance interoperability is the bottleneck'] },
  },
  {
    kind: 'research',
    slug: 'africa-stablecoin-liquidity-deficit',
    title: "Africa's $120 Billion Dollar Crisis",
    excerpt:
      'The structural USD liquidity deficit blocking Sub-Saharan Africa’s growth — and the stablecoin infrastructure opportunity it creates.',
    body: africa120bReportBody(),
    tags: ['africa', 'emerging-markets', 'stablecoins', 'cross-border-payments'],
    jurisdictions: ['NG', 'KE', 'GH', 'ZA'],
    entities: [],
    sources: [
      {
        name: '29 verified sources — see “About This Report” in body (multilateral, SWIFT/CPMI, McKinsey, central banks, Basel, filings).',
        url: 'https://remide.xyz',
      },
    ],
    published_at: '2026-03-08T10:00:00Z',
    status: 'published',
    featured: false,
    format: 'long-form',
    read_time_min: 45,
    metadata: {
      dataAsOf: '2025-02-01',
      reviewDate: '2025-08-01',
      keyFindings: [
        '$100–120B annual trade finance gap (Afreximbank, AfDB)',
        '34.2% decline in correspondent banking (2011–2022, SWIFT BI Watch)',
        '~70% of external public debt in USD; parallel markets dominate in key corridors',
        'Basel IV + CBR exit create whitespace for compliant non-bank rails',
        'RemiDe Direct + Match: FI-to-FI clearing and auction-based off-ramps',
      ],
    },
  },
  {
    kind: 'research',
    slug: 'riding-africas-stablecoin-wave',
    title: "Riding Africa's Stablecoin Wave",
    excerpt: 'From M-Pesa to USDT: how African markets are leapfrogging traditional banking infrastructure.',
    body: "# Riding Africa's Stablecoin Wave\n\nAfrica's mobile money revolution showed the world that markets can skip generations of banking infrastructure. Now, stablecoins are enabling the next leap.\n\n## From M-Pesa to USDT\n\nKenya's M-Pesa proved that mobile-first financial services can achieve mass adoption. USDT is doing the same for cross-border value transfer.\n\n## Market Structure\n\nP2P markets dominate. Formal exchange infrastructure is emerging but fragmented.\n\n---\n\n*Data as of March 2026.*",
    tags: ['africa', 'emerging-markets', 'stablecoins'],
    jurisdictions: ['KE', 'NG', 'GH', 'TZ'],
    entities: [],
    sources: [{ name: 'Chainalysis Africa Report', url: 'https://www.chainalysis.com/blog/africa-cryptocurrency-market-2024/' }],
    published_at: '2026-03-01T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { dataAsOf: '2026-02-28', reviewDate: '2026-05-28', keyFindings: ['Mobile money infrastructure enables stablecoin adoption', 'P2P markets dominant in SSA', 'Formal infrastructure emerging'] },
  },
  {
    kind: 'research',
    slug: 'unblocking-africas-trade',
    title: "Unblocking Africa's Trade: Turning USD Stablecoins Into an Intra-Africa Payments Rail",
    excerpt: 'How USD stablecoins can solve Africa\'s intra-continental trade settlement problem.',
    body: "# Unblocking Africa's Trade\n\nIntra-African trade accounts for only 15% of the continent's total trade — the lowest of any region. A key bottleneck: settlement. USD stablecoins offer a path forward.\n\n## The Settlement Problem\n\nAfrican currencies are largely non-convertible. Cross-border trade requires USD intermediation through correspondent banks — adding days and 3-5% in costs.\n\n## The Stablecoin Solution\n\nUSDT and USDC are already used informally for trade settlement. Formalizing this into a clearing network could unlock billions in intra-African trade.\n\n---\n\n*Data as of March 2026.*",
    tags: ['africa', 'cross-border-payments', 'stablecoins'],
    jurisdictions: ['NG', 'KE', 'GH', 'ZA', 'EG'],
    entities: [],
    sources: [{ name: 'AfCFTA Secretariat', url: 'https://au-afcfta.org/' }],
    published_at: '2026-02-25T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { dataAsOf: '2026-02-20', reviewDate: '2026-05-20', keyFindings: ['Intra-African trade only 15% of total', 'USD intermediation adds 3-5% costs', 'Stablecoins already used informally for settlement'] },
  },
  {
    kind: 'research',
    slug: 'monetary-sovereignty-stablecoins',
    title: 'Monetary Sovereignty in the Age of Stablecoins',
    excerpt: 'Central banks face a dilemma: embrace stablecoins and risk monetary sovereignty, or resist and lose relevance.',
    body: "# Monetary Sovereignty in the Age of Stablecoins\n\nAs USD stablecoins gain traction in emerging markets, central banks face an existential question: is this dollarization by another name?\n\n## The Sovereignty Dilemma\n\nStablecoin adoption in EM countries is driven by demand for stable value and cheap transfers — the same forces that drove historical dollarization.\n\n## CBDC as Response\n\nMany central banks are developing CBDCs as a defensive move. But the track record is mixed.\n\n## The Middle Path\n\nRegulated stablecoin frameworks that preserve monetary policy transmission while allowing innovation.\n\n---\n\n*Data as of March 2026.*",
    tags: ['cbdc', 'stablecoin-regulation', 'emerging-markets'],
    jurisdictions: ['NG', 'IN', 'BR', 'KE'],
    entities: [],
    sources: [{ name: 'BIS Annual Report 2025', url: 'https://www.bis.org/publ/arpdf/ar2025e.htm' }],
    published_at: '2026-02-18T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { dataAsOf: '2026-02-15', reviewDate: '2026-05-15', keyFindings: ['Stablecoin adoption mirrors historical dollarization', 'CBDC development accelerating as response', 'Regulated frameworks offer middle path'] },
  },
  {
    kind: 'research',
    slug: 'sovereignty-over-speed',
    title: 'Sovereignty Over Speed: Why Emerging Markets Regulate First',
    excerpt: 'Why emerging markets are choosing regulatory frameworks over permissionless innovation — and what it means for stablecoin operators.',
    body: "# Sovereignty Over Speed\n\nContrary to the \"move fast and break things\" narrative, emerging market regulators are building comprehensive frameworks before allowing stablecoin operations.\n\n## The Regulatory-First Approach\n\nNigeria, Kenya, South Africa, India — all have chosen to regulate before enabling. This is rational: these markets have the most to lose from uncontrolled dollarization.\n\n## Implications for Operators\n\nStablecoin companies must plan for 12-18 month licensing timelines in key EM markets.\n\n---\n\n*Data as of March 2026.*",
    tags: ['emerging-markets', 'stablecoin-regulation', 'vasp-licensing'],
    jurisdictions: ['NG', 'KE', 'ZA', 'IN'],
    entities: [],
    sources: [],
    published_at: '2026-02-10T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { dataAsOf: '2026-02-05', reviewDate: '2026-05-05', keyFindings: ['EM regulators choosing regulation-first approach', '12-18 month licensing timelines typical', 'Sovereignty concerns drive regulatory urgency'] },
  },
  {
    kind: 'research',
    slug: 'how-top-cross-border',
    title: 'How Top Cross-Border Payment Companies Actually Work',
    excerpt: 'Deep research into the operational models of Wise, Remitly, WorldRemit, and others — what stablecoin companies can learn.',
    body: "# How Top Cross-Border Payment Companies Actually Work\n\nBehind every \"instant, cheap transfer\" is a complex web of pre-funded accounts, FX hedging, and local banking partnerships. Here's how the top players actually operate.\n\n## The Pre-Funding Model\n\nWise, Remitly, and WorldRemit all rely on pre-funded local currency pools. This is capital-intensive but enables instant delivery.\n\n## Lessons for Stablecoin Companies\n\nStablecoin-based payment companies face the same last-mile challenges. The off-ramp is the hard part.\n\n---\n\n*Data as of March 2026.*",
    tags: ['cross-border-payments', 'correspondent-banking'],
    jurisdictions: ['GB', 'US', 'SG'],
    entities: [],
    sources: [],
    published_at: '2026-02-05T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { dataAsOf: '2026-02-01', reviewDate: '2026-05-01', keyFindings: ['Pre-funding model is industry standard', 'Off-ramp is the critical bottleneck', 'Local banking partnerships essential'] },
  },
  {
    kind: 'research',
    slug: 'cross-border-stablecoin-settlement',
    title: 'Cross-Border Stablecoin Settlement: The Infrastructure Gap',
    excerpt: 'Mapping the missing infrastructure between on-chain stablecoin transfers and real-world fiat settlement.',
    body: "# Cross-Border Stablecoin Settlement\n\nSending USDT from wallet A to wallet B takes seconds. Converting that USDT to local currency in the recipient's bank account? That's where the infrastructure gap lies.\n\n## The Gap\n\nOn-chain transfer: 3 seconds, $0.01. Off-ramp to bank: 1-3 days, 1-5%. The infrastructure connecting these two worlds is the opportunity.\n\n## What's Needed\n\nA clearing network that standardizes compliance, settlement, and off-ramp provider connectivity.\n\n---\n\n*Data as of March 2026.*",
    tags: ['cross-border-payments', 'stablecoins'],
    jurisdictions: [],
    entities: [],
    sources: [],
    published_at: '2026-01-28T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { dataAsOf: '2026-01-25', reviewDate: '2026-04-25', keyFindings: ['On-chain: 3 seconds, $0.01', 'Off-ramp: 1-3 days, 1-5%', 'Clearing network needed'] },
  },
];

const perspectives = [
  {
    kind: 'perspective',
    slug: 'corridor-models',
    title: 'Corridor Models: Orchestrator vs Ownership',
    excerpt: 'Two approaches to stablecoin corridor operations. Which one wins?',
    body: "# Corridor Models\n\nBuilding a cross-border stablecoin corridor comes down to two strategic choices: the Orchestrator model and the Ownership model.\n\n## Orchestrator Model\n\nConnect existing on/off-ramp providers. Lower capital requirements, faster launch, but dependent on third-party reliability.\n\n## Ownership Model\n\nBuild your own on/off-ramp infrastructure. Higher capital, longer timeline, but full control and better unit economics at scale.\n\n## When to Use Each\n\n- **Orchestrator:** Testing new corridors, low-volume routes, markets with existing infrastructure\n- **Ownership:** High-volume corridors, strategic markets, markets with no existing providers\n\n---\n\n*Practical guide for stablecoin payment operators.*",
    tags: ['cross-border-payments', 'stablecoins'],
    jurisdictions: [],
    entities: [],
    sources: [],
    published_at: '2026-03-05T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { actionItems: ['Evaluate corridor volume before choosing model', 'Start with orchestrator for new corridors', 'Plan ownership transition for high-volume routes'] },
  },
  {
    kind: 'perspective',
    slug: 'launch-checklist',
    title: 'Stablecoin Payment Launch Checklist',
    excerpt: 'The 6-layer stack for launching a stablecoin-based cross-border payment service.',
    body: "# Launch Checklist\n\nLaunching a stablecoin-based payment service requires building across six layers.\n\n## Layer 1: Compliance\nLicensing, KYC/KYB, travel rule compliance, sanctions screening.\n\n## Layer 2: Banking\nFiat on/off-ramp bank accounts, payment rails (SEPA, Faster Payments, ACH).\n\n## Layer 3: Liquidity\nStablecoin sourcing, FX management, pre-funding.\n\n## Layer 4: Settlement\nOn-chain settlement, reconciliation, dispute resolution.\n\n## Layer 5: Operations\nCustomer support, monitoring, incident response.\n\n## Layer 6: Distribution\nAPI, white-label, direct-to-consumer, B2B.\n\n---\n\n*6-layer stack playbook for operators.*",
    tags: ['compliance', 'cross-border-payments', 'stablecoins'],
    jurisdictions: [],
    entities: [],
    sources: [],
    published_at: '2026-02-28T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { actionItems: ['Complete Layer 1 before anything else', 'Secure banking in at least 2 corridors', 'Build monitoring before launch'], difficulty: 'intermediate' },
  },
  {
    kind: 'perspective',
    slug: 'stablecoin-use-cases',
    title: '5 Real Stablecoin Use Cases Beyond Trading',
    excerpt: 'Trading dominates volume, but these 5 use cases represent the future of stablecoins.',
    body: "# 5 Real Stablecoin Use Cases\n\n## 1. Cross-Border Remittances\nThe original killer app. $800B+ annual market.\n\n## 2. B2B Trade Settlement\nFaster than SWIFT, cheaper than correspondent banking.\n\n## 3. Treasury Management\nCorporates using USDC for multi-currency treasury operations.\n\n## 4. Payroll\nDAOs, remote teams, and companies paying global contractors.\n\n## 5. Merchant Payments\nPOS and e-commerce acceptance growing in EM markets.\n\n---\n\n*Practical overview with real-world examples.*",
    tags: ['stablecoins', 'cross-border-payments', 'emerging-markets'],
    jurisdictions: [],
    entities: [],
    sources: [],
    published_at: '2026-02-20T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { difficulty: 'beginner' },
  },
  {
    kind: 'perspective',
    slug: 'tap-protocol',
    title: 'Tap Protocol: A Policy Proposal for Central Bank Stablecoin Integration',
    excerpt: 'A comprehensive policy framework for how central banks can integrate stablecoins into the monetary system without sacrificing sovereignty.',
    body: "# Tap Protocol\n\n> A policy proposal for central bank stablecoin integration.\n\n## Executive Summary\n\nTap Protocol proposes a framework where central banks can \"tap\" into stablecoin networks for cross-border settlement while maintaining monetary sovereignty through a regulated intermediary layer.\n\n## Chapter 1: The Problem\n\nCross-border payments remain slow, expensive, and opaque. CBDCs promise improvement but face interoperability challenges. Stablecoins work today but lack regulatory legitimacy.\n\n## Chapter 2: The Framework\n\nA three-tier architecture: Central Bank Layer, Clearing Layer, and Commercial Layer.\n\n## Chapter 3: Implementation\n\nPhased rollout starting with bilateral corridors, expanding to multilateral clearing.\n\n## Chapter 4: Governance\n\nMulti-stakeholder governance model with central bank oversight.\n\n## Chapter 5: Policy Recommendations\n\n10 specific recommendations for G20 policymakers.\n\n---\n\n*50+ pages. Co-authored with institutional partners.*\n\n*Version 1.0 — March 2026*",
    tags: ['cbdc', 'stablecoin-regulation', 'cross-border-payments', 'compliance'],
    jurisdictions: [],
    entities: [],
    sources: [
      { name: 'BIS Innovation Hub', url: 'https://www.bis.org/about/bisih/about.htm' },
      { name: 'IMF Cross-Border Payments', url: 'https://www.imf.org/en/Topics/fintech' },
    ],
    published_at: '2026-03-15T10:00:00Z',
    status: 'published',
    featured: true,
    format: 'long-form',
    metadata: {
      actionItems: ['Review central bank engagement framework', 'Evaluate Tap Protocol for your jurisdiction', 'Contact RemiDe for implementation partnership'],
      difficulty: 'advanced',
      prerequisites: ['Understanding of CBDC design principles', 'Familiarity with SWIFT gpi and correspondent banking'],
    },
  },
];

const explains = [
  {
    kind: 'explains',
    slug: 'travel-rule',
    title: 'How the Travel Rule Works',
    excerpt: 'The travel rule requires VASPs to share sender and receiver information for transfers above a threshold. Here\'s how it works in practice.',
    body: "# How the Travel Rule Works\n\n## What It Is\n\nThe Travel Rule (FATF Recommendation 16) requires Virtual Asset Service Providers (VASPs) to collect, share, and verify sender and receiver information for virtual asset transfers above a certain threshold.\n\n## How It Works\n\n1. **Originator VASP** collects sender KYC data\n2. **Transfer message** includes sender name, account, address\n3. **Beneficiary VASP** receives and verifies data\n4. **Both VASPs** screen against sanctions lists\n\n## IVMS-101\n\nThe InterVASP Messaging Standard (IVMS-101) is the data format standard for travel rule compliance.\n\n## Thresholds by Jurisdiction\n\n| Jurisdiction | Threshold |\n|---|---|\n| EU (MiCA) | €0 (all transfers) |\n| US (FinCEN) | $3,000 |\n| Singapore | SGD 1,500 |\n| Japan | ¥0 (all transfers) |\n\n## For Different Roles\n\n- **Exchanges:** Must implement travel rule before processing transfers\n- **Payment providers:** Must integrate with a travel rule solution\n- **DeFi protocols:** Uncertain — FATF guidance evolving\n\n---\n\n*8 sources. Evergreen reference.*",
    tags: ['travel-rule', 'compliance', 'vasp-licensing'],
    jurisdictions: ['EU', 'US', 'SG', 'JP'],
    entities: [],
    sources: [
      { name: 'FATF Recommendation 16', url: 'https://www.fatf-gafi.org/en/publications/Fatfrecommendations/R16-updated-guidance.html' },
      { name: 'IVMS-101 Specification', url: 'https://intervasp.org/' },
    ],
    published_at: '2026-02-15T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { definitionOf: 'Travel Rule (FATF Recommendation 16)', relatedExplains: ['stablecoins-banking-convergence'] },
  },
  {
    kind: 'explains',
    slug: 'stablecoins-banking-convergence',
    title: 'Stablecoins 2.0 & Banking 2.0: The Convergence',
    excerpt: 'Three narratives decoded: Stablecoins 2.0, Banking 2.0, and their convergence into a new financial infrastructure.',
    body: "# Stablecoins 2.0 & Banking 2.0\n\n## Narrative 1: Stablecoins 2.0\n\nThe evolution from trading collateral to payment infrastructure. USDT and USDC proved the concept; the next generation integrates directly with banking rails.\n\n## Narrative 2: Banking 2.0\n\nThe shift from fractional-reserve banking to full-reserve, tokenized deposit models. Banks are experimenting with tokenized deposits that behave like stablecoins.\n\n## Narrative 3: The Convergence\n\nThese two trends are converging. Stablecoin issuers are becoming banks. Banks are issuing stablecoins. The distinction is dissolving.\n\n## What This Means\n\n- Regulated stablecoins will coexist with tokenized deposits\n- The \"stablecoin vs CBDC\" debate is a false dichotomy\n- Infrastructure that supports both will win\n\n---\n\n*Evergreen reference. Updated as narratives evolve.*",
    tags: ['stablecoin-regulation', 'cbdc'],
    jurisdictions: [],
    entities: [],
    sources: [
      { name: 'arXiv Banking 2.0 Paper', url: 'https://arxiv.org/' },
    ],
    published_at: '2026-02-12T10:00:00Z',
    status: 'published',
    featured: false,
    metadata: { definitionOf: 'Stablecoins 2.0 and Banking 2.0', relatedExplains: ['travel-rule'] },
  },
];

async function main() {
  const allContent = [...research, ...perspectives, ...explains];
  console.log(`Seeding ${allContent.length} content items...`);
  console.log(`  Research: ${research.length}, Perspectives: ${perspectives.length}, Explains: ${explains.length}`);

  for (const item of allContent) {
    const { error } = await supabase
      .from('institute_content')
      .upsert({
        ...item,
        format: item.format || 'standard',
        read_time_min:
          item.read_time_min ?? Math.max(1, Math.ceil(item.body.split(/\s+/).length / 200)),
      }, { onConflict: 'slug' });

    if (error) {
      console.error(`Failed: ${item.slug}:`, error.message);
    } else {
      console.log(`  ✓ [${item.kind}] ${item.title}`);
    }
  }

  const { count } = await supabase
    .from('institute_content')
    .select('id', { count: 'exact', head: true });

  console.log(`\nDone. ${count} content items in database.`);
}

main();
