---
title: "What Is BEP-20? The BNB Smart Chain Token Standard Explained"
description: "BEP-20 is BNB Smart Chain's token standard — the rulebook that lets tokens like KRNT work with wallets, exchanges and DeFi apps. How it works and how to verify a BEP-20 contract."
date: 2026-12-16
category: "Technology & Education"
faq:
  - q: "What is the official KRNT contract address?"
    a: |
      On BNB Smart Chain: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B. The TON jetton master for use inside Telegram is EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-. Always verify the full address before any transaction — the [verification guide](/token/verify/) shows how.
  - q: "Does KRNT have a transfer tax, and how many decimals does it have?"
    a: |
      KRNT has 18 decimals, as shown by the contract on BscScan. A transfer tax is not stated in White Paper 3.0 or on krnt.in; read live contract behavior directly on BscScan and do not rely on guarantees from third-party trackers.
---
<p class="lede">BEP-20 is the token standard of BNB Smart Chain: a shared technical rulebook that defines how a token behaves — how balances are tracked, how transfers work, and how wallets and exchanges read it. KRNT is a BEP-20 token, which is why it works in standard BNB Smart Chain wallets and on PancakeSwap without custom integration.</p>

## Standards are why tokens "just work"

Without a standard, every token would need its own wallet support, its own exchange integration and its own transfer logic. A token standard solves this by specifying a common interface: a set of functions every compliant token contract must implement. Wallets, block explorers, decentralized exchanges and portfolio trackers are built against the interface once, and every compliant token works with all of them immediately.

BEP-20 is BNB Smart Chain's version of this idea, closely modeled on Ethereum's ERC-20. If you have used an ERC-20 token on Ethereum, BEP-20 will feel familiar — the same concepts, running on BNB Smart Chain with its lower fees and faster block times.

## What a BEP-20 contract actually does

A BEP-20 token is a smart contract — a program living at a specific address on BNB Smart Chain. The contract keeps the ledger: a mapping from wallet addresses to balances. When you "send" tokens, you are asking the contract to decrease your recorded balance and increase the recipient's. The tokens never leave the contract; the ledger entries change.

The standard interface includes functions such as `totalSupply` (how many tokens exist), `balanceOf` (how many an address holds), `transfer` (move tokens), and `approve`/`transferFrom` (let another contract spend tokens on your behalf — the mechanism decentralized exchanges use during swaps). It also defines events, such as `Transfer`, that explorers and trackers listen to in order to display history.

Two consequences follow. First, a token's identity is its contract address, not its name or logo — anyone can deploy a contract calling itself anything. Second, approvals deserve respect: approving a malicious contract can let it move your tokens, which is why [contract verification](/token/verify/) comes before any swap.

## BEP-20 versus BEP-2 and ERC-20

BNB Chain historically had two token standards. BEP-2 belonged to the original BNB Beacon Chain and is now legacy. BEP-20 is the standard of BNB Smart Chain, the EVM-compatible chain where DeFi activity happens — PancakeSwap, most wallets' BNB Smart Chain mode, and KRNT all live there. ERC-20 is Ethereum's equivalent; BEP-20 deliberately mirrors it so tooling and developer skills transfer between the two ecosystems.

When a guide says "send KRNT on BNB Smart Chain (BEP-20)", it means: use the BNB Smart Chain network in your wallet, and the token contract `0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B`. Sending on the wrong network is one of the most common — and most avoidable — user errors in crypto.

## Reading a BEP-20 token on BscScan

BscScan is BNB Smart Chain's block explorer, and it is the ground truth for any BEP-20 token. On a token page you can read the total supply, the holder distribution, recent transfers and the contract itself. For KRNT, the official page is [bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b](https://bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b). A useful habit: before trusting any token summary on any website — including this one — open its BscScan page and confirm the supply and holders match the claim. Our [controlled supply explainer](/insights/controlled-supply-explained/) shows how that check works for KRNT's circulation ceiling.

## Why KRNT is BEP-20

BNB Smart Chain gives KARNET low transaction costs, deep wallet and exchange support, and an EVM environment the studio's tooling already targets. BEP-20 specifically means KRNT inherits that whole compatibility surface: standard wallets display it, PancakeSwap trades it, explorers index it, and the [official buy route](/buy/) is a pre-filled link rather than a custom integration. The standard does the boring work so the studio can spend its effort on products.

*Sources: BNB Chain documentation on the BEP-20 standard; KARNET White Paper 3.0 for KRNT's parameters. Information, not financial advice.*
