# krnt.in — Additive SEO Upgrade Notes (2026-12-16)

This branch (`seo/additive-upgrade`) evolves the existing krnt.in design — same
visual system (green-black #0A0F0D, blueprint grid, mint #21D39A, grotesque
headlines, mono labels, sharp cards) — and adds the content + SEO layer:
Insights articles, a TON page, the approved token fact sheet, White Paper 3.0,
and full technical SEO. No redesign.

## Routes added

| Route | What |
|---|---|
| `/insights`, `/insights/[slug]` | Article hub + 7 EN articles |
| `/fa/insights…`, `/ru/insights…`, `/ar/insights…`, `/es/insights…` | Localized hubs/articles (FA 7, RU/AR/ES 5 flagships) with hreflang |
| `/ton`, `/fa/ton` | KRNT on TON: jetton, STON.fi pool (honest framing), verification, Telegram participation |
| `/token`, `/token/verify` (+ fa/ru/ar/es) | Canonical fact sheet + contract verification guide |
| `/buy`, `/faq` (+ fa/ru/ar/es) | Official PancakeSwap route; FAQ with FAQPage schema |
| `/whitepaper` (+ fa/ru/ar/es) | White Paper 3.0 landing; `/whitepaper.pdf` now serves 3.0 EN (URL preserved); localized PDFs at `/fa/whitepaper.pdf` etc. |
| `/risk`, `/fa/risk` | Risk & transparency page (White Paper 3.0 ch. 11) |
| `/about`, `/studio`, `/portfolio`, `/roadmap`, `/support` (+ fa/ru/ar/es) | Ecosystem pages so every internal link resolves |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/og/*.png` | SEO layer (89 sitemap URLs, AI-crawler allows, 43 OG cards) |

Homepage: nav gained Insights + TON; token section upgraded to the approved
fact sheet (decimals 18, TGE 2023-12-11, full contract + treasury with copy
buttons, "not published" card, KRNT-on-TON block); new `07 / INSIGHTS`
section; contact block gained socials; footer shows the full contract and
links Risk → `/risk`. 404 page rebuilt with readable contrast.

## How we publish a new article together

Articles are plain Markdown files — no code changes needed.

1. Add `content/insights/en/<slug>.md` with frontmatter:

   ```markdown
   ---
   title: "Article title"
   description: "One-sentence meta description (used for SEO + cards)."
   date: 2026-12-20
   category: "Technology & Education"
   faq:
     - q: "A question readers ask"
       a: |
         The answer, in Markdown.
   ---

   <p class="lede">Opening paragraph.</p>

   ## First heading
   Body text. Internal links like [fact sheet](/token/) are rewritten
   automatically (trailing slash removed, language prefix added).
   ```

2. (Optional) Add translations as `content/insights/fa/<slug>.md` etc. —
   hreflang alternates are generated automatically for every language that
   has the file.
3. Regenerate the OG card + llms.txt:

   ```bash
   python3 scripts/gen_og.py     # needs Pillow
   python3 scripts/gen_llms.py
   ```

4. Build and deploy:

   ```bash
   STATIC_EXPORT=1 npm run build
   python3 scripts/deploy-pages.py main "Publish article: <slug>"
   ```

   The sitemap, hub listing, homepage "latest" cards and JSON-LD pick the
   article up automatically.

Fact rules for article copy: only facts from the KARNET knowledge base /
White Paper 3.0. Never publish a circulating-supply figure (owner decision);
the ≈33% ceiling is the published policy. Treasury address is published.
No price or profit promises; KRNT is not equity.

## Deploy (Cloudflare Pages)

- Project: `krnt-site` on the owner's Cloudflare account (krntcoin@gmail.com).
- Preview (noindex): build with `NEXT_PUBLIC_PREVIEW=1` — robots.txt
  disallows everything and every page carries `noindex`.
- Production: build without the preview flag, same deploy script.
- `next.config.mjs` gates `output: "export"` behind `STATIC_EXPORT=1`;
  normal `npm run build` still produces the standard Next.js build.

## krnt.in zone migration checklist (prepared, NOT executed)

Current public DNS (recon 2026-12-16): NS `celeste`/`nolan.ns.cloudflare.com`
(a Cloudflare zone outside the owner's account); apex + www proxied;
MX `route1/2/3.mx.cloudflare.net` (Email Routing — support@krnt.in);
SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`; DKIM selector `cf2024-1`;
no DMARC; `support.` and `mail.` subdomains resolve (proxied — purpose to
confirm); CAA is Cloudflare-managed.

Owner steps, in order:

1. Ask Mehrdad for a DNS export of the current zone (authoritative record
   list incl. origin IPs hidden behind the proxy), and confirm what
   `support.krnt.in` / `mail.krnt.in` point to.
2. In the owner's Cloudflare account: Add Site `krnt.in` (Free). Compare
   the auto-imported records against the export + this recon.
3. In the new zone, enable **Email Routing** first (it adds MX/SPF/DKIM),
   recreate the `support@krnt.in` routing rule to its destination mailbox,
   and verify the destination address. Mail keeps flowing during NS
   propagation because both zones publish the same MX hosts.
4. In Pages project `krnt-site`: add custom domains `krnt.in` and
   `www.krnt.in`; set www → apex redirect (canonical is the apex).
5. Replicate `support.` / `mail.` records per step 1's answer.
6. At the registrar: change nameservers to the pair Cloudflare assigns to
   the new zone. (NS TTL is 86400 — allow up to 24h propagation.)
7. After propagation: open krnt.in (Pages), send a test email to
   support@krnt.in, add the Search Console verification TXT in the new
   zone, submit `https://krnt.in/sitemap.xml`.
8. Rollback if needed: restore NS `celeste`/`nolan.ns.cloudflare.com`.

## Open owner questions

- **Roadmap labels**: homepage keeps the 2026–2029 Consolidate → Productize
  → Capitalize → Scale phases (already aligned with White Paper 3.0). The
  older live site showed different phase names — confirm the WP labels win.
- **White Paper 3.0 design**: content is final and fact-verified; the PDF
  design is owner-review-pending (design stop). The PDFs are wired in so
  the URLs are correct; swap files in `public/whitepaper/` when a final
  design is approved — no code change needed.
- **Public contact**: `support@krnt.in` is used site-wide (knowledge-base
  official). The superseded homepage's `hello@krnt.in` is not used.
- **Organization sameAs**: schema lists Instagram, X, Telegram (channel +
  bot), sarraff.in and blockbazar.com — confirm this matches the brand
  model decision.
