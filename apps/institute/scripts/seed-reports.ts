import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://cydzgjrvcclkigcizddc.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
);

const reports = [
  {
    jurisdiction_code: 'SG',
    slug: 'sg-2026-03',
    title: 'Singapore — March 2026 Regulatory Update',
    summary: 'MAS publishes final guidelines on stablecoin framework implementation. Three new Digital Payment Token licences granted.',
    body: `# Singapore — March 2026 Regulatory Update

## Key Developments

### MAS Stablecoin Framework: Final Implementation Guidelines

The Monetary Authority of Singapore published the final implementation guidelines for the **Stablecoin Regulatory Framework** on March 4, 2026. Key provisions:

- Single-currency pegged stablecoins (SCS) must maintain **≥100% reserve** in cash or high-quality liquid assets
- Reserve assets must be held with **MAS-regulated custodians**
- Issuers must obtain a **Major Payment Institution (MPI)** licence under the Payment Services Act
- Quarterly attestation by a **Big 4 auditor** required
- Effective date: **June 1, 2026**

### New DPT Licences

Three entities received Digital Payment Token (DPT) service provider licences:

1. **StablePay Asia Pte Ltd** — cross-border B2B stablecoin settlement
2. **ChainBridge Financial** — institutional custody and OTC
3. **RemitX Singapore** — remittance corridor operations (SG→PH, SG→ID)

### Travel Rule Enforcement

MAS announced enhanced supervision of Travel Rule compliance. From April 2026:
- All DPT providers must demonstrate IVMS-101 compatibility
- Random audits will cover **50% of licensed providers** by end of Q2
- Non-compliance penalties increased to **SGD 500,000** per violation

## Tracker Data

| Metric | Value | Change |
|--------|-------|--------|
| Licensed entities | 87 | +3 |
| Applications pending | 14 | -2 |
| Travel Rule compliant | 71 | +5 |
| Active stablecoin issuers | 4 | +1 |

## Outlook

Singapore continues to set the pace for regulated stablecoin infrastructure in Asia. The June 2026 effective date for the stablecoin framework will likely trigger a wave of applications from global issuers seeking MAS recognition. Watch for Circle and Paxos applications in Q2.

---

*Sources: MAS.gov.sg, Straits Times, CoinDesk, RemiDe Tracker data.*`,
    highlights: [
      'MAS publishes final stablecoin framework implementation guidelines',
      '3 new DPT licences granted (StablePay, ChainBridge, RemitX)',
      'Travel Rule enforcement enhanced — 50% audit target by Q2',
      'Stablecoin framework effective June 1, 2026',
    ],
    period_start: '2026-03-01',
    period_end: '2026-03-31',
    sources: [
      { name: 'MAS Stablecoin Framework', url: 'https://www.mas.gov.sg/regulation/explainers/stablecoin-regulatory-framework' },
      { name: 'Straits Times', url: 'https://www.straitstimes.com/business/banking' },
      { name: 'CoinDesk', url: 'https://www.coindesk.com/' },
    ],
    tags: ['vasp-licensing', 'stablecoin-regulation', 'travel-rule', 'compliance'],
    published_at: '2026-03-28T10:00:00Z',
    status: 'published',
    metadata: { processor: 'seed', confidence: 'high' },
  },
  {
    jurisdiction_code: 'AE',
    slug: 'ae-2026-03',
    title: 'UAE — March 2026 Regulatory Update',
    summary: 'VARA introduces new stablecoin issuance rules for Dubai. Abu Dhabi ADGM registers 5 new VASPs.',
    body: `# UAE — March 2026 Regulatory Update

## Key Developments

### VARA Stablecoin Issuance Rules

Dubai's Virtual Assets Regulatory Authority (VARA) published updated guidance on **dirham-pegged stablecoin issuance**:

- Issuers must hold a **VASP licence (Category 5)** and minimum capital of **AED 10M**
- Reserves must be held in **UAE-regulated banks** with daily attestation
- Cross-border stablecoin transfers require **enhanced due diligence** for amounts exceeding AED 50,000
- VARA will accept applications from **April 15, 2026**

### ADGM New Registrations

Abu Dhabi Global Market (ADGM) registered 5 new Financial Services Permission holders for virtual asset activities:

1. **Nexus Capital MENA** — institutional trading
2. **PayStream Gulf** — payment token services
3. **Digital Reserve Holdings** — custody
4. **CrossFi Arabia** — cross-border settlement
5. **Tokenize ADGM** — asset tokenization platform

### SCA Federal Framework Update

The Securities and Commodities Authority (SCA) published a consultation paper on federal virtual asset regulation that would harmonize rules across all emirates (including free zones), expected to take effect Q4 2026.

## Tracker Data

| Metric | Value | Change |
|--------|-------|--------|
| VARA-licensed entities | 23 | +2 |
| ADGM-registered VASPs | 41 | +5 |
| Total UAE entities | 89 | +9 |
| Pending applications | 31 | +4 |

## Outlook

The UAE's dual-regulator model (VARA in Dubai, ADGM/FSRA in Abu Dhabi) continues to attract global crypto firms. The SCA's federal harmonization effort could simplify compliance for entities operating across emirates. Expect significant stablecoin-related applications once VARA opens the Category 5 window.

---

*Sources: VARA.ae, ADGM.com, Gulf News, The National, RemiDe Tracker data.*`,
    highlights: [
      'VARA publishes dirham-pegged stablecoin issuance rules',
      '5 new ADGM registrations for virtual asset activities',
      'SCA consults on federal virtual asset framework harmonization',
      'UAE entity count reaches 89 (+9 this month)',
    ],
    period_start: '2026-03-01',
    period_end: '2026-03-31',
    sources: [
      { name: 'VARA Dubai', url: 'https://www.vara.ae/' },
      { name: 'ADGM', url: 'https://www.adgm.com/' },
      { name: 'Gulf News', url: 'https://gulfnews.com/business' },
    ],
    tags: ['vasp-licensing', 'stablecoin-regulation', 'compliance', 'emerging-markets'],
    published_at: '2026-03-27T10:00:00Z',
    status: 'published',
    metadata: { processor: 'seed', confidence: 'high' },
  },
  {
    jurisdiction_code: 'NG',
    slug: 'ng-2026-03',
    title: 'Nigeria — March 2026 Regulatory Update',
    summary: 'SEC Nigeria finalizes VASP registration framework. CBN softens stance on crypto-bank relationships.',
    body: `# Nigeria — March 2026 Regulatory Update

## Key Developments

### SEC VASP Registration Framework

The Securities and Exchange Commission of Nigeria finalized the **Accelerated Regulatory Incubation Programme (ARIP)** for digital asset exchanges and VASPs:

- Registration fee: **NGN 30M** (~$18,000) for full VASP licence
- Minimum capital: **NGN 500M** (~$300,000)
- AML/CFT compliance with **NFIU guidelines** required at application
- Timeline: **90-day** review period after submission
- First batch of approved entities expected by **June 2026**

### CBN Banking Guidance

The Central Bank of Nigeria issued **Circular TED/FEM/FPC/GEN/01/030** permitting commercial banks to:

- Maintain accounts for **SEC-registered** digital asset businesses
- Process customer deposits/withdrawals for licensed crypto platforms
- Report crypto-related transactions through **existing CTR/STR** mechanisms

This reverses the 2021 ban on bank-crypto relationships and is seen as a major milestone.

### P2P Market Impact

Nigeria remains the **largest P2P crypto market** in Africa. Early data suggests the SEC framework is shifting volume:

- Licensed exchange sign-ups grew **340%** in March
- P2P premium over official rate narrowed from **12%** to **7%**
- USDT/NGN daily volume on Binance P2P declined **18%** (migration to licensed platforms)

## Tracker Data

| Metric | Value | Change |
|--------|-------|--------|
| SEC-registered entities | 2 | +2 |
| ARIP applications | 17 | new |
| Estimated active VASPs | 45+ | — |
| Banks with crypto accounts | 4 | +4 |

## Outlook

Nigeria's regulatory framework is materializing faster than expected. The CBN banking circular removes the biggest operational bottleneck for compliant crypto businesses. Watch for the first ARIP batch approvals in June — this will define the licensed landscape in Africa's largest crypto market.

---

*Sources: SEC Nigeria, CBN, Nairametrics, TechCabal, RemiDe Tracker data.*`,
    highlights: [
      'SEC Nigeria finalizes VASP registration framework (ARIP)',
      'CBN permits banks to serve SEC-registered crypto businesses',
      'Licensed exchange sign-ups grew 340% in March',
      'P2P premium narrowed from 12% to 7%',
    ],
    period_start: '2026-03-01',
    period_end: '2026-03-31',
    sources: [
      { name: 'SEC Nigeria', url: 'https://sec.gov.ng/' },
      { name: 'Central Bank of Nigeria', url: 'https://www.cbn.gov.ng/' },
      { name: 'TechCabal', url: 'https://techcabal.com/' },
    ],
    tags: ['vasp-licensing', 'compliance', 'emerging-markets', 'africa'],
    published_at: '2026-03-26T10:00:00Z',
    status: 'published',
    metadata: { processor: 'seed', confidence: 'high' },
  },
  {
    jurisdiction_code: 'HK',
    slug: 'hk-2026-03',
    title: 'Hong Kong — March 2026 Regulatory Update',
    summary: 'SFC grants 2 new VATP licences. HKMA launches stablecoin sandbox with 3 participants.',
    body: `# Hong Kong — March 2026 Regulatory Update

## Key Developments

### New VATP Licences

The Securities and Futures Commission (SFC) granted **Virtual Asset Trading Platform (VATP)** licences to:

1. **BitGlobal HK** — retail and institutional trading
2. **CryptoVault Asia** — institutional custody and trading

This brings the total licensed VATPs to **9** (up from 7 at year start).

### HKMA Stablecoin Sandbox

The Hong Kong Monetary Authority launched the **Stablecoin Issuer Sandbox** with 3 initial participants:

- **JD.com (JD Stablecoin)** — HKD-pegged stablecoin
- **Standard Chartered / Animoca** — USD-pegged institutional stablecoin
- **RD InnoTech** — multi-currency stablecoin framework

Sandbox participants can issue stablecoins in a controlled environment for **12 months** before applying for a full licence.

### Travel Rule Implementation

Hong Kong's Travel Rule requirements (effective since June 2023) continue to mature:
- **100%** of licensed VATPs now support IVMS-101
- Cross-border compliance with **Singapore, Japan, and South Korea** confirmed
- SFC published guidance on **unhosted wallet** transfers

## Tracker Data

| Metric | Value | Change |
|--------|-------|--------|
| Licensed VATPs | 9 | +2 |
| VATP applications pending | 6 | -1 |
| Sandbox participants | 3 | new |
| Travel Rule compliant | 9/9 | 100% |

## Outlook

Hong Kong's regulatory clarity continues to attract institutional players. The stablecoin sandbox — featuring JD.com and Standard Chartered — signals strong mainland China interest in HK as a stablecoin hub. Expect sandbox results to inform the full stablecoin licensing framework by Q1 2027.

---

*Sources: SFC.hk, HKMA, South China Morning Post, RemiDe Tracker data.*`,
    highlights: [
      '2 new VATP licences granted (BitGlobal, CryptoVault)',
      'HKMA launches stablecoin sandbox with JD.com, StanChart/Animoca, RD InnoTech',
      '100% Travel Rule compliance among licensed VATPs',
      'Total licensed VATPs reaches 9',
    ],
    period_start: '2026-03-01',
    period_end: '2026-03-31',
    sources: [
      { name: 'SFC Hong Kong', url: 'https://www.sfc.hk/' },
      { name: 'HKMA', url: 'https://www.hkma.gov.hk/' },
      { name: 'South China Morning Post', url: 'https://www.scmp.com/tech' },
    ],
    tags: ['vasp-licensing', 'stablecoin-regulation', 'travel-rule', 'compliance'],
    published_at: '2026-03-25T10:00:00Z',
    status: 'published',
    metadata: { processor: 'seed', confidence: 'high' },
  },
  {
    jurisdiction_code: 'GB',
    slug: 'gb-2026-03',
    title: 'United Kingdom — March 2026 Regulatory Update',
    summary: 'FCA publishes crypto roadmap Phase 2. Treasury confirms stablecoin legislation timeline.',
    body: `# United Kingdom — March 2026 Regulatory Update

## Key Developments

### FCA Crypto Roadmap Phase 2

The Financial Conduct Authority published **Phase 2** of its crypto regulatory roadmap:

- **Stablecoin rules** under the Financial Services and Markets Act 2023 to be finalized by **September 2026**
- New **crypto trading platform** authorization regime — applications open **Q1 2027**
- **DeFi discussion paper** scheduled for **July 2026**
- Travel Rule requirements to be aligned with **MiCA standards** for cross-border interoperability

### Treasury Stablecoin Timeline

HM Treasury confirmed the legislative timeline for fiat-backed stablecoins:

- Draft statutory instrument: **June 2026**
- Consultation period: **3 months** (June–September)
- Royal Assent expected: **Q4 2026**
- FCA rules in force: **Q2 2027**

### Registration Activity

- **12** new cryptoasset registration applications received in March
- **3** approvals granted (total registered firms: **48**)
- **2** registrations withdrawn voluntarily
- FCA notes **improved application quality** since publishing enhanced guidance

## Tracker Data

| Metric | Value | Change |
|--------|-------|--------|
| FCA-registered firms | 48 | +3 |
| Applications pending | 19 | +7 |
| Registrations withdrawn | 2 | +2 |
| Total supervised entities | 51 | +1 |

## Outlook

The UK is positioning itself as a structured alternative to MiCA for global crypto firms. The September 2026 stablecoin rules finalization will be a key milestone. Firms already registered under the current regime will likely get a transition pathway to the new authorization framework.

---

*Sources: FCA.org.uk, HM Treasury, Financial Times, RemiDe Tracker data.*`,
    highlights: [
      'FCA publishes crypto roadmap Phase 2',
      'Stablecoin legislation on track for Q4 2026 Royal Assent',
      '3 new cryptoasset registrations approved (total: 48)',
      'DeFi discussion paper scheduled for July 2026',
    ],
    period_start: '2026-03-01',
    period_end: '2026-03-31',
    sources: [
      { name: 'FCA', url: 'https://www.fca.org.uk/firms/cryptoassets' },
      { name: 'HM Treasury', url: 'https://www.gov.uk/government/organisations/hm-treasury' },
      { name: 'Financial Times', url: 'https://www.ft.com/cryptofinance' },
    ],
    tags: ['vasp-licensing', 'stablecoin-regulation', 'compliance', 'travel-rule'],
    published_at: '2026-03-24T10:00:00Z',
    status: 'published',
    metadata: { processor: 'seed', confidence: 'high' },
  },
  {
    jurisdiction_code: 'KE',
    slug: 'ke-2026-03',
    title: 'Kenya — March 2026 Regulatory Update',
    summary: 'CMA Kenya publishes draft Virtual Asset Service Provider regulations. M-Pesa explores stablecoin integration.',
    body: `# Kenya — March 2026 Regulatory Update

## Key Developments

### CMA Draft VASP Regulations

The Capital Markets Authority published the **draft Capital Markets (Virtual Asset Service Providers) Regulations, 2026**:

- VASP licence required for exchanges, custody providers, and transfer services
- Application fee: **KES 500,000** (~$3,800)
- Minimum capital: **KES 50M** (~$380,000) for exchanges, **KES 20M** for other VASPs
- AML/CFT compliance with **FRC Act** requirements
- Public comment period: **60 days** (closing May 2026)

### M-Pesa Stablecoin Exploration

Safaricom/Vodacom confirmed a **feasibility study** on integrating stablecoin settlements into M-Pesa:

- Focus on **inbound remittance corridors** (US→KE, UK→KE, AE→KE)
- Partnership discussions with **2 licensed stablecoin issuers** (unnamed)
- Pilot scope: **100,000 users** in Nairobi
- Timeline: pilot launch **H2 2026** (subject to CMA approval)

### CBK Digital Shilling Update

The Central Bank of Kenya's digital currency (e-KES) project:

- Completed **Phase 2 technical trials** with 3 commercial banks
- Cross-border CBDC pilot with **Bank of Tanzania** using BIS mBridge technology
- Policy decision on retail vs. wholesale scope expected **Q3 2026**

## Tracker Data

| Metric | Value | Change |
|--------|-------|--------|
| Registered entities | 5 | — |
| Known active VASPs | 18 | +2 |
| M-Pesa crypto pilots | 1 | new |
| Regulatory consultations | 1 | new |

## Outlook

Kenya is at an inflection point. The CMA's VASP framework, combined with M-Pesa's stablecoin exploration, could make Kenya the most important stablecoin market in East Africa. The M-Pesa integration alone would bring stablecoins to **50M+ users**. Watch the CMA comment period closely.

---

*Sources: CMA Kenya, CBK, TechCrunch Africa, Business Daily Africa, RemiDe Tracker data.*`,
    highlights: [
      'CMA Kenya publishes draft VASP regulations',
      'M-Pesa exploring stablecoin integration for remittance corridors',
      'CBK completes Phase 2 digital shilling trials',
      'Cross-border CBDC pilot with Bank of Tanzania',
    ],
    period_start: '2026-03-01',
    period_end: '2026-03-31',
    sources: [
      { name: 'CMA Kenya', url: 'https://www.cma.or.ke/' },
      { name: 'Central Bank of Kenya', url: 'https://www.centralbank.go.ke/' },
      { name: 'Business Daily', url: 'https://www.businessdailyafrica.com/' },
    ],
    tags: ['vasp-licensing', 'emerging-markets', 'africa', 'stablecoin-regulation', 'cbdc'],
    published_at: '2026-03-23T10:00:00Z',
    status: 'published',
    metadata: { processor: 'seed', confidence: 'high' },
  },
];

async function main() {
  console.log(`Seeding ${reports.length} country reports...`);

  for (const report of reports) {
    const { error } = await supabase
      .from('country_reports')
      .upsert(report, { onConflict: 'slug' });

    if (error) {
      console.error(`  ✗ ${report.slug}: ${error.message}`);
    } else {
      console.log(`  ✓ ${report.jurisdiction_code}: ${report.title}`);
    }
  }

  const { count } = await supabase
    .from('country_reports')
    .select('id', { count: 'exact', head: true });

  console.log(`\nDone. ${count} reports in database.`);
}

main();
