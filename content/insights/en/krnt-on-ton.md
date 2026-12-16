---
title: "KRNT on TON — Why KARNET Runs Two Chains (BNB + TON Jetton)"
description: "KRNT lives on BNB Smart Chain and as a TON jetton for Telegram. Why two chains, how the jetton and STON.fi pool work, and how to verify both safely."
date: 2026-12-16
category: "Technology & Education"
faq:
  - q: "What is the official KRNT contract address?"
    a: |
      On BNB Smart Chain: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B. The TON jetton master for use inside Telegram is EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-. Always verify the full address before any transaction — the [verification guide](/token/verify/) shows how.
  - q: "Where can I check the price, holders and contract?"
    a: |
      Live market data is on CoinMarketCap DexScan and the contract record is on BscScan; both are linked from the [fact sheet](/token/). This site does not publish its own price feed, and third-party figures that conflict with the fact sheet should be treated as unverified.
---
<p class="lede">KRNT exists on two networks: as a BEP-20 token on BNB Smart Chain — its canonical record — and as a jetton on TON, built for the ecosystem's Telegram surfaces. Two chains is not duplication; it is how KARNET stays compliant with Telegram's TON-only rules for bots and Mini Apps while keeping one official token record. This article explains what each representation does, what the TON liquidity pool is and is not, and how to verify both without trusting anyone's screenshot.</p>

## Why TON at all?

KARNET's community platform — the KRNT bot, the Mini App, quests, holder verification — lives inside Telegram. Telegram's Bot Terms restrict connected bots and Mini Apps to the TON blockchain: promoting or settling other chains' assets inside those surfaces risks removal of the bot and the app. A studio that builds on Telegram therefore has two choices: abandon Telegram, or represent its token on TON for Telegram surfaces.

KARNET chose the second. In November 2026 the KRNT jetton was minted on TON with the same total supply figure as the BNB token, and the Mini App moved to TON Connect with server-verified wallet proof. Holder gating and in-app balances now read real jetton balances on-chain. The [BlockBazar Telegram shop](https://blockbazar.com) accepts the KRNT jetton at a 10% discount, settled on TON.

## What "canonical on BNB" means

The BNB Smart Chain contract — `0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B` — remains KRNT's official record: total supply, treasury and the public market route through PancakeSwap all reference it. The TON jetton is a representation for Telegram use, not a second token with its own economics. The [token fact sheet](/token/) lists both addresses side by side so anyone can check them against the chain explorers.

This separation mirrors how the ecosystem already separates layers: the studio builds, the treasury manages capital, and KRNT is the tradable layer — [not equity](/insights/krnt-is-not-equity/), on either chain.

## The STON.fi pool, honestly

A KRNT/GRAM liquidity pool exists on STON.fi, TON's main decentralized exchange. Its job today is presence and price reference: it makes KRNT discoverable and verifiable inside TON tooling. Its size must be stated plainly — as of 2026-12-16 the pool holds roughly 40 KRNT and 1 GRAM, about one dollar of liquidity, with no trades yet. That is not a deep market. A swap against a pool that small moves the price violently, and the price such a pool displays is arithmetic, not a market verdict.

DEX pools also carry smart-contract risk, and December 2026 proved it again: STON.fi paused pools after an exploit drained several small pools, then reopened them with treasury-funded replacements. The KRNT pool was not among the drained pools, but the lesson generalizes — before any swap, check the pool's live status, read the price-impact figure the interface shows, and verify the jetton master address character by character. Our [contract verification guide](/token/verify/) walks through the same discipline on BNB.

## How to verify KRNT on TON

1. Open the jetton master on Tonviewer: `EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-` — compare it against the [fact sheet](/token/), not against a message someone sent you.
2. Check the pool: the STON.fi KRNT/GRAM pair is visible on Tonviewer and DexScreener; confirm pooled amounts before trusting any displayed price.
3. In your TON wallet, confirm the token you hold shows the same master address. A jetton wallet belongs to a master; a lookalike name with a different master is a different, worthless token.
4. Inside Telegram, only trust balances shown by the official bot and Mini App after TON Connect verification.

## The design in one paragraph

BNB Smart Chain is where KRNT's official record, treasury and public market live. TON is where KRNT works inside Telegram — verification, balances and shop payments — under Telegram's own rules. Controlled circulation governs both: the [≈33% external ceiling](/insights/controlled-supply-explained/) is a policy about how much supply the ecosystem intends to circulate, on any chain. Two representations, one token, one fact sheet — and every address on it checkable by anyone, which is the point.
