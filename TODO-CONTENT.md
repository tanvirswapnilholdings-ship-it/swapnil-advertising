# TODO — Content Placeholders for Swapnil Advertising

> Every `{{UPPER_SNAKE}}` in `src/content/` and every `SAMPLE:` item below must be replaced with real, approved content before launch.

---

## Brand & Contact (src/content/site.json)

| Placeholder | Location | Status | Notes |
|-------------|----------|--------|-------|
| `{{FOUNDING_YEAR}}` | about.astro, site.json | ⬜ | |
| `{{TEAM_COUNT}}` | about.astro, site.json | ⬜ | |
| `{{PROJECTS_COUNT}}` | about.astro, site.json | ⬜ | |
| `{{CLIENTS_COUNT}}` | about.astro, site.json | ⬜ | |
| `{{YEARS_COUNT}}` | site.json (stats) | ⬜ | |
| `{{PRICE_BDT}}` / `{{PRICE_USD}}` | service detail pages | ⬜ | Use "Contact us for pricing" fallback if empty |

## Contact Details (site.json → contact)

| Field | Status | Notes |
|-------|--------|-------|
| email | ⬜ | `hello@swapniladvertising.com` — verify |
| phone | ⬜ | `+880 1711 924 279` — verify |
| whatsapp | ⬜ | `https://wa.me/8801711924279` — verify |
| address | ⬜ | Level 2, House 783, Avenue 3, Mirpur DOHS, Dhaka 1216 — verify |
| hours | ⬜ | Sat – Thu, 10:00 AM – 7:00 PM — verify |

## Social Links (site.json → social)

| Platform | URL | Status |
|----------|-----|--------|
| Facebook | `https://www.facebook.com/SwapnilAdvertising` | ⬜ |
| Instagram | `https://www.instagram.com/swapniladvertising` | ⬜ |
| LinkedIn | `https://www.linkedin.com/company/swapniladvertising` | ⬜ |
| YouTube | `https://www.youtube.com/@swapniladvertising` | ⬜ |

## Services (site.json → services)

All 9 services have names and short descriptions. Verify each:

- [ ] Static Content Design
- [ ] Reels, Motion Graphics & AI Video
- [ ] SEO & Website Growth
- [ ] Social Media Page Management
- [ ] Website Development
- [ ] Facebook/Meta Ads & Boosting
- [ ] Marketing Strategy & Brand Development
- [ ] Photography & Videography
- [ ] Custom Software Development

## Packages & Pricing (site.json → packages)

All prices are `SAMPLE:` placeholders. Replace with real pricing:

| Category | Plan | Price (BDT) | Price (USD) | Features verified? |
|----------|------|-------------|-------------|-------------------|
| SEO | Basic | 25,000 | 220 | ⬜ |
| SEO | Advance | 50,000 | 420 | ⬜ |
| SEO | Premium | 85,000 | 720 | ⬜ |
| SMM | Basic | 30,000 | 260 | ⬜ |
| SMM | Advance | 55,000 | 470 | ⬜ |
| SMM | Premium | 95,000 | 820 | ⬜ |
| Content | Basic | 28,000 | 240 | ⬜ |
| Content | Advance | 52,000 | 440 | ⬜ |
| Content | Premium | 90,000 | 770 | ⬜ |

## Process Steps (site.json → process)

Verify the 4-step process copy:
- [ ] Discover
- [ ] Plan
- [ ] Create & Launch
- [ ] Measure & Grow

## Trust Points (site.json → trustPoints)

- [ ] Monthly packages, cancel anytime
- [ ] Pay in BDT (bKash, Nagad, cards) or USD
- [ ] Dedicated account manager

## FAQs (site.json → faqs)

Verify all 4 FAQs:
- [ ] Project timelines
- [ ] International clients
- [ ] Scope changes
- [ ] Results measurement

## Hero Copy (index.astro)

| Item | Current | Status |
|------|---------|--------|
| Headline | "Growth that moves forward." | ⬜ |
| Subhead | "Strategy, creative, media and technology — one team, measurable results..." | ⬜ |
| CTA Primary | "View packages" | ⬜ |
| CTA Secondary | "Get a free consultation" | ⬜ |

## Portfolio Projects

**All current projects are `SAMPLE:` placeholders.** Create real project entries in `src/content/portfolio/*.md` with:
- [ ] Client name (with permission)
- [ ] Industry
- [ ] Services delivered
- [ ] Year
- [ ] Cover image (16:11 aspect, WebP/AVIF)
- [ ] Gallery images (4:3 aspect)
- [ ] Results (real numbers only)
- [ ] Testimonial (with permission)

## Blog Posts (src/content/blog/*.md)

Create 3 real articles minimum. Current `SAMPLE:` posts:
- [ ] "How to plan a month of content in one afternoon" (Strategy)
- [ ] "Local SEO in Bangladesh: get on Google Maps" (SEO)
- [ ] "Boost button or Ads Manager: which to use?" (Ads)

Each post needs:
- [ ] Author name & photo
- [ ] Publish date
- [ ] Category
- [ ] Reading time
- [ ] Table of contents (auto-generated)
- [ ] OG image (1200×630)

## Legal Pages

All legal pages have `SAMPLE NOTICE` banners. Replace with legally reviewed text:
- [ ] Privacy Policy (`/privacy`)
- [ ] Terms of Service (`/terms`)
- [ ] Refund Policy (`/refund`)

## Assets Needed

| Asset | Specs | Status |
|-------|-------|--------|
| Logo vector (SVG/AI) | Source file for lockup & symbol | ⬜ |
| Favicon PNG | 180×180 apple-touch-icon | ⬜ |
| OG image | 1200×630, brand lockup on clean bg | ⬜ |
| Brand icons | 192×192 & 512×512 for manifest | ⬜ |
| Team photos | 400×400, consistent style | ⬜ |
| Office/team imagery | For about page | ⬜ |
| Portfolio images | WebP/AVIF, 16:11 & 4:3 | ⬜ |

## Analytics & Tracking

Configure in Cloudflare Pages environment variables:
- [ ] `GA4_ID` (G-XXXXXXXXXX)
- [ ] `META_PIXEL_ID`
- [ ] `CLOUDFLARE_WEB_ANALYTICS_TOKEN`
- [ ] `LEAD_WEBHOOK_URL` (n8n, CRM, Google Apps Script)
- [ ] `TURNSTILE_SECRET` (if using Turnstile widget)

## Bengali Content (if i18n enabled)

All `src/i18n/bn.json` strings need native review:
- [ ] Navigation
- [ ] Hero copy
- [ ] Service names & descriptions
- [ ] Form labels & messages
- [ ] Legal pages
- [ ] Font rendering (Hind Siliguri / Anek Bangla)

## Pre-Launch Checklist

- [ ] All `{{PLACEHOLDERS}}` replaced
- [ ] All `SAMPLE:` items replaced
- [ ] `TODO-CONTENT.md` fully checked off
- [ ] Lighthouse ≥ 95 on Home, Services, Pricing, Blog
- [ ] axe 0 serious issues on all templates
- [ ] No broken links (`linkinator`)
- [ ] HTML validation passes
- [ ] Forms work end-to-end (test webhook)
- [ ] WhatsApp/mailto fallbacks work with JS disabled
- [ ] Analytics load only after first interaction
- [ ] Custom domain DNS configured
- [ ] 301 redirects tested
- [ ] Sitemap & robots.txt accessible
- [ ] Cookie/consent banner works (if analytics enabled)

---

**When all items are ✅, the site is ready for launch.**