#!/usr/bin/env node
/**
 * Updates the pre-swift-moment article body in Supabase
 * with the full original content including Mintlify components
 * (AccordionGroup, :::highlight, checkmark lists).
 *
 * Run: node scripts/update-pre-swift.mjs
 */

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://cydzgjrvcclkigcizddc.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
);

const BODY = `# The Pre-SWIFT Moment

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

That's exactly how it worked back then. Telegram users could only message Telegram users. WhatsApp to WhatsApp. **Walled gardens everywhere.**

Then in 1995, **SMTP** came along and standardized messaging for everyone. Suddenly, we were interoperable.

**Interoperability.** It is as hard to achieve as it is to pronounce.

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

<AccordionGroup>
  <Accordion title="Blocker #1: Travel Rule Compliance" defaultOpen>
Over 100 countries have adopted the Travel Rule. It requires that every VASP-to-VASP transaction includes data about who the sender and beneficiary are.

The problem? Despite solutions like Notabene and Tracer, there are still blank fields. And many implementations aren't interoperable - different frameworks, different standards.

Why did this happen? Because regulators said, "You need a Travel Rule solution to get licensed." So everyone rushed to integrate, but only at the lowest tier.

The result? Companies only send first-party transactions. You don't need Travel Rule if you're sending from yourself to yourself. **The whole implementation becomes fictional.**
  </Accordion>
  <Accordion title="Blocker #2: Infrastructure Fragmentation">
Stablecoins did not unify the rails. They multiplied them.

Each blockchain is its own operational universe:

- Different wallet stacks and custody integrations
- Different RPC providers and failure modes
- Different confirmation semantics and finality
- Different token standards, bridging risks, and smart contract assumptions

For a financial institution, this turns into an infrastructure tax. You do not just integrate stablecoins. You integrate a growing matrix of chains, issuers, custody systems, and operational controls.

The result is predictable: teams either stay on one chain and one setup, or they build bespoke plumbing that does not generalize. Adoption stalls because the marginal cost of adding the next chain is still high.
  </Accordion>
  <Accordion title="Blocker #3: Liquidity Fragmentation">
Every local currency will likely have multiple stablecoins. Each stablecoin will support multiple chains.

Now imagine being a bank that needs liquidity in dozens of places at once.

In traditional banking, it is one core system. Moving numbers between internal accounts is operationally cheap.

On blockchains, you're moving real money. You pay gas every time. Liquidity has to be pre-positioned, monitored, and rebalanced. It is a completely different level of treasury operations - and most financial institutions have not grasped what it will take to adapt.
  </Accordion>
  <Accordion title="Blocker #4: Irreversibility">
Do you send test transactions before transferring to a new wallet?

I always do. Because I once lost money by mistyping a zero. Now I hate numbers and letters together.

Any CFO or treasury manager sending large amounts feels this risk. **There's no undo button.**

For smart contracts, public verification, and issuance - immutability is a feature. For consumers and bank operations - **it's a liability.**
  </Accordion>
  <Accordion title="Blocker #5: Privacy Exposure">
Public blockchains expose everything. Computers can trace every transaction you make.

Banks promised us when we signed up that they'd protect our transaction privacy. What we pay for, how we use our money - confidential.

But public blockchains expose all of it. **That's a fundamental conflict we need to resolve.**
  </Accordion>
</AccordionGroup>

## Why Is This Happening?

**Gravity.**

The big players - Visa, Mastercard, JP Morgan - have huge existing client bases. Upselling is easy. Cross-selling is easy. Building something unrelated to your core business? Hard.

Tether competes with Circle. USDT will never be compatible with USDC. Everyone is racing to capture as much market as possible because we're in the early adoption phase. Everyone hunts for their own territory.

- Issuers push stablecoins
- Foundations push blockchains
- Orchestrators tax the gap

But here's what's coming: **financial institutions will internalize stablecoin infrastructure.** Banks will pick Fireblocks, Copper, whatever infrastructure they want. They'll work directly with Tether and Circle. And swapping fiat to stablecoins will cost zero.

Then the question becomes: **how do institutions interoperate?**

## The SWIFT Parallel

1975 is when SWIFT fixed this exact problem for banks.

Fifty years ago, banks built bilateral connections to each other. They used Telex, basically telegraph messaging, in different formats. "We're sending you this much. Update your ledger." Chaos.

For the last four years, I built a VASP in Europe. Every time I opened a remittance corridor to a new country, I had to find a new partner, integrate a separate API, and optimize it individually.

My roadmap for next year was packed with integrations. Not product innovation - **just plumbing.**

That's exactly what SWIFT looked like before 1975. They solved it with unified messaging.

**We're in the pre-SWIFT moment for stablecoins.** It hasn't happened yet. But it will.

## What "Good" Must Look Like

If SWIFT were invented today, it would be:

✓ **Chain-agnostic** — Works across any blockchain
✓ **Stablecoin-agnostic** — Not locked to one issuer
✓ **Fiat-agnostic** — Bridges traditional and crypto rails
✓ **Travel Rule native** — Compliance embedded in the DNA

One thing we hated about SWIFT: I could send you €5,000, and if you're in an emerging market and I'm in a developed one, your bank blocks it. They call you. "Who is this person? Prove you're legitimate." You prepare documents. A week later, they decline. Your money returns in a month.

So we need **policies**. Every compliance officer should define how they want to receive money - from which geographies, which fintechs, under which compliance levels, at which volumes.

The recipient sets the rules. We do a **pre-flight check**: green light or red light, before the transaction happens.

## The Call to Action

**Don't build integrations. Join networks.**

That's always been the most efficient path. Protocols that unify are protocols that scale.

Instead of many deals and many APIs—one connection. Travel Rule inside. Cheap, efficient, and opens many more corridors.

We're building a world where **global money movement is as simple as messaging.**

That's the best user experience possible. And we'll get there in three to five years.

Money should be compliant, instant, and accessible to everyone—so "economic inclusion" stops being a buzzword.

## The Market Forces

<AccordionGroup>
  <Accordion title="Global Regulatory Enforcement Wave" defaultOpen>
- **EU MiCA** fully operational December 30, 2024 covering all 27 member states
- **Travel Rule** enforcement in 100+ jurisdictions globally
- **US GENIUS Act** passed July 2025, enabling banks to custody/issue stablecoins
  </Accordion>
  <Accordion title="Institutional Adoption Inflection Point">
- **90%** of banks using or planning stablecoin integration (Fireblocks 2025 survey)
- DBS, MUFG, SMBC, Mizuho building stablecoin cross-border systems
- Visa Tokenized Asset Platform launching 2025 for banks to issue stablecoins
- **49%** of 300 financial institutions globally report using stablecoins today
  </Accordion>
  <Accordion title="Trillion-Dollar Market Expansion">
- Current supply **$189B** heading toward all-time highs
- Cross-border B2B flows: **$31.6T → $50T by 2032**
- Citi forecasts stablecoins could reach **$1.9T to $4T by 2030**
  </Accordion>
  <Accordion title="The Fragmentation Crisis">
- **USDC**: $76B spread across 10+ blockchains (Ethereum 64%, Solana 15%, Arbitrum 11%)
- **USDT**: $125B (66% of stablecoin supply) distributed across multiple chains
- **No unified routing layer** exists between isolated liquidity pools
- Remittance fees average **6.35%** globally (vs G20 target 3%)
  </Accordion>
  <Accordion title="Network Effects Window Closing">
- SWIFT adoption study: early network members gained **7-10% performance advantage**
- Stripe acquired Bridge for **$1.1B** (~10x in 1 year) — validates stablecoin infrastructure timing
- First-mover advantage is critical; winner-take-most dynamics in payment networks
  </Accordion>
</AccordionGroup>

:::highlight purple
### Ready for Implementation?

Explore practical guides for building stablecoin operations
[Go to "How To" Part](/perspectives)

---

Book a 15-minute call to discuss how Stablecoin Clearing fits your institution
[Book Discovery Call](https://calendly.com/remide/remide-discovery-call)

---

Questions? Reach out to Anton | CEO @ RemiDe
[anton@remide.xyz](mailto:anton@remide.xyz)
:::`;

async function main() {
  console.log('Updating pre-swift-moment body with full Mintlify content...');

  const { data, error } = await supabase
    .from('institute_content')
    .update({ body: BODY })
    .eq('slug', 'pre-swift-moment')
    .select('id, slug, title');

  if (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }

  console.log('Updated:', data);
  console.log('Done. Visit /research/pre-swift-moment to see accordions + highlight blocks.');
}

main();
