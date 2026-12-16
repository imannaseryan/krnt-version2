---
title: "什么是 BEP-20？BNB Smart Chain 代币标准详解"
description: "BEP-20 是 BNB Smart Chain 的代币标准——让 KRNT 等代币能与钱包、交易所和 DeFi 应用协同工作的规则手册。其工作原理，以及如何验证 BEP-20 合约。"
date: 2026-12-16
category: "技术与教育"
faq:
  - q: "KRNT 的官方合约地址是什么？"
    a: |
      在 BNB Smart Chain 上：0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B。在 Telegram 内部使用的 TON jetton 主合约是 EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-。在任何交易之前，务必核实完整地址——[验证指南](/token/verify/)展示了方法。
  - q: "KRNT 有转账税吗？它有多少位小数？"
    a: |
      KRNT 有 18 位小数，如 BscScan 上的合约所示。转账税未在白皮书 3.0 或 krnt.in 上说明；请直接在 BscScan 上读取合约的实时行为，不要依赖第三方追踪网站的保证。
---
<p class="lede">BEP-20 是 BNB Smart Chain 的代币标准：一套共享的技术规则手册，定义代币如何运作——余额如何追踪、转账如何进行，以及钱包与交易所如何读取它。KRNT 是一种 BEP-20 代币，这就是为什么它无需定制集成即可在标准的 BNB Smart Chain 钱包中和 PancakeSwap 上工作。</p>

## 标准是代币能“直接工作”的原因

没有标准，每种代币都需要自己的钱包支持、自己的交易所集成和自己的转账逻辑。代币标准通过规定一个通用接口来解决这个问题：一组每个合规代币合约都必须实现的功能。钱包、区块浏览器、去中心化交易所和投资组合追踪器只需针对该接口构建一次，每种合规代币就能立即与它们全部协同工作。

BEP-20 是 BNB Smart Chain 对这一理念的版本，与以太坊的 ERC-20 密切对应。如果你曾在以太坊上使用过 ERC-20 代币，BEP-20 会让你感到熟悉——相同的概念，运行在费用更低、区块时间更快的 BNB Smart Chain 上。

## BEP-20 合约实际上做什么

BEP-20 代币是一个智能合约——一个位于 BNB Smart Chain 上特定地址的程序。该合约保管账本：从钱包地址到余额的映射。当你“发送”代币时，你是在要求合约减少你记录的余额并增加接收者的余额。代币从不离开合约；改变的是账本条目。

标准接口包括诸如 `totalSupply`（存在多少代币）、`balanceOf`（某地址持有多少）、`transfer`（移动代币）以及 `approve`/`transferFrom`（让另一个合约代表你花费代币——去中心化交易所在兑换时使用的机制）等功能。它还定义事件，例如 `Transfer`，浏览器与追踪器监听这些事件以显示历史记录。

由此产生两个后果。第一，代币的身份是其合约地址，而不是其名称或标志——任何人都可以部署一个自称任何名称的合约。第二，授权值得尊重：授权一个恶意合约可能让它移动你的代币，这就是为什么[合约验证](/token/verify/)要在任何兑换之前进行。

## BEP-20 与 BEP-2 及 ERC-20 的区别

BNB Chain 历史上有两种代币标准。BEP-2 属于最初的 BNB Beacon Chain，现在已是遗留标准。BEP-20 是 BNB Smart Chain 的标准，这是与 EVM 兼容、DeFi 活动发生的链——PancakeSwap、大多数钱包的 BNB Smart Chain 模式以及 KRNT 都位于那里。ERC-20 是以太坊的等价标准；BEP-20 有意与之对应，以便工具与开发者技能能在两个生态系统之间转移。

当指南说“在 BNB Smart Chain（BEP-20）上发送 KRNT”时，它的意思是：在你的钱包中使用 BNB Smart Chain 网络，并使用代币合约 `0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B`。在错误网络上发送，是加密货币中最常见——也是最可避免的——用户错误之一。

## 在 BscScan 上读取 BEP-20 代币

BscScan 是 BNB Smart Chain 的区块浏览器，也是任何 BEP-20 代币的事实来源。在代币页面上，你可以读取总供应量、持有人分布、最近的转账以及合约本身。对于 KRNT，官方页面是 [bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b](https://bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b)。一个有用的习惯是：在相信任何网站——包括本站——上的任何代币摘要之前，打开它的 BscScan 页面，确认供应量与持有人与所述主张相符。我们的[受控供应详解](/insights/controlled-supply-explained/)展示了这一核查对 KRNT 的流通量上限如何运作。

## 为何 KRNT 是 BEP-20

BNB Smart Chain 为 KARNET 提供低交易成本、深厚的钱包与交易所支持，以及工作室工具已经针对的 EVM 环境。具体而言，BEP-20 意味着 KRNT 继承了整个兼容性界面：标准钱包显示它，PancakeSwap 交易它，浏览器索引它，[官方购买路径](/buy/)是一个预填链接，而不是定制集成。标准完成无聊的工作，让工作室能把精力花在产品上。

*来源：BNB Chain 关于 BEP-20 标准的文档；KARNET 白皮书 3.0 中关于 KRNT 参数的说明。仅供参考，不构成财务建议。*
