# CricNova — Navigational Menu Architecture

Aligned to **Central Entity:** `Cricket Equipment` | **Central Search Intent:** `Purchasing Cricket Equipment` | **Source Context:** Online Cricket Equipment Store (74 pages total).

---

## 1. Navigation Zones Overview

| Zone | Purpose | Included Pages | Max Click Depth |
| :--- | :--- | :--- | :--- |
| **Announcement Strip** (Top thin bar) | Trust + commercial push | Offers & Discounts, Order Tracking, Shipping & Delivery (highlights) | 1 |
| **Primary Header Nav** (Sticky main bar) | Core entity hierarchy & revenue pages | Home (Logo), Cricket Equipment (Mega Menu), Cricket Brands, Cricket Buying Guides, Offers & Discounts, Customer Support, About Us | 1–2 |
| **Header Utility Bar** (Right icons) | Transactional e-commerce actions | Search, Wishlist, My Account, Shopping Cart (→ Checkout) | 1–2 |
| **Mobile Accordion Drawer** | Thumb-friendly parity with desktop | Home + all primary hubs + expandable children + Account/Wishlist/Cart | 1–3 |
| **Breadcrumbs** (All inner pages) | Hierarchical entity signals + schema | Reflects semantic parent → child path (`Home > Cricket Equipment > ...`) | N/A |
| **Footer** (4 columns + legal bar) | Secondary crawl paths, E-E-A-T, support, legal | About/Contact, Shop categories, Buying Guides & Brands, Support, Legal Pages | 1 |

> **SEO Rule:** Every link in the mega menus must render as crawlable static `<a href="...">` HTML in the DOM (no click-only JS injection), ensuring bots reach all indexable pages in **1–2 clicks from Home**.

---

## 2. Desktop Header Layout

### Row 1 — Utility / Announcement Strip (Optional, slim 32px)
- Left/Center: Short trust message linking to **Shipping & Delivery** (`/support/shipping-delivery/`) or active promo linking to **Offers & Discounts** (`/offers/`).
- Right: `Track Order` (`/support/order-tracking/`) · `Contact Us` (`/contact-us/`)

### Row 2 — Main Header Bar
- **Left:** `CricNova` Logo → **Home** (`/`) *(desktop avoids a redundant text "Home" link; mobile drawer includes "Home" explicitly)*
- **Center (Primary Nav — 6 items):**
  1. `Cricket Equipment ▾` → `/cricket-equipment/` *(Mega Menu — 4 columns)*
  2. `Brands ▾` → `/brands/` *(Dropdown — 2 columns)*
  3. `Buying Guides ▾` → `/buying-guides/` *(Dropdown — 2 columns)*
  4. `Offers ▾` → `/offers/` *(Simple Dropdown)*
  5. `Support ▾` → `/support/` *(Simple Dropdown)*
  6. `About Us` → `/about-us/` *(Direct link)*
- **Right (Utility Icons):**
  - Search bar / Search trigger
  - Heart icon → `Wishlist` (`/wishlist/`)
  - User icon → `My Account` (`/account/`)
  - Bag icon → `Shopping Cart` (`/cart/`) *(mini-cart drawer links to `Checkout` `/checkout/`)*

*(Alternative high-conversion option: a 2-row header that promotes `Cricket Bats ▾`, `Cricket Kits ▾`, and `Protective Gear ▾` directly onto the main bar if those are your top revenue categories.)*

---

## 3. Mega Menu & Dropdown Blueprints

### A. `Cricket Equipment ▾` Mega Menu (All 39 pages reachable in 1 click)
Top bar link inside panel: **Shop All Cricket Equipment →** (`/cricket-equipment/`)

| Column 1: Core Playing Gear | Column 2: Protection & Bundles | Column 3: Balls, Footwear & Clothing | Column 4: Care & Training |
| :--- | :--- | :--- | :--- |
| **Cricket Bats** | **Cricket Protective Gear** | **Cricket Balls** | **Cricket Accessories** |
| — English Willow Cricket Bats | — Cricket Helmets | — Leather Cricket Balls | — Batting Grips |
| — Kashmir Willow Cricket Bats | — Thigh Guards | — Tennis Cricket Balls | — Bat Oil |
| **Batting Equipment** | — Arm Guards | — Practice Cricket Balls | — Toe Guards |
| — Batting Gloves | — Abdominal Guards | **Cricket Shoes** | — Anti-Scuff Sheets |
| — Batting Pads | **Cricket Kits** | — Cricket Spike Shoes | — Cricket Stumps |
| **Bowling Equipment** | — Junior Cricket Kits | — Cricket Rubber Shoes | **Training & Ground Equipment** |
| — Cricket Bowling Shoes | — Senior Cricket Kits | **Cricket Clothing** | |
| **Wicket Keeping Equipment** | — Complete Cricket Kit Sets | — Cricket Jerseys | *Featured Guide Card:* |
| — Wicket Keeping Gloves | **Cricket Kit Bags** | — Cricket Whites | Not sure which bat to buy? → `Cricket Bat Buying Guide` |
| — Wicket Keeping Pads | | | Choosing a starter set? → `Cricket Kit Buying Guide` |

### B. `Brands ▾` Dropdown (All 8 pages)
Top link: **All Cricket Brands →** (`/brands/`)
- Column 1: SG Cricket · SS Cricket · DSC Cricket · Gray-Nicolls
- Column 2: Kookaburra · Shrey · MRF

### C. `Buying Guides ▾` Dropdown (All 9 pages)
Top link: **All Cricket Buying Guides →** (`/buying-guides/`)
- **Column 1 — Bat Guides**
  - Cricket Bat Buying Guide
  - English Willow vs Kashmir Willow
  - Cricket Bat Size Guide
  - Cricket Bat Weight Guide
- **Column 2 — Gear & Kit Guides**
  - Batting Gloves Buying Guide
  - Cricket Helmet Buying Guide
  - Cricket Kit Buying Guide
  - Cricket Accessories Guide

### D. `Offers ▾` Dropdown (All 3 pages)
- All Offers & Discounts (`/offers/`)
- Cricket Bat Offers (`/offers/cricket-bat-offers/`)
- Cricket Kit Offers (`/offers/cricket-kit-offers/`)

### E. `Support ▾` Dropdown (All 6 pages + Contact)
- Customer Support Hub (`/support/`)
- FAQs (`/support/faqs/`)
- Shipping & Delivery (`/support/shipping-delivery/`)
- Returns & Refunds (`/support/returns-refunds/`)
- Warranty Policy (`/support/warranty-policy/`)
- Order Tracking (`/support/order-tracking/`)
- Contact Us (`/contact-us/`)

---

## 4. Footer Architecture

| Column 1: CricNova | Column 2: Shop Equipment | Column 3: Guides & Brands | Column 4: Customer Support |
| :--- | :--- | :--- | :--- |
| Brand summary (Cricket Equipment entity) | Cricket Equipment (Shop All) | Cricket Buying Guides | Customer Support |
| About Us | Cricket Bats | Cricket Bat Buying Guide | FAQs |
| Contact Us | Batting Equipment | English Willow vs Kashmir Willow | Shipping & Delivery |
| Offers & Discounts | Bowling Equipment | Cricket Bat Size Guide | Returns & Refunds |
| — Cricket Bat Offers | Wicket Keeping Equipment | Cricket Bat Weight Guide | Warranty Policy |
| — Cricket Kit Offers | Cricket Protective Gear | Batting Gloves Buying Guide | Order Tracking |
| | Cricket Balls | Cricket Helmet Buying Guide | |
| | Cricket Shoes | Cricket Kit Buying Guide | |
| | Cricket Kit Bags | Cricket Accessories Guide | |
| | Cricket Accessories | **Cricket Brands** | |
| | Cricket Clothing | SG · SS · DSC · Gray-Nicolls · Kookaburra · Shrey · MRF | |
| | Training & Ground Equipment | | |

**Bottom Legal Bar:**
`© CricNova` | `Privacy Policy` (`/privacy-policy/`) | `Terms & Conditions` (`/terms-and-conditions/`)

*(Note: Utility pages — `My Account`, `Shopping Cart`, `Checkout`, `Wishlist` — are intentionally excluded from the footer link graph so internal link equity concentrates on indexable commercial and informational pages.)*

---

## 5. Mobile Navigation Drawer
1. Top quick search input
2. **Home** (`/`)
3. **Cricket Equipment ▸** (accordion expanding into the 12 categories and their child pages, matching desktop parity)
4. **Cricket Brands ▸** (7 brands + All Brands)
5. **Cricket Buying Guides ▸** (8 guides + All Guides)
6. **Offers & Discounts ▸** (Bat Offers, Kit Offers + All Offers)
7. **Customer Support ▸** (5 support pages + Contact Us)
8. **About Us**
9. Pinned bottom utility bar: `My Account` | `Wishlist` | `Shopping Cart`

---

## 6. Proposed URL Structure & Indexation Directives

> **Decision needed:** Nested category URLs (`/cricket-equipment/...`) clearly mirror the topical hierarchy vs. flatter URLs (`/cricket-bats/...`) keep URLs shorter. Default recommendation below uses **clean max-3-level URLs** (dropping `/cricket-equipment/` only for child categories if you prefer shorter slugs — confirm preference before building).

| Section | Recommended URL Pattern | Robots / Sitemap |
| :--- | :--- | :--- |
| Home | `/` | `index, follow` (In sitemap) |
| Cricket Equipment Hub | `/cricket-equipment/` | `index, follow` (In sitemap) |
| Equipment Subcategories (12) | `/cricket-equipment/<category>/` | `index, follow` (In sitemap) |
| Equipment Leaf Pages (26) | `/cricket-equipment/<category>/<page>/` | `index, follow` (In sitemap) |
| Cricket Brands Hub & Pages | `/brands/` & `/brands/<brand>/` | `index, follow` (In sitemap) |
| Buying Guides Hub & Pages | `/buying-guides/` & `/buying-guides/<guide>/` | `index, follow` (In sitemap) |
| Offers Hub & Pages | `/offers/` & `/offers/<offer>/` | `index, follow` (In sitemap) |
| About & Contact | `/about-us/`, `/contact-us/` | `index, follow` (In sitemap) |
| Customer Support & Policies | `/support/` & `/support/<page>/` | `index, follow` (Order Tracking can be `noindex` if form-only utility) |
| Legal Pages | `/privacy-policy/`, `/terms-and-conditions/` | `index, follow` (low priority; or `noindex` — default `index, follow` for trust) |
| Shopping Utility Pages | `/account/`, `/cart/`, `/checkout/`, `/wishlist/` | **`noindex, follow`** (Excluded from XML sitemap) |

---

## 7. Semantic SEO Observations & Cross-Link Flags

1. **Shoe Category Overlap (Anti-Cannibalization):**
   - `Cricket Bowling Shoes` is nested under **Bowling Equipment**, while `Cricket Spike Shoes` and `Cricket Rubber Shoes` are nested under **Cricket Shoes**.
   - **Fix:** Keep distinct search intent & entity attributes on each page (bowling shoes = reinforced toe/ankle stability for delivery stride; spike shoes = grass traction/stud types; rubber shoes = turf/hard ground/indoor grip). Add bidirectional contextual links between `Cricket Shoes` ↔ `Cricket Bowling Shoes`.
2. **Complete Topical Hub-and-Spoke Alignment (Core → Outer):**
   - **Buying Guides → Commercial Pages:** Every guide must contextually link to its matching category page (e.g., `English Willow vs Kashmir Willow` → `English Willow Cricket Bats`, `Kashmir Willow Cricket Bats`, and `Cricket Bat Offers`).
   - **Commercial Pages → Buying Guides:** Every key category page should feature a contextual helper link (e.g., `Cricket Bats` → `Cricket Bat Size Guide` & `Cricket Bat Weight Guide`) to satisfy micro-context and reduce bounce.
   - **Brands ↔ Equipment Categories:** Brand pages (e.g., `SG Cricket`) should cross-link to relevant product categories (e.g., SG Bats, SG Gloves, SG Balls).
3. **Header vs. On-Page Anchor Phrasing:**
   - Keep visible top-level menu labels scannable (`Brands`, `Buying Guides`, `Offers`, `Support`), while `title`, `H1`, breadcrumbs, and contextual body links use full semantic entity phrases (`Cricket Brands`, `Cricket Buying Guides`, `Offers & Discounts`, `Customer Support`).
4. **Breadcrumb Schema:**
   - Render visible breadcrumbs + `BreadcrumbList` JSON-LD on every page outside Home (e.g., `Home > Cricket Equipment > Cricket Bats > English Willow Cricket Bats`).
