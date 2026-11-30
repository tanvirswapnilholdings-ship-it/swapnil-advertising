# Swapnil Advertising Website

Production-ready static marketing website for **Swapnil Advertising**, a digital marketing agency in Bangladesh. Built with Astro, hand-written CSS, and vanilla TypeScript. Deployable on Cloudflare Pages free tier from GitHub.

## Features

- **Static-first**: Zero client JS by default, progressive enhancement only
- **Performance**: Lighthouse ≥ 95 on mobile, LCP ≤ 2.5s, zero CLS
- **Accessibility**: WCAG 2.2 AA, keyboard navigation, reduced motion support
- **Brand-driven**: Custom design system from logo (green/orange ribbons, wide-tracked descriptor)
- **Motion**: Choreographed hero entrance, scroll reveals, animated counters, marquees, magnetic CTAs
- **Bilingual ready**: English + Bengali (feature flag), self-hosted fonts
- **Forms**: AJAX lead form with honeypot, Turnstile, WhatsApp/mailto fallback
- **Analytics**: Deferred GA4, Meta Pixel, Cloudflare Web Analytics (all opt-in via env vars)
- **SEO/GEO**: JSON-LD, sitemap, hreflang, OG/Twitter cards, canonical URLs

## Tech Stack

- **Astro 4** (static output, content collections, image optimization)
- **Hand-written CSS** with cascade layers, custom properties, container queries
- **Vanilla TypeScript** modules (< 15 KB gzipped)
- **Self-hosted fonts**: Plus Jakarta Sans, Inter, Hind Siliguri, Anek Bangla (WOFF2 subsets)
- **Cloudflare Pages Functions** for lead form endpoint

## Project Structure

```
/
├─ astro.config.mjs         package.json  .nvmrc  .gitignore  README.md  TODO-CONTENT.md
├─ public/
│  ├─ brand/ (logo-original.png, lockup.svg, lockup-reversed.svg, symbol.svg, mono-white.svg)
│  ├─ favicon.svg  apple-touch-icon.png  og.png  robots.txt  _headers  _redirects  manifest.webmanifest
├─ functions/api/lead.ts    (Pages Function: lead form)
├─ src/
│  ├─ styles/ (tokens.css, base.css, layout.css, components/*.css, motion.css, pages/*.css)
│  ├─ scripts/ (header.ts, reveal.ts, counters.ts, magnetic.ts, tilt.ts, lightbox.ts, forms.ts, currency.ts, analytics.ts, transitions.ts, main.ts)
│  ├─ components/ (Header, Footer, Hero, ServiceCard, ProcessSteps, PortfolioGrid, PricingCard, StatTile, Marquee, CTABand, Testimonial, PostCard, Breadcrumbs, LeadForm, Button, Icon, Marquee)
│  ├─ layouts/ (Base.astro, Page.astro)
│  ├─ pages/ (index, services/[slug], pricing, portfolio, blog, about, contact, get-a-quote, legal pages, 404, bn/* mirrors)
│  ├─ content/ (site.json, blog/*.md, portfolio/*.md, services/*.md)
│  └─ i18n/ (en.json, bn.json)
└─ reference/ (git-ignored, read-only; Skylark Informatics analysis)
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Configuration

### Environment Variables (Cloudflare Pages)

Set these in Cloudflare Pages → Settings → Environment Variables:

| Variable | Required | Description |
|----------|----------|-------------|
| `GA4_ID` | No | Google Analytics 4 Measurement ID (G-XXXXXXXXXX) |
| `META_PIXEL_ID` | No | Meta Pixel ID |
| `CLOUDFLARE_WEB_ANALYTICS_TOKEN` | No | Cloudflare Web Analytics token |
| `LEAD_WEBHOOK_URL` | No | Webhook URL to receive leads (n8n, CRM, Google Apps Script, etc.) |
| `TURNSTILE_SECRET` | No | Cloudflare Turnstile secret key (if using Turnstile widget) |

### Content Editing

All copy lives in:
- `src/content/site.json` — brand, services, packages, process, trust points, stats, FAQs
- `src/i18n/en.json` & `bn.json` — UI strings
- `src/content/blog/*.md` — blog posts
- `src/content/portfolio/*.md` — portfolio projects

Run `npm run build` to validate content.

## Deployment

### Cloudflare Pages (Recommended)

1. Push this repo to GitHub
2. In Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git
3. Select your repo → Framework preset: **Astro**
4. Build command: `npm run build` → Output directory: `dist`
5. Add environment variables (see above)
6. Deploy!

### Custom Domain

1. In Pages project → Settings → Custom domains → Add custom domain
2. If DNS is on Cloudflare: records added automatically
3. If DNS elsewhere: add CNAME → `your-project.pages.dev`, then move nameservers to Cloudflare

### Free Plan Limits

- 500 builds/month
- 20,000 files per deployment
- 25 MiB max file size
- 100,000 requests/day (Pages Functions)

## Verification Commands

```bash
npm run build                      # Must pass with 0 errors
npx astro check                    # Type/content validation
npx html-validate "dist/**/*.html" # HTML validation
npx @lhci/cli autorun              # Lighthouse CI (mobile)
npx @axe-core/cli http://localhost:4321 --exit  # a11y
npx linkinator ./dist --recurse    # Broken link check
```

## Content Placeholders

See `TODO-CONTENT.md` for all `{{PLACEHOLDERS}}` and `SAMPLE:` items that need real content before launch.

## License

MIT — see LICENSE file.