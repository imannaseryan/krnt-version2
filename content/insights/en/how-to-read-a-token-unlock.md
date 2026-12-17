---
title: "How to Read a Token Unlock Schedule"
description: "A token unlock is not a sale. How to read vesting schedules properly: total vs circulating supply, cliff vs linear vesting, who receives the tokens, and how to size an unlock against circulating supply and liquidity."
date: 2026-12-17
category: "Transparency & Trust"
keywords: [token unlock, vesting schedule, cliff, linear vesting, circulating supply]
faq:
  - q: "Does a token unlock mean the price will fall?"
    a: |
      No one can know that in advance. An unlock only makes tokens transferable; it does not sell them. What matters is the size of the unlock compared with circulating supply and with real liquidity and volume, who receives the tokens, and what those holders actually do. We do not give price predictions or financial advice — for any token, including KRNT.
  - q: "Does KRNT publish a token unlock or vesting schedule?"
    a: |
      No. KRNT's vesting and lock schedules are not published, and this article does not invent one. KRNT has a fixed supply of 333,333,333,333 with intended external circulation capped near 33% (≈110 billion). See [controlled supply explained](/insights/controlled-supply-explained/) and the [token fact sheet](/token/), or ask [support@krnt.in](mailto:support@krnt.in).
---
<p class="lede">Every few weeks a headline announces a project is about to "unlock" millions of tokens, and discussion splits into panic and dismissal. Both skip the useful step: reading the schedule. An unlock is mechanical — locked tokens become transferable. Whether it matters depends on checkable numbers: how much, compared with what, to whom, verified where.</p>

## An unlock is not a sale

An unlock means a lock or vesting restriction expires; tokens can move. It does not mean anyone sells: holders may sell, hold, stake, add liquidity, or move tokens to another wallet they control. The honest question is narrower — how large is the newly transferable amount compared with the market that would have to absorb it *if* sold? That comparison is the whole skill.

## Total supply vs circulating supply

An unlock number means nothing without its denominator:

- **Total supply** — every token that exists (KRNT: fixed at 333,333,333,333; see the [token fact sheet](/token/)).
- **Circulating supply** — tokens in public hands, tradable now. This denominator matters: new supply competes with circulating supply, not locked tokens.

Projects often quote unlocks as a small share of *total* supply, which flatters the number; always recompute against circulating supply. [Controlled supply explained](/insights/controlled-supply-explained/) shows how these figures relate — and why a ceiling like KRNT's intended ~33% is a policy boundary, not a release calendar.

## Cliff vs linear vesting

Vesting releases locked tokens over time, in two main shapes:

| Shape | How it works | What to watch |
|---|---|---|
| Cliff | Nothing until a date, then a lump at once | The cliff date — one large event |
| Linear | Gradual release, e.g. monthly over a period | Rate per period, not one date |

Many schedules combine both — a 12-month cliff, then 24 months linear, say. Note cliff date and size, the rate after it, and the end date. A fast linear schedule can move more supply in a quarter than a dramatic cliff in a day: shape beats headline date.

## Who receives the tokens?

An unlock to a community pool and one to early investors are different events, same name. Typical recipients: team, early investors, advisors, ecosystem funds, liquidity allocations — schedules usually name the category if not wallets. Long-term holder or financial seller? Category plus size beats size alone.

## Size it against circulating supply: a worked example

Hypothetical ExampleCoin: total 1,000,000,000; circulating 200,000,000; upcoming unlock 10,000,000 to early investors.

Against total supply that is 1% — trivial-sounding. Against circulating supply it is 10,000,000 ÷ 200,000,000 = **5%**: if every recipient sold, the market must absorb 5% more tradable supply. Same unlock, two readings; the second is honest. At 2,000,000 it would be 1% of circulating — often absorbable daily. No magic threshold exists; the habit matters: divide by circulating, distrust total-only math.

## Compare it with liquidity and volume

Circulating supply gives relative size; liquidity and volume give capacity. At 3,000,000 units traded daily in thin books, a 10,000,000 unlock exceeds three days of volume — meaningful if sold fast. At 50,000,000 daily with deep books, it is a fifth of a day. Check the actual pair, not headline market cap: one shallow pool absorbs far less than market cap suggests. Liquidity supports orderly trading, never an exit price — see [KRNT is not equity](/insights/krnt-is-not-equity/).

## Verify: documents first, then the chain

First, project documents: whitepaper/tokenomics should state allocations, cliff/vesting terms, ideally contract addresses. Second, the chain: vesting is usually enforced by a smart contract whose balance, releases and beneficiary wallets are public. An on-chain-verifiable schedule beats a polished graphic. If documents and contract disagree, trust the contract — the disagreement is itself information. Third-party calendars are secondary; check them against the contract.

## What this means for KRNT

Plainly: **KRNT's vesting and lock schedules are not published.** White Paper 3.0 gives no allocation percentages or release calendar; KARNET will not invent one. Published instead: the supply frame — fixed total 333,333,333,333 KRNT; intended external circulation capped near 33% (≈110 billion); the rest in treasury and strategic structures ([controlled supply explained](/insights/controlled-supply-explained/)). A ceiling is not an unlock schedule, and KRNT is not equity — no ownership or revenue rights ([KRNT is not equity](/insights/krnt-is-not-equity/)). How the [studio](/studio/) sequences products against this frame: [token fact sheet](/token/). For unpublished figures ask [support@krnt.in](mailto:support@krnt.in), not third-party trackers.

## Checklist: any unlock in five minutes

- ☐ Unlock amount as a percentage of **circulating** supply (not just total)?
- ☐ Cliff event, or one step of linear release? Rate after it?
- ☐ Who receives it — team, investors, advisors, ecosystem, liquidity?
- ☐ Amount vs recent daily volume and actual pair depth?
- ☐ Verifiable in project documents **and** an on-chain vesting contract?
- ☐ Are you treating "unlock" as "sale" without evidence of selling?

Run these six checks and most headlines become a sized, sourced, comparable number — the standard KARNET holds its own disclosures to: publish the verifiable, state plainly what is not published, let readers check the chain.

*Sources: White Paper 3.0 (December 2026); KARNET knowledge base, verified 2026-11-16. ExampleCoin figures are hypothetical. Information, not financial advice.*
