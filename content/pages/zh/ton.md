---
title: "TON 上的 KRNT — Jetton、STON.fi 资金池与 Telegram 参与"
description: "供 Telegram 使用的 KRNT TON Jetton：官方 Jetton 主合约地址、如实陈述的 STON.fi KRNT/GRAM 资金池、验证步骤，以及如何通过 KRNT 机器人与 Mini App 参与。"
---
<p class="eyebrow">KRNT 代币 · TON 网络</p>

# TON 上的 KRNT：一种代币，两个网络。

<p class="lede">KRNT 的权威记录是其在 BNB Smart Chain 上的 BEP-20 合约。而对于 Telegram——KRNT 机器人、Mini App（小程序）与 BlockBazar Telegram 商店所在之地——KRNT 还以 <strong>TON 上的 Jetton</strong> 形式存在。本页列出官方 TON 地址、如实陈述流动性池的真实规模，并说明如何自行验证一切。</p>

## 官方 TON 地址

| 项目 | 官方数值 |
|---|---|
| Jetton 主合约 | `EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-` |
| Tonviewer 上的 Jetton | [tonviewer.com/EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-](https://tonviewer.com/EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-) |
| STON.fi 资金池 (LP) | `EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI` |
| Tonviewer 上的资金池 | [tonviewer.com/EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI](https://tonviewer.com/EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI) |
| DexScreener 上的交易对 | [dexscreener.com/ton/eqdjr9mw58wbe8-aisvnzvpglwvut92xw2gf_512yqzs-6ji](https://dexscreener.com/ton/eqdjr9mw58wbe8-aisvnzvpglwvut92xw2gf_512yqzs-6ji) |
| 权威记录 (BNB) | `0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B` |

该 Jetton 于 2026 年 11 月铸造，供应量数字与主供应量完全镜像。它是供 Telegram 界面使用的表示形式，而不是具有独立经济模型的第二种代币：总供应量、金库与公开市场路径均以[事实表](/token/)上的 BNB 合约为准。

## 为何存在 TON 表示形式

Telegram 的机器人条款将已连接机器人与 Mini App 限制在 TON 区块链上：在这些界面内推广或结算其他链的资产，存在机器人与应用被移除的风险。KARNET 的社区平台位于 Telegram 内部，因此生态系统在 TON 上表示 KRNT 以供 Telegram 使用——持币者验证、应用内余额与商店支付均读取链上真实的 Jetton 余额——而 BNB Smart Chain 仍是 Telegram 之外的官方记录。[TON 上的 KRNT：为何需要两条链](/insights/krnt-on-ton/)完整解释了这一设计。

## STON.fi 资金池，如实陈述

STON.fi 上存在一个 KRNT/GRAM 流动性池，STON.fi 是 TON 的主要去中心化交易所。它今天的作用是存在与价格参考：它使 KRNT 在 TON 工具中可被发现与验证。其规模如实陈述如下：截至 2026-12-16，该资金池持有 **≈40 KRNT 与 1 GRAM——约一美元的流动性——零交易**。这不是一个深厚的市场。针对如此小的资金池进行兑换会剧烈推动价格，而此类资金池显示的价格是算术结果，不是市场裁决。

去中心化交易所（DEX）资金池也存在智能合约风险，而 2026 年 12 月再次证明了这一点：STON.fi 在一次漏洞事件抽干数个小资金池后暂停了资金池，随后以金库出资的替代资金重新开放。KRNT 资金池不在被抽干之列，但教训具有普遍性——任何兑换前，请检查资金池的实时状态、阅读界面显示的价格影响数字，并逐字验证 Jetton 主合约地址。

## 如何在 TON 上验证 KRNT

1. **在 Tonviewer 上打开 Jetton 主合约** — `EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-` — 并将其与本页或[事实表](/token/)进行比较，而不是与某人发给您的消息进行比较。
2. **在信任价格之前先检查资金池。** STON.fi KRNT/GRAM 交易对可在 Tonviewer 与 DexScreener 上查看；请先确认池中金额。
3. **检查您钱包的主合约。** 在您的 TON 钱包中，确认您持有的代币显示相同的主合约地址。Jetton 钱包归属于一个主合约；名称仿冒但主合约不同的代币，是另一种毫无价值的代币。
4. **只信任经验证的应用内余额。** 在 Telegram 内部，只信任官方机器人与 Mini App 在 TON Connect 验证后显示的余额。[BNB 上的合约验证](/token/verify/)所适用的同一纪律在此同样适用。

## 通过 Telegram 参与

- **KRNT 机器人** — [t.me/krntcoin_bot](https://t.me/krntcoin_bot)：合约核查、任意代币安全扫描、任务与社区工具。
- **KRNT Mini App** — 从机器人打开：TON Connect 钱包验证、持币者专属房间、游戏与 XP 赛季。
- **BlockBazar Telegram 商店** — [t.me/blockbazarbot](https://t.me/blockbazarbot)：在 TON 上结算的数字产品；KRNT Jetton 可享受 10% 折扣。
- **频道与社区** — [t.me/krntcoin](https://t.me/krntcoin)，用于官方公告。

<div class="warn">
<p><strong>风险声明。</strong>KRNT 在每个网络上都波动较大，价格可能上涨，也可能下跌。TON 资金池流动性单薄，意味着显示的价格不是退出保证。本页任何内容均不构成财务建议。团队从不索取助记词或私钥——任何索取者都是骗子。参与前请阅读<a href="/risk/">风险页面</a>。</p>
</div>
