import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://cydzgjrvcclkigcizddc.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
);

const REAL_CONTENT: Array<{
  slug: string;
  body: string;
  sources?: Array<{ name: string; url: string }>;
  read_time_min?: number;
  metadata_patch?: Record<string, unknown>;
}> = [
  {
    slug: 'pre-swift-moment',
    read_time_min: 18,
    sources: [
      { name: 'SWIFT History', url: 'https://www.swift.com/about-us/history' },
      { name: 'Chainalysis Stablecoin Report', url: 'https://www.chainalysis.com/' },
      { name: 'EU MiCA Regulation', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R1114' },
      { name: 'FATF Recommendation 16', url: 'https://www.fatf-gafi.org/en/publications/Fatfrecommendations/R16-updated-guidance.html' },
      { name: 'US GENIUS Act', url: 'https://www.congress.gov/' },
      { name: 'Fireblocks 2025 Banking Survey', url: 'https://www.fireblocks.com/resources/' },
      { name: 'Citi GPS Stablecoins 2030', url: 'https://www.citivelocity.com/citigps/stablecoins/' },
      { name: 'Stripe Bridge Acquisition', url: 'https://stripe.com/blog/bridge-acquisition' },
    ],
    metadata_patch: {
      keyFindings: [
        'Stablecoin infrastructure mirrors pre-SWIFT era — fragmented, no unified messaging',
        'Five blockers: Travel Rule, infrastructure fragmentation, liquidity fragmentation, irreversibility, privacy',
        '90% of banks planning stablecoin integration (Fireblocks 2025)',
        'Citi forecasts $1.9T-$4T stablecoin market by 2030',
        'First-mover network advantage: 7-10% performance gain (SWIFT study)',
      ],
    },
    body: `# The Pre-SWIFT Moment

## The Paradox

We're hitting incredible numbers. Firms like Chainalysis project 45 trillion USD will move on stablecoins this year. We can send 10 USD million across chains for a fraction of a cent, in a fraction of a second.

Yet we still can't identify who's on the other end.

**Infrastructure reality:** Stablecoin tech is ready, infrastructure exists, trillions flow.

**Compliance reality:** You can push 10M onchain in seconds—but cannot legally identify a $500 sender across borders.

If I'm a European institution receiving funds from an unknown wallet, I literally have no way to know who sent it.

Global adoption—where stablecoin finance merges seamlessly with fiat finance—will only happen after we de-anonymize transactions. That's what makes stablecoins equal to fiat in the eyes of regulators.

## Three Dates: 1975, 1995, 2025

These three dates have something profound in common.

CompuServe, Prodigy, AOL - these were the email providers of the early '90s. Imagine if the left side of an auditorium used Microsoft email and the right side used Gmail - and you couldn't send messages to each other.

That's exactly how it worked back then. Telegram users could only message Telegram users. WhatsApp to WhatsApp. Walled gardens everywhere.

Then in 1995, SMTP came along and standardized messaging for everyone. Suddenly, we were interoperable.

Interoperability. It is as hard to achieve as it is to pronounce.

And that's exactly where we're heading with stablecoins. Because without it, we'll never see full adoption.

## The Five Blockers

What's actually stopping adoption? Five things:

1. Travel Rule Compliance is broken
2. Infrastructure is fragmented across many blockchains
3. Liquidity is fragmented across many stablecoins
4. Transactions are irreversible
5. Privacy is exposed

Picture two people standing face to face. They see each other. They want to work together. But there's a glass wall between them.

That's where we are today.

## Blocker #1: Travel Rule Compliance

Over 100 countries have adopted the Travel Rule. It requires that every VASP-to-VASP transaction includes data about who the sender and beneficiary are.

The problem? Despite solutions like Notabene and Tracer, there are still blank fields. And many implementations aren't interoperable - different frameworks, different standards.

Why did this happen? Because regulators said, "You need a Travel Rule solution to get licensed." So everyone rushed to integrate, but only at the lowest tier.

The result? Companies only send first-party transactions. You don't need Travel Rule if you're sending from yourself to yourself. The whole implementation becomes fictional.

## Blocker #2: Infrastructure Fragmentation

Stablecoins did not unify the rails. They multiplied them.

Each blockchain is its own operational universe:

- Different wallet stacks and custody integrations
- Different RPC providers and failure modes
- Different confirmation semantics and finality
- Different token standards, bridging risks, and smart contract assumptions

For a financial institution, this turns into an infrastructure tax. You do not just integrate stablecoins. You integrate a growing matrix of chains, issuers, custody systems, and operational controls.

The result is predictable: teams either stay on one chain and one setup, or they build bespoke plumbing that does not generalize. Adoption stalls because the marginal cost of adding the next chain is still high.

## Blocker #3: Liquidity Fragmentation

Every local currency will likely have multiple stablecoins. Each stablecoin will support multiple chains.

Now imagine being a bank that needs liquidity in dozens of places at once.

In traditional banking, it is one core system. Moving numbers between internal accounts is operationally cheap.

On blockchains, you're moving real money. You pay gas every time. Liquidity has to be pre-positioned, monitored, and rebalanced. It is a completely different level of treasury operations - and most financial institutions have not grasped what it will take to adapt.

## Blocker #4: Irreversibility

Do you send test transactions before transferring to a new wallet?

I always do. Because I once lost money by mistyping a zero. Now I hate numbers and letters together.

Any CFO or treasury manager sending large amounts feels this risk. There's no undo button.

For smart contracts, public verification, and issuance - immutability is a feature. For consumers and bank operations - it's a liability.

## Blocker #5: Privacy Exposure

Public blockchains expose everything. Computers can trace every transaction you make.

Banks promised us when we signed up that they'd protect our transaction privacy. What we pay for, how we use our money - confidential.

But public blockchains expose all of it. That's a fundamental conflict we need to resolve.

## Why Is This Happening?

Gravity.

The big players - Visa, Mastercard, JP Morgan - have huge existing client bases. Upselling is easy. Cross-selling is easy. Building something unrelated to your core business? Hard.

Tether competes with Circle. USDT will never be compatible with USDC. Everyone is racing to capture as much market as possible because we're in the early adoption phase. Everyone hunts for their own territory.

- Issuers push stablecoins
- Foundations push blockchains
- Orchestrators tax the gap

But here's what's coming: financial institutions will internalize stablecoin infrastructure. Banks will pick Fireblocks, Copper, whatever infrastructure they want. They'll work directly with Tether and Circle. And swapping fiat to stablecoins will cost zero.

Then the question becomes: how do institutions interoperate?

## The SWIFT Parallel

1975 is when SWIFT fixed this exact problem for banks.

Fifty years ago, banks built bilateral connections to each other. They used Telex, basically telegraph messaging, in different formats. "We're sending you this much. Update your ledger." Chaos.

For the last four years, I built a VASP in Europe. Every time I opened a remittance corridor to a new country, I had to find a new partner, integrate a separate API, and optimize it individually.

My roadmap for next year was packed with integrations. Not product innovation - just plumbing.

That's exactly what SWIFT looked like before 1975. They solved it with unified messaging.

We're in the pre-SWIFT moment for stablecoins. It hasn't happened yet. But it will.

## What "Good" Must Look Like

If SWIFT were invented today, it would be:

- **Chain-agnostic** — Works across any blockchain
- **Stablecoin-agnostic** — Not locked to one issuer
- **Fiat-agnostic** — Bridges traditional and crypto rails
- **Travel Rule native** — Compliance embedded in the DNA

One thing we hated about SWIFT: I could send you €5,000, and if you're in an emerging market and I'm in a developed one, your bank blocks it. They call you. "Who is this person? Prove you're legitimate." You prepare documents. A week later, they decline. Your money returns in a month.

So we need policies. Every compliance officer should define how they want to receive money - from which geographies, which fintechs, under which compliance levels, at which volumes.

The recipient sets the rules. We do a pre-flight check: green light or red light, before the transaction happens.

## The Market Forces

### Global Regulatory Enforcement Wave

- EU MiCA fully operational December 30, 2024 covering all 27 member states
- Travel Rule enforcement in 100+ jurisdictions globally
- US GENIUS Act passed July 2025, enabling banks to custody/issue stablecoins

### Institutional Adoption Inflection Point

- **90%** of banks using or planning stablecoin integration (Fireblocks 2025 survey)
- DBS, MUFG, SMBC, Mizuho building stablecoin cross-border systems
- Visa Tokenized Asset Platform launching 2025 for banks to issue stablecoins
- **49%** of 300 financial institutions globally report using stablecoins today

### Trillion-Dollar Market Expansion

- Current supply **$189B** heading toward all-time highs
- Cross-border B2B flows: **$31.6T → $50T by 2032**
- Citi forecasts stablecoins could reach **$1.9T to $4T by 2030**

### The Fragmentation Crisis

- **USDC**: $76B spread across 10+ blockchains (Ethereum 64%, Solana 15%, Arbitrum 11%)
- **USDT**: $125B (66% of stablecoin supply) distributed across multiple chains
- **No unified routing layer** exists between isolated liquidity pools
- Remittance fees average **6.35%** globally (vs G20 target 3%)

### Network Effects Window Closing

- SWIFT adoption study: early network members gained **7-10% performance advantage**
- Stripe acquired Bridge for **$1.1B** (~10x in 1 year) — validates stablecoin infrastructure timing
- First-mover advantage is critical; winner-take-most dynamics in payment networks

## The Call to Action

Don't build integrations. Join networks.

That's always been the most efficient path. Protocols that unify are protocols that scale.

Instead of many deals and many APIs—one connection. Travel Rule inside. Cheap, efficient, and opens many more corridors.

We're building a world where global money movement is as simple as messaging.

That's the best user experience possible. And we'll get there in three to five years.

Money should be compliant, instant, and accessible to everyone—so "economic inclusion" stops being a buzzword.`,
  },
  {
    slug: 'corridor-models',
    read_time_min: 15,
    sources: [
      { name: 'Ripple ODL History', url: 'https://ripple.com/' },
      { name: 'Bridge (Stripe)', url: 'https://www.bridge.xyz/' },
      { name: 'Fireblocks Custody', url: 'https://www.fireblocks.com/' },
      { name: 'Circle USDC', url: 'https://www.circle.com/usdc' },
    ],
    metadata_patch: {
      actionItems: [
        'Evaluate corridor volume before choosing model',
        'Start with orchestrator for validation, plan ownership for scale',
        'At $10M/month, ownership saves ~30% annually',
        'Build Layer 6 (interoperability) regardless of model choice',
      ],
    },
    body: `# Corridor Models

Two ways to open a corridor. And why ownership wins in the long run.

Every FI launching cross-border stablecoin operations faces a fundamental choice: rent the infrastructure or own it. This guide breaks down both approaches so you can make an informed decision for your corridors.

## The Stablecoin Sandwich: A Brief History

The concept of using crypto as a bridge asset for cross-border payments was pioneered by Ripple in the mid-2010s. Their On-Demand Liquidity (ODL) product introduced a pattern now called the "stablecoin sandwich":

**Fiat → Crypto → Fiat**

Convert local currency to a digital asset, transfer instantly across borders, convert back to destination currency.

Ripple used XRP as the bridge asset. Today, stablecoins (USDC, USDT, EURC) have become the preferred bridge because they eliminate volatility risk during the transfer.

This pattern enabled a new category of companies — stablecoin orchestrators — that handle the complexity of on/off-ramps so FIs don't have to.

## Model 1: The Orchestrator Approach

How it works: You partner with an orchestrator (Bridge, Borderless, Ubixx, etc.) who handles stablecoin conversion on both ends.

### The Flow

| Step | Who Does It | What Happens |
| --- | --- | --- |
| 1 | Your FI | Collect fiat from your customer locally |
| 2 | Orchestrator | Convert fiat → stablecoin (on-ramp) |
| 3 | Network | Transfer stablecoin to destination |
| 4 | Orchestrator | Convert stablecoin → fiat (off-ramp) |
| 5 | Destination FI | Disburse fiat to recipient |

### Pros

- Fast to launch — weeks, not months
- No license required for stablecoin custody (orchestrator holds the license)
- Turnkey compliance — orchestrator handles Travel Rule, sanctions screening
- Low upfront investment — API integration only

### Cons

- Permanent margin bleed — 10-50 bps per transaction, forever
- Counterparty dependency — your business depends on their uptime, compliance, and pricing
- Limited control — can't optimize routing, chains, or settlement timing
- No network effects — you're a customer, not a network participant

### When It Makes Sense

- Testing a new corridor before committing
- Low-volume routes that don't justify infrastructure investment
- Speed-to-market is the primary objective

## Model 2: The Ownership Approach

How it works: You own the full stack — license, custody, issuer relationships — and connect directly with other FIs.

### The Flow

| Step | Who Does It | What Happens |
| --- | --- | --- |
| 1 | Your FI | Collect fiat from your customer locally |
| 2 | Your FI | Convert fiat → stablecoin via your issuer relationship |
| 3 | Network | Transfer stablecoin to destination FI |
| 4 | Destination FI | Convert stablecoin → fiat via their issuer relationship |
| 5 | Destination FI | Disburse fiat to recipient |

### What You Need

| Component | Purpose | Timeline |
| --- | --- | --- |
| License | Legal authorization (VASP, EMI, MSB) | 6-18 months |
| Custody (MPC) | Secure key management | 2-6 months |
| Issuer Access | Direct mint/redeem at par | 2-4 weeks |
| Compliance Stack | KYC, AML, sanctions, Travel Rule | 3-6 months |
| Network Access | Connect to other FIs | 2-4 weeks |

### Pros

- Lowest marginal cost — mint/redeem at par, no orchestrator margin
- Full control — optimize routing, chains, settlement timing
- Network participation — you're a node, not a customer
- Strategic asset — infrastructure that appreciates as volumes grow

### Cons

- Higher upfront investment — licensing, custody, compliance
- Longer time to launch — 6-18 months vs. weeks
- Operational complexity — you own the stack, you maintain it

### When It Makes Sense

- Strategic corridors with predictable, growing volume
- Cost leadership is a competitive advantage
- You want to be a network participant, not a dependent

## The Economics: When Does Ownership Win?

Let's do the math on a hypothetical $10M monthly corridor.

### Model 1: Orchestrator

| Item | Cost |
| --- | --- |
| Orchestrator fee (25 bps avg) | $25,000/month |
| Annual cost | $300,000/year |

### Model 2: Ownership

| Item | Cost |
| --- | --- |
| Licensing (amortized) | ~$50,000/year |
| Custody infrastructure | ~$60,000/year |
| Compliance stack | ~$40,000/year |
| Network fees (5 bps) | $60,000/year |
| Total annual cost | ~$210,000/year |

At $10M/month volume: **Ownership saves ~$90,000/year (30% reduction)**. Payback period: 12-18 months on infrastructure investment.

The math becomes more compelling as volume increases. At $50M/month, orchestrator fees reach $1.5M annually while ownership costs scale sub-linearly.

## The Future Belongs to Owners

The orchestrator model was necessary when stablecoin infrastructure was nascent. FIs couldn't practically build their own — the custody solutions, issuer relationships, and compliance tooling weren't mature.

That's changed.

- Custody is now commoditized (Fireblocks, Copper, BitGo)
- Issuer access is straightforward (Circle, Tether have enterprise programs)
- Compliance tooling is production-ready (Chainalysis, Notabene, TRM)
- Regulatory frameworks are crystallizing (MiCA, state MTLs, GENIUS Act)

The missing piece was interoperability — how do you find other licensed FIs and transact with them compliantly?

## Choosing Your Path

| Factor | Orchestrator | Ownership + Network |
| --- | --- | --- |
| Time to launch | Weeks | Months |
| Upfront investment | Low | Medium-High |
| Marginal cost per txn | High (10-50 bps) | Low (network fee only) |
| Control | Limited | Full |
| Scalability economics | Linear cost growth | Sub-linear cost growth |
| Strategic position | Customer/dependent | Network participant |

**Honest guidance:** Start with an orchestrator if you need to validate a corridor quickly. But for strategic corridors with volume, ownership wins.`,
  },
  {
    slug: 'travel-rule',
    read_time_min: 12,
    sources: [
      { name: 'FATF Recommendation 16', url: 'https://www.fatf-gafi.org/en/publications/Fatfrecommendations/R16-updated-guidance.html' },
      { name: 'IVMS-101 Specification', url: 'https://intervasp.org/' },
      { name: 'EU Transfer of Funds Regulation', url: 'https://eur-lex.europa.eu/' },
      { name: 'Notabene Travel Rule', url: 'https://notabene.id/' },
      { name: 'Chainalysis Compliance', url: 'https://www.chainalysis.com/' },
    ],
    metadata_patch: {
      definitionOf: 'Travel Rule (FATF Recommendation 16)',
      relatedExplains: ['stablecoins-banking-convergence'],
    },
    body: `# Travel Rule

The Travel Rule is a global AML requirement: when you send money, identity data about the sender and receiver must "travel" with the payment.

For traditional banking, this happens automatically inside SWIFT messages (like MT103). For stablecoin transfers between institutions, the same requirement applies — but until recently, there was no standard way to do it.

That's where IVMS-101 comes in.

## What is IVMS-101?

IVMS-101 (InterVASP Messaging Standard) is the global data format for Travel Rule compliance. It defines exactly what fields must be exchanged:

| Data Type | What's Included |
| --- | --- |
| Originator | Name, account identifier, address, national ID, date of birth |
| Beneficiary | Name, account identifier (minimum); full details if internal customer |
| Originating VASP | Institution name, license info, identifier |
| Beneficiary VASP | Institution name, license info, identifier |
| Transaction | Amount, currency, timestamp, purpose code (if applicable) |

Think of IVMS-101 as the common language that lets any two licensed institutions exchange compliance data — regardless of which Travel Rule solution they use.

## Why Does This Matter for Your Institution?

### The Compliance Reality

- **EU (TFR):** Travel Rule applies to all crypto transfers — no minimum threshold
- **US (FinCEN):** Applies to transfers ≥ $3,000
- **FATF members:** Thresholds vary, but enforcement is tightening globally

### The Problem

Every institution speaks IVMS-101, but nobody built the phone network.

You have the data format. What you don't have:

- A way to discover counterparty VASPs
- A way to exchange encrypted data securely
- A way to verify the other institution is actually licensed
- A way to prove compliance to regulators after the fact

This is why institutions end up buying 3-4 separate solutions (Notabene, Sumsub, Chainalysis) and still struggle with interoperability.

### The Business Case

Here's the shift: Travel Rule compliance isn't just a regulatory cost. It's a corridor unlock.

Institutions that solve Travel Rule properly can:

- Open new corridors that competitors can't serve (because they lack compliant counterparties)
- Reach customers in markets where stablecoin rails are the only viable option
- Win enterprise clients who require audit-ready evidence for every cross-border transfer

The institutions seeing real traction in LATAM, Africa, and Southeast Asia aren't asking "how do we avoid Travel Rule?" They're asking "how do we make it work so we can serve these corridors?"

That's where a clearing network becomes relevant: one integration, many compliant counterparties, corridors open on day one.

## How Travel Rule Works in Practice

### Traditional Wire (SWIFT MT103)

\`\`\`
Bank A → SWIFT Network → Correspondent Bank → Bank B
         └── MT103 message carries sender/receiver info automatically
\`\`\`

Identity data is embedded in the payment instruction. One system, one message, done.

### Stablecoin Transfer (Today's Patchwork)

\`\`\`
VASP A → Blockchain → VASP B
    │                    │
    └── Notabene? ───────┘  (maybe)
    └── Sumsub? ─────────┘  (maybe different provider)
    └── Manual email? ───┘  (still common)
\`\`\`

Identity data travels separately from the payment — if it travels at all. Fragmentation everywhere.

### Stablecoin Transfer (Clearing Network Model)

\`\`\`
VASP A → Clearing Network → VASP B
         └── IVMS-101 envelope assembled, encrypted, delivered
         └── Payment routed under policy
         └── Evidence bundle generated for both parties
\`\`\`

Identity data and payment travel together, with audit trail built in.

## Key Concepts

### Originator vs. Beneficiary

| Term | Who | Example |
| --- | --- | --- |
| Originator | The person sending money | Stefan Müller in Berlin |
| Beneficiary | The person receiving money | Nairobi Coffee Exports Ltd |
| Originating VASP | Sender's institution | Deutsche Payments GmbH |
| Beneficiary VASP | Receiver's institution | Kenya Bank Ltd |

### Pre-Transaction vs. Post-Transaction

The Travel Rule requires data exchange before or at the time of transfer — not after. This is different from traditional AML monitoring, which often happens post-hoc.

For stablecoin networks, this means:

- Compliance checks happen before funds move
- Transactions can be rejected before execution (not just flagged later)
- Both parties have the evidence before committing capital

## What Your Team Needs to Know

| Role | Key Concern | What Travel Rule Means |
| --- | --- | --- |
| Compliance | "Will this create regulatory risk?" | Proper IVMS-101 exchange = audit-ready evidence for every transaction |
| Product | "Will this slow down our UX?" | Pre-transaction checks add ~1-3 seconds; users see "verifying recipient" |
| Treasury | "Will this affect settlement times?" | No — Travel Rule is data exchange, not fund flow; settlement remains instant |
| Executive | "What's our exposure if we don't comply?" | Enforcement is active: EU TFR auto-rejects non-compliant transactions as of Dec 2024 |`,
  },
  {
    slug: 'launch-checklist',
    read_time_min: 14,
    sources: [
      { name: 'EU MiCA Framework', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R1114' },
      { name: 'Fireblocks Custody', url: 'https://www.fireblocks.com/' },
      { name: 'Circle Enterprise', url: 'https://www.circle.com/enterprise' },
      { name: 'Chainalysis Compliance', url: 'https://www.chainalysis.com/' },
      { name: 'Notabene Travel Rule', url: 'https://notabene.id/' },
    ],
    metadata_patch: {
      actionItems: [
        'Complete Layer 1 (License) before anything else — 6-18 months',
        'Secure custody infrastructure (Layer 2) in parallel with licensing',
        'Build compliance stack (Layer 5) before going live',
        'Layer 6 (Interoperability) is where SCN fits',
      ],
      difficulty: 'intermediate',
    },
    body: `# Launch Checklist

The full stack, explained simply.

Running stablecoin operations requires six foundational layers. Most FIs underestimate the scope — this guide helps you understand what's needed and who on your team should own each piece.

## The Full Stack

| Layer | What It Covers | Internal Owner |
| --- | --- | --- |
| 1. License | Legal authorization to operate | Legal / Compliance |
| 2. Custody | Secure key management and wallet infrastructure | CTO / Security |
| 3. Issuer Access | Stablecoin on/off-ramp relationships | Treasury / Ops |
| 4. Liquidity | Market making and fiat corridor management | Treasury |
| 5. Compliance Stack | KYC/AML, sanctions, transaction monitoring | Compliance |
| 6. Interoperability | Cross-FI routing and network access | Product / Compliance |

Layers 1-5 are prerequisites. Layer 6 is where the Stablecoin Clearing Network fits.

## Layer 1: License

What it is: Your legal right to offer stablecoin services — custody, transfer, exchange.

| Region | Framework | Key Requirements |
| --- | --- | --- |
| EU | MiCA (Dec 2024) | CASP authorization, capital requirements, governance |
| UK | FCA Registration | Cryptoasset registration, AML controls |
| US | State-by-state | NY BitLicense, state MTLs, FinCEN registration |
| Emerging Markets | Varies | Often EMI/PSP frameworks, sometimes crypto-specific |

**Timeline:** 6-18 months depending on jurisdiction.

**Key decision:** Apply in one jurisdiction first, then passport (EU) or expand.

## Layer 2: Custody

What it is: Secure storage and management of private keys. This is where stablecoins "live" when your FI holds them.

| Approach | Description | Trade-offs |
| --- | --- | --- |
| MPC (Multi-Party Computation) | Keys split across multiple parties | Most common for institutions; Fireblocks, Copper, etc. |
| HSM (Hardware Security Module) | Keys stored in tamper-proof hardware | High security, more complex ops |
| Qualified Custodian | Third party holds assets on your behalf | Simplest, but counterparty risk |
| Self-Custody | You manage everything | Maximum control, maximum responsibility |

**Key providers:** Fireblocks, Copper, BitGo, Anchorage, Coinbase Prime

**Timeline:** 2-6 months to implement

## Layer 3: Issuer Access

Direct relationships with stablecoin issuers (Circle, Tether) for minting and redemption.

Without issuer relationships, you pay spread on every on/off-ramp:

- **With issuer access:** Mint/redeem at par (0% spread)
- **Without:** Buy/sell on exchanges (0.1-0.5% spread)

**Key issuers:**
- Circle (USDC, EURC) — regulated, transparent reserves, strong institutional focus
- Tether (USDT) — largest by volume, wider exchange availability

**Timeline:** 2-4 weeks for account setup; ongoing compliance requirements

## Layer 4: Liquidity

The ability to move between stablecoins, chains, and fiat at scale without moving markets.

**Components:**
- Fiat corridors: Bank relationships for large fiat movements
- Cross-chain liquidity: Ability to source stablecoins on multiple chains
- Market making: Maintaining spreads on your own exchange/product
- Float management: Pre-funding for instant settlement

**Key challenge:** Stablecoin liquidity is fragmented across 10+ chains. Managing treasury across chains is operationally complex.

**Timeline:** Ongoing — liquidity operations are continuous, not one-time setup

## Layer 5: Compliance Stack

The systems that ensure every transaction meets regulatory requirements.

| Component | Purpose | Key Vendors |
| --- | --- | --- |
| KYC/KYB | Verify customer/business identity | Jumio, Onfido, Sumsub |
| Sanctions Screening | Check against OFAC, EU, UN lists | Chainalysis, Elliptic, TRM Labs |
| Transaction Monitoring | Flag suspicious patterns | Chainalysis, TRM, Flagright |
| Travel Rule | Exchange counterparty data on VASP-to-VASP transfers | Notabene, TRUST, 21Analytics |

**Key insight:** Most FIs have these components but struggle with interoperability — getting them to work together across counterparties.

**Timeline:** 3-6 months for full implementation

## Layer 6: Interoperability

The ability to send stablecoins to other FIs with compliance built in.

Layers 1-5 let you hold and manage stablecoins. But they don't solve:

- **Counterparty discovery:** How do you find other licensed FIs?
- **Travel Rule exchange:** How do you share compliance data before the transfer?
- **Cross-chain routing:** What if you're on Ethereum and they're on Tron?
- **Policy matching:** Can you even transact with this counterparty?

| Capability | Without Network | With Network |
| --- | --- | --- |
| Find counterparties | Manual BD, one-off deals | Directory of licensed FIs |
| Exchange Travel Rule data | Build N integrations | Single integration |
| Route cross-chain | Manage multiple rails | Abstracted routing |
| Pre-clear transactions | Post-hoc compliance | Pre-flight verification |

This is where the Stablecoin Clearing Network fits. RemiDe solves Layer 6 — routing, counterparty discovery, and Travel Rule exchange — so you can focus on Layers 1-5.

## Putting It Together

### Typical Timeline

| Phase | Duration | Layers |
| --- | --- | --- |
| Foundation | 6-12 months | License, Custody |
| Operations | 3-6 months | Issuer Access, Compliance Stack |
| Scale | Ongoing | Liquidity, Interoperability |

### Internal Ownership Summary

| Layer | Primary Owner | Secondary |
| --- | --- | --- |
| License | Legal | Compliance |
| Custody | CTO / Security | Ops |
| Issuer Access | Treasury | Ops |
| Liquidity | Treasury | Finance |
| Compliance Stack | Compliance | Legal |
| Interoperability | Product | Compliance |`,
  },
];

async function main() {
  console.log(`Migrating ${REAL_CONTENT.length} articles with real body content from institute.remide.xyz...`);

  for (const item of REAL_CONTENT) {
    const wordCount = item.body.split(/\s+/).length;
    const updates: Record<string, unknown> = {
      body: item.body,
      read_time_min: item.read_time_min ?? Math.ceil(wordCount / 200),
    };
    if (item.sources) updates.sources = item.sources;

    const { data: existing } = await supabase
      .from('institute_content')
      .select('metadata')
      .eq('slug', item.slug)
      .single();

    if (item.metadata_patch && existing) {
      updates.metadata = { ...(existing.metadata as Record<string, unknown>), ...item.metadata_patch };
    }

    const { error } = await supabase
      .from('institute_content')
      .update(updates)
      .eq('slug', item.slug);

    if (error) {
      console.error(`  FAIL ${item.slug}:`, error.message);
    } else {
      console.log(`  OK ${item.slug} (${wordCount} words, ${updates.read_time_min} min)`);
    }
  }

  console.log('Done.');
}

main();
