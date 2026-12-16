#!/usr/bin/env python3
"""Import donor article/page markdown into repo content/ with normalized frontmatter.

Source: ~/workspace/seo/redesign/krnt-in/content/<lang>/...
Output: content/insights/<lang>/<slug>.md, content/pages/<lang>/<page>.md
Articles get 2 FAQ entries injected from the same language's faq.md
(canonical Q&A set, mapped by question index) for FAQPage JSON-LD.
"""
import os
import re
import shutil

SRC = os.path.expanduser("~/workspace/seo/redesign/krnt-in/content")
DST = os.path.expanduser("~/workspace/seo/krnt-repo/content")
LANGS = ["en", "fa", "ru", "ar", "es"]
PAGES = ["token", "token-verify", "buy", "faq", "whitepaper", "about",
         "studio", "portfolio", "roadmap", "support", "insights"]

# article slug -> indices into the canonical 12-question FAQ set
ARTICLE_FAQ = {
    "what-is-karnet": [1, 2],
    "krnt-is-not-equity": [2, 0],
    "controlled-supply-explained": [4, 8],
    "how-a-venture-studio-works": [1, 0],
    "from-idea-to-product": [1, 2],
    "what-is-bep-20": [3, 10],
    "krnt-on-ton": [3, 6],
}


def split_fm(text):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip()
    return fm, m.group(2)


def parse_faqs(lang):
    path = os.path.join(SRC, lang, "faq.md")
    if not os.path.exists(path):
        return []
    _, body = split_fm(open(path, encoding="utf-8").read())
    parts = re.split(r"^## Q: ", body, flags=re.M)[1:]
    out = []
    for p in parts:
        lines = p.strip().splitlines()
        q = lines[0].strip()
        a = "\n".join(lines[1:]).strip()
        out.append((q, a))
    return out


def yaml_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main():
    for lang in LANGS:
        faqs = parse_faqs(lang)
        # articles
        src_dir = os.path.join(SRC, lang, "insights")
        dst_dir = os.path.join(DST, "insights", lang)
        os.makedirs(dst_dir, exist_ok=True)
        if os.path.isdir(src_dir):
            for fn in sorted(os.listdir(src_dir)):
                if not fn.endswith(".md"):
                    continue
                slug = fn[:-3]
                fm, body = split_fm(open(os.path.join(src_dir, fn), encoding="utf-8").read())
                title = re.sub(r"\s*\|\s*KARNET\s*$", "", fm.get("title", slug))
                lines = ["---",
                         f"title: {yaml_str(title)}",
                         f"description: {yaml_str(fm.get('description', ''))}",
                         f"date: {fm.get('date', '2026-12-16')}",
                         f"category: {yaml_str(fm.get('category', 'Insights'))}"]
                idxs = ARTICLE_FAQ.get(slug, [])
                if idxs and faqs:
                    lines.append("faq:")
                    for i in idxs:
                        if i < len(faqs):
                            q, a = faqs[i]
                            lines.append(f"  - q: {yaml_str(q)}")
                            lines.append("    a: |")
                            for ln in a.splitlines():
                                lines.append("      " + ln if ln.strip() else "")
                lines.append("---")
                out = "\n".join(lines) + "\n" + body.lstrip("\n")
                open(os.path.join(dst_dir, fn), "w", encoding="utf-8").write(out)
                print(f"article {lang}/{slug} faq={len(idxs)}")
        # pages
        dst_dir = os.path.join(DST, "pages", lang)
        os.makedirs(dst_dir, exist_ok=True)
        for page in PAGES:
            src = os.path.join(SRC, lang, page + ".md")
            if not os.path.exists(src):
                print(f"MISSING {lang}/{page}")
                continue
            fm, body = split_fm(open(src, encoding="utf-8").read())
            title = re.sub(r"\s*\|\s*KARNET\s*$", "", fm.get("title", page))
            lines = ["---",
                     f"title: {yaml_str(title)}",
                     f"description: {yaml_str(fm.get('description', ''))}",
                     "---"]
            out = "\n".join(lines) + "\n" + body.lstrip("\n")
            open(os.path.join(dst_dir, page + ".md"), "w", encoding="utf-8").write(out)
            print(f"page {lang}/{page}")


if __name__ == "__main__":
    main()
