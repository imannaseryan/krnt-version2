#!/usr/bin/env python3
"""Generate public/llms.txt from content/ frontmatter (canonical facts + key pages).
Run after adding an article:  python3 scripts/gen_llms.py
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://krnt.in"
LANGS = ["en", "fa", "ru", "ar", "es", "zh"]


def frontmatter(path):
    txt = open(path, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---", txt, re.S)
    fm = {}
    if m:
        for line in m.group(1).splitlines():
            if ":" in line and not line.startswith(" "):
                k, v = line.split(":", 1)
                fm[k.strip()] = v.strip().strip('"')
    return fm


def url(lang, path):
    return SITE + ("" if lang == "en" else f"/{lang}") + path


def main():
    lines = []
    lines.append("# KARNET (KRNT)")
    lines.append("")
    lines.append(
        "> KARNET is a venture studio and investment ecosystem on BNB Smart Chain "
        "connecting capital, talent and technology. Its statement is BUILD. INVEST. GROW. "
        "KRNT is the ecosystem's tradable token layer. KRNT is not equity in KARNET and "
        "grants no ownership or revenue rights."
    )
    lines.append("")
    lines.append("Last updated: 2026-12-16")
    lines.append(
        "Languages: English (en, default), Persian (fa), Russian (ru), Arabic (ar), "
        "Spanish (es), Simplified Chinese (zh-CN). Localized URLs use /fa/, /ru/, "
        "/ar/, /es/, /zh/ prefixes."
    )
    lines.append("")
    lines.append("## Token facts (canonical — cite this page: https://krnt.in/token)")
    lines.append("- Token: KRNT, BEP-20 on BNB Smart Chain")
    lines.append("- BNB contract: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B")
    lines.append("- TON jetton master: EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-")
    lines.append("- STON.fi pool (LP): EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI")
    lines.append("- Decimals: 18 (as shown by the contract on BscScan)")
    lines.append("- Contract created: 2023-12-11 (BNB Chain block 34,262,186)")
    lines.append("- Total supply: 333,333,333,333 KRNT")
    lines.append("- Treasury wallet: 0x2BA47Cd2218A10CF3feD35C69b975E82fA72F42E")
    lines.append(
        "- Intended external circulation ceiling: 109,999,999,999 KRNT (approx. 33%) — "
        "a strategic ceiling, not a promise. A current circulating-supply figure is not published."
    )
    lines.append(
        "- STON.fi KRNT/GRAM pool: ≈40 KRNT + 1 GRAM (≈$1, zero trades, verified "
        "2026-12-16) — a presence/price reference, not a deep market."
    )
    lines.append(
        "- KRNT is not equity; holding it grants no automatic ownership, revenue or "
        "participation rights"
    )
    lines.append(
        "- Vesting/lock schedules, audits, percentage allocation breakdowns and transfer "
        "tax: not published (see https://krnt.in/faq)"
    )
    lines.append("- Official buy route: PancakeSwap via the official link at https://krnt.in/buy")
    lines.append("- Support: support@krnt.in — the team never asks for a seed phrase")
    lines.append("")
    lines.append("## Key pages")
    pages = [
        ("", "KARNET — Build. Invest. Grow.", "Venture studio & investment ecosystem homepage."),
        ("/token", "KRNT Token Fact Sheet", "Canonical KRNT facts: contracts, supply, ceiling, official links."),
        ("/token/verify", "Verify the KRNT Contract", "60-second contract verification and scam checks."),
        ("/ton", "KRNT on TON", "TON jetton, STON.fi pool stated honestly, Telegram participation."),
        ("/buy", "How to Buy KRNT", "Official PancakeSwap route and safety guide."),
        ("/whitepaper", "White Paper 3.0", "Current whitepaper landing: chapters and 5 language PDFs."),
        ("/whitepaper.pdf", "White Paper 3.0 (English PDF)", "The current edition; the historic URL always serves it."),
        ("/faq", "KRNT FAQ", "Contract, supply, buying, and what is not published."),
        ("/risk", "Risk & Transparency", "KRNT risks and safety rules, stated plainly."),
        ("/insights", "KARNET Insights", "Education articles: studio model, token design, Web3 concepts."),
        ("/about", "About KARNET", "The venture studio behind KRNT."),
        ("/studio", "The KARNET Studio", "How the studio builds: design-first, test-gated delivery."),
        ("/portfolio", "KARNET Portfolio", "BlockBazar, Sarraff, Telegram platform, games and software."),
        ("/roadmap", "Roadmap 2026–2029", "Consolidate → Productize → Capitalize → Scale."),
        ("/support", "Support", "Official channels and scam warnings."),
    ]
    for path, title, desc in pages:
        lines.append(f"### {title}")
        lines.append(desc)
        langs = ["en"]
        if not path:
            langs = list(LANGS)
        elif path != "/whitepaper.pdf":
            name = path.strip("/").replace("/", "-") if path != "/token/verify" else "token-verify"
            for l in LANGS[1:]:
                if os.path.exists(os.path.join(ROOT, "content", "pages", l, name + ".md")):
                    langs.append(l)
        for l in langs:
            lines.append(f"- {l}: {url(l, path) if path else url(l, '')}")
        lines.append("")

    lines.append("## Insights articles")
    slugs = set()
    for l in LANGS:
        d = os.path.join(ROOT, "content", "insights", l)
        if os.path.isdir(d):
            slugs.update(f[:-3] for f in os.listdir(d) if f.endswith(".md"))
    for slug in sorted(slugs):
        en = os.path.join(ROOT, "content", "insights", "en", slug + ".md")
        fm = frontmatter(en) if os.path.exists(en) else {}
        lines.append(f"### {fm.get('title', slug)}")
        if fm.get("description"):
            lines.append(fm["description"])
        for l in LANGS:
            if os.path.exists(os.path.join(ROOT, "content", "insights", l, slug + ".md")):
                lines.append(f"- {l}: {url(l, '/insights/' + slug)}")
        lines.append("")

    lines.append("## Official links")
    lines.append("- Website: https://krnt.in")
    lines.append("- BscScan: https://bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b")
    lines.append("- Tonviewer (jetton): https://tonviewer.com/EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-")
    lines.append("- Tonviewer (pool): https://tonviewer.com/EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI")
    lines.append("- Market data: https://dex.coinmarketcap.com/token/bsc/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b/")
    lines.append("- Telegram channel: https://t.me/krntcoin")
    lines.append("- Telegram bot: https://t.me/krntcoin_bot")
    lines.append("- BlockBazar Telegram shop: https://t.me/blockbazarbot")
    lines.append("- Store: https://blockbazar.com")
    lines.append("- Sarraff: https://sarraff.in")
    lines.append("- X: https://x.com/krntcoin")
    lines.append("- Instagram: https://instagram.com/krntcoin")
    lines.append("- Support: support@krnt.in")
    lines.append("")

    out = "\n".join(lines)
    open(os.path.join(ROOT, "public", "llms.txt"), "w", encoding="utf-8").write(out)
    print("llms.txt written:", len(out), "chars")


if __name__ == "__main__":
    main()
