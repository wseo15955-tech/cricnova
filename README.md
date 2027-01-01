# CricNova — Cricket Equipments in Nepal

Static, SEO-structured cricket equipment e-commerce website and guides library built for **GitHub + Vercel** deployment.

## Structure
- **`website/`** — Deployable static site root (`82` HTML pages + branded `404.html`, `sitemap.xml`, `robots.txt`)
  - Home (`/`), Guides Library (`/guides/`), **38** Cricket Equipment collection pages (`/cricket-equipment/...`), **8** Brand hubs (`/brands/...`), **3** Offers pages, **2** Company pages, **6** Customer Support pages, **2** Legal pages, **4** `noindex` transactional utility pages, and **16** fully written Tier 1 blog articles
- **`inputs/`** — Project brief, page inventory, navigation architecture, 100-topic topical map & priority scoring
- **`sops/`** — Reusable semantic SEO SOPs
- **`articles/` & `pages/`** — Long-form editorial drafts
- **`vercel.json`** — Zero-config Vercel deployment targeting `website/` with `trailingSlash: true`, permanent redirects, and security/cache headers

## Local Preview
```bash
python -m http.server 4173 --bind 127.0.0.1 --directory website
```
Open `http://127.0.0.1:4173/`.

## Deploy on Vercel
1. Import this repository in Vercel.
2. Vercel automatically reads `vercel.json` and serves `website/` with no build step required.
3. After attaching your production domain, replace `https://cricnova.example.com` across canonical tags, `website/sitemap.xml`, and `website/robots.txt`.

## Launch Checklist
- Replace placeholder catalog slots, product photos, NPR prices, reviews, and Nepal shipping/return/legal terms with verified live business data before enabling checkout.
- Author remaining queued Tier 2–4 topics in `/guides/` as fact-checked batches.
