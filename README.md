# BizProSolution — Corporate Website

**Tagline:** *Smart Solutions. Better Business.*  
**Domain:** `https://bizprosolution.com`  
**Stack:** Astro 5 · TypeScript · Tailwind CSS v4 · React (island only) · Lucide · Cloudflare Pages & Pages Functions

---

## Overview

A fast, static-first, accessible B2B corporate website for **BizProSolution** — a business consultancy and technology solutions partner serving SMEs and growing organizations in Bangladesh and international markets.

### Included Pages
- `/` — Homepage (13 structured sections)
- `/about` — About Us
- `/consultancy` — Business Consultancy
- `/erp` — ERP Solutions
- `/crm` — CRM Solutions
- `/automation` — Business Automation
- `/custom-software` — Custom Software Solutions
- `/industries` — Industries Served
- `/case-studies` — Verified Case Studies (clean placeholder until client-approved projects are added)
- `/insights` — Practical Insights / Blog (3 starter guides)
- `/contact` — Accessible Enquiry Form + Direct Contact Details
- `/privacy`, `/terms`, `/cookies` — Legal Pages
- `/404` — Custom Not Found Page

---

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check Astro & TypeScript files
npm run check

# Build production static output into ./dist
npm run build

# Preview built site locally
npm run preview
```

> **Windows PowerShell note:** If execution policy blocks `npm.ps1`, use `npm.cmd` (e.g., `npm.cmd run build`).

---

## Local Enquiry API Testing

The contact endpoint lives at `functions/api/contact.ts` (`POST /api/contact`). To test it locally with Cloudflare Wrangler:

1. Copy `.env.example` to `.dev.vars` (never commit `.dev.vars`).
2. Set `CONTACT_DRY_RUN=true` for safe local validation without sending email.
3. Build and run with Pages dev server:
   ```bash
   npm run build
   npx wrangler pages dev dist
   ```

---

## Project Structure

```text
bizprosolution/
├── public/
│   ├── images/          # Brand OG image & future optimized media
│   ├── icons/           # BP monogram SVG assets
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _headers         # Security & caching headers for Cloudflare Pages
├── src/
│   ├── components/      # Header, Footer, Hero, ServiceCard, CTA, ContactForm.tsx, etc.
│   ├── content/
│   │   ├── blog/        # Insights Markdown articles
│   │   └── case-studies/# Draft template (_template.md) for client-approved studies
│   ├── data/            # site.ts, services.ts, industries.ts, faq.ts
│   ├── layouts/         # MainLayout.astro
│   ├── lib/             # seo.ts, validation.ts
│   ├── pages/           # File-based routes
│   └── styles/          # global.css (Tailwind v4 + @theme tokens + self-hosted fonts)
├── functions/api/
│   └── contact.ts       # Cloudflare Pages Function for enquiries
├── docs/
│   ├── ARCHITECTURE.md
│   ├── BRAND_GUIDELINES.md
│   └── DEPLOYMENT.md
├── .env.example
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Updating Placeholders Before Launch

Search for placeholder fields in:
- `src/data/site.ts` — phone number, office address, business hours, LinkedIn URL.
- `src/pages/about.astro` — legal entity registration details.
- `src/pages/privacy.astro`, `src/pages/terms.astro`, `src/pages/cookies.astro` — last-updated date and governing jurisdiction.

## Publishing Case Studies or Articles

- **Insights:** Add a `.md` file inside `src/content/blog/` with `draft: false`.
- **Case Studies:** Duplicate `src/content/case-studies/_template.md` under a new filename **only after obtaining written client approval**, and set both `published: true` and `clientApproved: true`.
- Update `public/sitemap.xml` when adding new published URLs.

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/BRAND_GUIDELINES.md](docs/BRAND_GUIDELINES.md)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
