#!/usr/bin/env python3
"""Generate 1200x630 Open Graph cards in the krnt.in design language
(green-black #0A0F0D, blueprint grid, mint #21D39A, grotesque type).

Reads article titles from content/insights/<lang>/*.md frontmatter.
Run after adding an article:  python3 scripts/gen_og.py
"""
import os
import re
import textwrap

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "og")
W, H = 1200, 630
BG = (10, 15, 13)
FG = (237, 248, 243)
MUTED = (145, 163, 156)
MINT = (33, 211, 154)
LINE = (28, 42, 36)

SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SANS_R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
YEKAN = os.path.join(ROOT, "public", "fonts", "YekanBakh.ttf")


CJK_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
]


def font_for(lang, size, bold=True):
    if lang in ("fa", "ar"):
        return ImageFont.truetype(YEKAN, size)
    if lang == "zh":
        for cand in CJK_CANDIDATES:
            if os.path.exists(cand):
                # TTC face order: JP, KR, SC, TC, HK — index 2 = Simplified Chinese.
                return ImageFont.truetype(cand, size, index=2)
        raise SystemExit("No CJK font found; install fonts-noto-cjk")
    return ImageFont.truetype(SANS if bold else SANS_R, size)


def base():
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    for x in range(0, W, 64):
        d.line([(x, 0), (x, H)], fill=LINE, width=1)
    for y in range(0, H, 64):
        d.line([(0, y), (W, y)], fill=LINE, width=1)
    # mint accent bar
    d.rectangle([0, 0, 10, H], fill=MINT)
    return img, d


def wrap(d, text, font, max_w, lang):
    if lang == "zh":
        # No word spaces: wrap per character.
        lines, cur = [], ""
        for ch in text:
            trial = cur + ch
            if d.textlength(trial, font=font) <= max_w or not cur:
                cur = trial
            else:
                lines.append(cur)
                cur = ch
        if cur:
            lines.append(cur)
        return lines[:4]
    words = text.split()
    lines, cur = [], ""
    for w_ in words:
        trial = (cur + " " + w_).strip()
        if d.textlength(trial, font=font) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w_
    if cur:
        lines.append(cur)
    return lines[:4]


def card(kicker, title, footer_right, lang="en", out="card.png"):
    img, d = base()
    rtl = lang in ("fa", "ar")
    margin = 72
    # wordmark
    f_wm = font_for("en", 34)
    d.text((margin, 56), "KARNET", font=f_wm, fill=FG)
    wm_w = d.textlength("KARNET", font=f_wm)
    d.text((margin + wm_w, 56), ".", font=f_wm, fill=MINT)
    # kicker
    f_k = font_for(lang, 22)
    if rtl:
        d.text((W - margin, 150), kicker, font=f_k, fill=MINT, anchor="ra")
    else:
        d.text((margin, 150), kicker.upper(), font=f_k, fill=MINT)
    # title
    size = 64
    f_t = font_for(lang, size)
    lines = wrap(d, title, f_t, W - 2 * margin, lang)
    while len(lines) > 3 and size > 40:
        size -= 6
        f_t = font_for(lang, size)
        lines = wrap(d, title, f_t, W - 2 * margin, lang)
    y = 205
    for ln in lines:
        if rtl:
            d.text((W - margin, y), ln, font=f_t, fill=FG, anchor="ra")
        else:
            d.text((margin, y), ln, font=f_t, fill=FG)
        y += int(size * 1.18)
    # footer
    f_f = font_for(lang, 24, bold=False)
    d.text((margin, H - 64), "krnt.in", font=f_f, fill=MUTED)
    if footer_right:
        w_ = d.textlength(footer_right, font=f_f)
        d.text((W - margin - w_, H - 64), footer_right, font=f_f, fill=MUTED)
    img.save(os.path.join(OUT, out))
    print("og:", out)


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


def main():
    os.makedirs(OUT, exist_ok=True)
    card("Venture Studio & Investment Ecosystem", "BUILD. INVEST. GROW.", "BNB Smart Chain · TON", out="home.png")
    card("Insights", "Education first. Marketing second.", "KARNET Insights", out="insights.png")
    card("KRNT Token · TON Network", "KRNT on TON: one token, two networks.", "Jetton · STON.fi · Telegram", out="ton.png")
    card("White Paper · Version 3.0", "The KARNET whitepaper, rebuilt around execution.", "December 2026 · 5 languages", out="whitepaper.png")
    card("Risk & Transparency", "Read this before participating.", "KRNT risks & safety rules", out="risk.png")
    card("FAQ", "KRNT questions, answered from the official record.", "Contract · Supply · Buying", out="faq.png")
    card("KRNT Token · Fact Sheet", "KRNT token facts, in one canonical place.", "333,333,333,333 KRNT", out="token.png")
    card("KRNT Token · Verification", "Verify before you trust. Every time.", "Official contract checks", out="verify.png")
    card("KRNT Token · Buy Guide", "How to buy KRNT, the official way.", "PancakeSwap · BNB Smart Chain", out="buy.png")
    card("About", "A studio that builds, invests and grows — in that order.", "KARNET", out="about.png")
    card("Studio", "Build once. Productize. Sell. Improve.", "The KARNET build engine", out="studio.png")
    card("Portfolio", "Products the studio develops and supports.", "BlockBazar · Sarraff · Games", out="portfolio.png")
    card("Roadmap 2026 — 2029", "Consolidate. Productize. Capitalize. Scale.", "Execution first", out="roadmap.png")
    card("Support", "Official channels. No seed phrases, ever.", "support@krnt.in", out="support.png")

    for lang in ["en", "fa", "ru", "ar", "es", "zh"]:
        d = os.path.join(ROOT, "content", "insights", lang)
        if not os.path.isdir(d):
            continue
        for fn in sorted(os.listdir(d)):
            if not fn.endswith(".md"):
                continue
            slug = fn[:-3]
            fm = frontmatter(os.path.join(d, fn))
            title = fm.get("title", slug)
            cat = fm.get("category", "Insights")
            out = f"insights-{slug}.png" if lang == "en" else f"insights-{slug}-{lang}.png"
            card(cat, title, "KARNET Insights", lang=lang, out=out)


if __name__ == "__main__":
    main()
