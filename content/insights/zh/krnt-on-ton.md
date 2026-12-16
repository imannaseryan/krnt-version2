---
title: "KRNT 在 TON 上 — KARNET 为何运行双链（BNB + TON Jetton）"
description: "KRNT 存在于 BNB Smart Chain 上，同时以 TON jetton 形式用于 Telegram。为何需要双链、jetton 与 STON.fi 流动性池如何运作，以及如何安全验证两者。"
date: 2026-12-16
category: "技术与教育"
faq:
  - q: "KRNT 的官方合约地址是什么？"
    a: |
      在 BNB Smart Chain 上：0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B。在 Telegram 内部使用的 TON jetton 主合约是 EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-。在任何交易之前，务必核实完整地址——[验证指南](/token/verify/)展示了方法。
  - q: "我在哪里可以查看价格、持有人与合约？"
    a: |
      实时市场数据在 CoinMarketCap DexScan 上，合约记录在 BscScan 上；两者都从[事实表](/token/)链接。本站不发布自己的价格源，与事实表冲突的第三方数字应视为未经验证。
---
<p class="lede">KRNT 存在于两个网络上：作为 BNB Smart Chain 上的 BEP-20 代币——其官方权威记录——以及作为 TON 上的 jetton，为生态系统的 Telegram 场景而构建。双链不是重复；这是 KARNET 在遵守 Telegram 对机器人与 Mini App（小程序）仅限 TON 的规则的同时，保持一份官方代币记录的方式。本文解释每种呈现形式的作用、TON 流动性池是什么以及不是什么，以及如何无需相信任何人的截图来验证两者。</p>

## 为何需要 TON？

KARNET 的社区平台——KRNT 机器人、Mini App、任务、持有人验证——位于 Telegram 内部。Telegram 的机器人条款将已连接的机器人与 Mini App 限制在 TON 区块链上：在这些场景中推广或结算其他链的资产，有可能导致机器人与应用被移除。因此，一家在 Telegram 上构建的工作室只有两个选择：放弃 Telegram，或为 Telegram 场景在 TON 上呈现其代币。

KARNET 选择了后者。2026 年 11 月，KRNT jetton 在 TON 上铸造，总供应量数字与 BNB 代币相同，Mini App 转向了带服务器验证钱包证明的 TON Connect。持有人门槛与应用内余额现在读取链上真实的 jetton 余额。[BlockBazar Telegram 商店](https://blockbazar.com)接受 KRNT jetton 并提供 10% 折扣，在 TON 上结算。

## “以 BNB 为权威记录”是什么意思

BNB Smart Chain 合约——`0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B`——仍是 KRNT 的官方记录：总供应量、金库以及通过 PancakeSwap 的公开市场路径都以它为准。TON jetton 是为 Telegram 使用而作的呈现，而不是一个拥有自身代币经济学的第二种代币。[代币事实表](/token/)将两个地址并列列出，以便任何人都能对照链上浏览器进行核查。

这种分离呼应了生态系统已经采用的层级分离方式：工作室负责构建，金库负责管理资本，而 KRNT 是可交易层——在任何一条链上都[不是股权](/insights/krnt-is-not-equity/)。

## STON.fi 流动性池，实话实说

STON.fi 上存在一个 KRNT/GRAM 流动性池，STON.fi 是 TON 的主要去中心化交易所。它今天的作用是存在感与价格参考：它让 KRNT 在 TON 工具中可被发现和验证。它的规模必须直白说明——截至 2026-12-16，该池持有约 40 KRNT 和 1 GRAM，约合一美元的流动性，尚无交易。这不是一个深度市场。对如此小的池子进行兑换会剧烈推动价格，而这种池子显示的价格只是算术结果，不是市场裁决。

去中心化交易所的池子也带有智能合约风险，2026 年 12 月再次证明了这一点：STON.fi 在一次漏洞利用掏空数个小池子后暂停了池子，随后以金库出资的替代资金重新开放。KRNT 池不在被掏空的池子之列，但教训是通用的——在任何兑换之前，检查池子的实时状态，阅读界面显示的价格影响数字，并逐字核实 jetton 主合约地址。我们的[合约验证指南](/token/verify/)在 BNB 上走完同样的纪律流程。

## 如何在 TON 上验证 KRNT

1. 在 Tonviewer 上打开 jetton 主合约：`EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-`——将其与[事实表](/token/)对照，而不是与别人发给你的消息对照。
2. 检查池子：STON.fi 的 KRNT/GRAM 交易对在 Tonviewer 与 DexScreener 上可见；在相信任何显示价格之前，先确认池中数量。
3. 在你的 TON 钱包中，确认你持有的代币显示相同的主合约地址。jetton 钱包归属于一个主合约；名称相似但主合约不同的，是另一种毫无价值的代币。
4. 在 Telegram 内部，只信任官方机器人与 Mini App 在 TON Connect 验证后显示的余额。

## 一段话说清设计

BNB Smart Chain 是 KRNT 的官方记录、金库与公开市场所在之处。TON 是 KRNT 在 Telegram 内部运作之处——验证、余额与商店支付——并遵循 Telegram 自身的规则。受控流通同时管辖两者：[≈33% 对外上限](/insights/controlled-supply-explained/)是一项关于生态系统计划让多少供应量流通的政策，在任何链上都适用。两种呈现，一种代币，一张事实表——而其上的每一个地址都可由任何人核查，这正是要点所在。
