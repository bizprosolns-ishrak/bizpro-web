# BizProSolution — Architecture Specification

**Domain:** `https://bizprosolution.com`  
**Tagline:** *Smart Solutions. Better Business.*  
**Architecture:** Static-first corporate website with serverless enquiry endpoint  
**Target Hosting:** Cloudflare Pages + Cloudflare Pages Functions (Workers runtime)

---

## 1. Architectural Principles

1. **Static-First, Zero Unnecessary JS** — All marketing, service, legal, insights, and case-study pages are pre-rendered to HTML by Astro at build time. Only interactive islands (the enquiry form and optional lightweight FAQ/navigation helpers) ship client-side JavaScript.
2. **Clear Separation of Concerns** — The public corporate site stays decoupled from future operational applications (`erp.bizprosolution.com`, `crm.bizprosolution.com`, `support.bizprosolution.com`).
3. **Future-Ready Internationalisation (i18n)** — English (`en`) is the primary and default language. Content strings, navigation structures, and route helpers are organized so a Bangla (`bn`) locale under `/bn/...` can be added later via Astro's built-in i18n routing without restructuring templates.
4. **No Invented Credibility** — Placeholder tokens (clearly marked `[TODO: ...]`) are used wherever verified business data (office address, legal entity details, genuine case studies, client names, phone number) has not yet been provided.
5. **Security by Default** — No secrets in frontend code or Git history. All email delivery, Turnstile verification, and rate-limiting configuration live exclusively in environment variables on Cloudflare Pages.

---

## 2. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Astro** (v5) | Static-first HTML output, content collections, React island support, strong Core Web Vitals |
| Language | **TypeScript** (`strict`) | Type-safe props, validation schemas, SEO helpers, and Pages Function handler |
| Styling | **Tailwind CSS** (v4 via `@tailwindcss/vite`) | Design tokens via `@theme`, minimal purged CSS bundle |
| Interactivity | **React** (islands only) | Used strictly for `ContactForm.tsx` (`client:load` / `client:visible`) |
| Icons | **Lucide** (`lucide-astro` / `lucide-react`) | Clean, uniform 1.5px–1.75px stroke corporate iconography |
| Fonts | **Manrope** (headings) + **Inter** (body) | Self-hosted via `@fontsource-variable/manrope` & `@fontsource-variable/inter` (zero third-party font requests, better LCP/privacy) |
| Hosting / CDN | **Cloudflare Pages** | Global edge CDN, automatic HTTPS, preview deployments via GitHub |
| Form Backend | **Cloudflare Pages Functions** (`functions/api/contact.ts`) | Native Workers runtime co-located with the static site; no separate server to maintain |
| Validation | Shared TypeScript schema (`src/lib/validation.ts`) | Single source of truth for client-side and server-side validation (no heavy bundle) |
| Email Delivery | Provider-agnostic REST adapter (Resend primary, configurable via env) | Sends enquiries to `info@bizprosolution.com` once domain DNS & API key are verified |
| Spam & Rate Limit | Honeypot + min submit time + Cloudflare Turnstile (env-gated) + IP rate limit | Layered protection without harming UX |

---

## 3. Repository Structure

The repository follows the mandated layout, extending only where required by the brief (legal pages, reusable section/icon components, Cloudflare headers config, and future-ready data modules):

```text
bizprosolution/
├── public/
│   ├── images/              # Optimized AVIF/WebP/SVG visuals
│   ├── icons/               # BP monogram, social/icon assets
│   ├── favicon.svg          # Geometric BP monogram favicon
│   ├── robots.txt           # Search crawler directives + sitemap link
│   ├── sitemap.xml          # Generated/maintained XML sitemap
│   └── _headers             # Cloudflare Pages security & caching headers
│
├── src/
│   ├── components/
│   │   ├── Header.astro     # Sticky responsive nav + Services dropdown + mobile drawer
│   │   ├── Footer.astro     # Multi-column corporate footer + future portal links
│   │   ├── Hero.astro       # Homepage hero with clean typographic layout & grid accent
│   │   ├── ServiceCard.astro# Reusable service card
│   │   ├── CTA.astro        # Bottom consultation CTA band
│   │   ├── BrandLogo.astro  # Distinctive BP monogram + BizProSolution wordmark
│   │   ├── Breadcrumbs.astro# Accessible breadcrumbs + JSON-LD support
│   │   ├── SectionHeading.astro
│   │   ├── FAQAccordion.astro # Accessible native <details> accordion (zero JS)
│   │   └── ContactForm.tsx  # Interactive React island with validation & states
│   │
│   ├── data/
│   │   ├── site.ts          # Brand constants, nav tree, contact placeholders, social links
│   │   ├── services.ts      # Structured definitions for all 5 service pillars
│   │   ├── industries.ts    # Industry sectors & operational challenges
│   │   └── faq.ts           # Homepage & service FAQs
│   │
│   ├── layouts/
│   │   └── MainLayout.astro # HTML shell, SEO meta, OG tags, JSON-LD, skip link
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── consultancy.astro
│   │   ├── erp.astro
│   │   ├── crm.astro
│   │   ├── automation.astro
│   │   ├── custom-software.astro
│   │   ├── industries.astro
│   │   ├── case-studies/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── insights/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── contact.astro
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   └── cookies.astro
│   │
│   ├── content/
│   │   ├── config.ts        # Zod-typed content collection schemas (Astro Content Collections)
│   │   ├── blog/            # Practical business & technology insight articles (Markdown)
│   │   └── case-studies/    # Verified case studies (empty/draft template until real data supplied)
│   │
│   ├── styles/
│   │   └── global.css       # Tailwind v4 imports, @theme design tokens, base typography
│   │
│   └── lib/
│       ├── seo.ts           # Title, canonical, OG, and JSON-LD builders
│       └── validation.ts    # Shared enquiry form validation & sanitisation helpers
│
├── functions/
│   └── api/
│       └── contact.ts       # Cloudflare Pages Function: POST /api/contact
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── BRAND_GUIDELINES.md
│   └── DEPLOYMENT.md
│
├── .env.example             # Documented environment variables (no secrets)
├── .gitignore
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

---

## 4. Routing & Sitemap Map

| Path | Page | Primary Intent |
|---|---|---|
| `/` | Home | Positioning, challenges, services, methodology, FAQs, consultation CTA |
| `/about` | About Us | Mission, balanced consultancy + tech approach, governance, Bangladesh & global reach |
| `/consultancy` | Business Consultancy | Process analysis, operational improvement, workflow optimization, reporting, strategy |
| `/erp` | ERP Solutions | ERP consultation, implementation, sales/invoicing, inventory, accounting, reporting, customization |
| `/crm` | CRM Solutions | Customer, lead, pipeline, follow-up, relationship tracking, sales reporting |
| `/automation` | Business Automation | Workflow, data processing, reporting automation, notifications, integration |
| `/custom-software` | Custom Software Solutions | Business apps, custom ERP modules, CRM customization, API integration, internal systems |
| `/industries` | Industries | Sector-specific operational needs (SMEs, distribution, manufacturing, retail, services, finance) |
| `/case-studies` | Case Studies | Structured index with honest placeholder notice until verified projects are published |
| `/insights` | Insights / Blog | Practical B2B articles on operations, ERP/CRM readiness, and automation |
| `/contact` | Contact Us | Accessible enquiry form, direct email placeholder, consultation expectations |
| `/privacy` | Privacy Policy | Data collection, enquiry handling, retention, rights |
| `/terms` | Terms of Service | Website usage terms, disclaimers, IP |
| `/cookies` | Cookie / Privacy Notice | Zero tracking by default; strictly necessary / Turnstile note |

---

## 5. Enquiry Backend Architecture (`functions/api/contact.ts`)

```text
Browser (ContactForm.tsx)
   │  POST /api/contact (JSON)
   ▼
Cloudflare Pages Function (Workers Runtime)
   1. Method & Content-Type guard (POST, application/json, size limit <= 16 KB)
   2. Same-origin / CORS check
   3. Rate limit check (Cloudflare KV binding `RATE_LIMIT_KV` when bound; best-effort fallback)
   4. Honeypot (`website` field must be empty) + minimum form fill time check (>= 3s)
   5. Turnstile token verification (when `TURNSTILE_SECRET_KEY` is configured)
   6. Shared server-side validation (`src/lib/validation.ts`)
   7. Duplicate-submission fingerprint check (optional short TTL in KV)
   8. Email dispatch via configured provider (`EMAIL_PROVIDER`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`)
   9. Structured JSON response (`200 { ok, referenceId }` or `400/429/500 { ok: false, error, fieldErrors? }`)
```

**Environment variables (never committed):**
- `CONTACT_TO_EMAIL` (default target once configured: `info@bizprosolution.com`)
- `CONTACT_FROM_EMAIL` (verified sender address, e.g. `no-reply@bizprosolution.com`)
- `RESEND_API_KEY` (server-side secret)
- `TURNSTILE_SITE_KEY` (public site key for frontend widget)
- `TURNSTILE_SECRET_KEY` (server-side secret)
- `ALLOWED_ORIGINS` (e.g. `https://bizprosolution.com`)

**Note on duplicate prevention:** Client-side disables the submit button while submitting and tracks a per-payload submission hash in `sessionStorage` to prevent accidental double-clicks; server-side adds a short TTL fingerprint lock when `RATE_LIMIT_KV` is bound.

---

## 6. SEO, Accessibility & Security Baseline

- **SEO:** Unique `<title>` & `<meta name="description">`, canonical URLs pointing to `https://bizprosolution.com`, Open Graph & Twitter metadata, XML sitemap, `robots.txt`, JSON-LD (`Organization`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage` on homepage).
- **Accessibility (WCAG 2.1 AA):** Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), single `<h1>` per page, proper `aria-expanded` / `aria-controls` on dropdowns & mobile menu, keyboard focus rings (`:focus-visible`), `aria-live="polite"` form status messages, color contrast >= 4.5:1 for all body and button text.
- **Security Headers (`public/_headers`):** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a strict `Content-Security-Policy` tuned for self-hosted fonts and optional Cloudflare Turnstile.

---

## 7. Future Application Separation

The public site remains isolated at `bizprosolution.com`. Future platforms live on dedicated subdomains with independent hosting, auth, and databases:
- `erp.bizprosolution.com` — Future ERP web application
- `crm.bizprosolution.com` — Future CRM web application
- `support.bizprosolution.com` — Future client support portal

Footer and navigation architecture reserve clean extension points for a "Client Portals" group once those applications launch. Nothing on those subdomains is linked as live until deployed.

---

## 8. Phased Implementation Plan

1. **Phase 1 — Project Setup & Design System:** Scaffold Astro + TypeScript + Tailwind v4 + React + Lucide + self-hosted fonts, design tokens (`global.css`), `BrandLogo.astro`, `seo.ts`, `validation.ts`, `site.ts`. Validate build.
2. **Phase 2 — Navigation, Layout & Homepage:** `MainLayout.astro`, `Header.astro`, `Footer.astro`, `Hero.astro`, `ServiceCard.astro`, `CTA.astro`, `FAQAccordion.astro`, and full 13-section `index.astro`. Validate build & visual polish.
3. **Phase 3 — About & Service Pages:** `/about`, `/consultancy`, `/erp`, `/crm`, `/automation`, `/custom-software` with reusable structured templates and `Service` JSON-LD.
4. **Phase 4 — Industries, Case Studies, Insights, Legal & Contact Pages:** `/industries`, `/case-studies`, `/insights` (with starter educational articles and honest draft state for case studies), `/privacy`, `/terms`, `/cookies`, `/contact`, and `ContactForm.tsx`.
5. **Phase 5 — Contact Form Backend & Email Notifications:** `functions/api/contact.ts`, `.env.example`, validation unit checks, Turnstile/KV/Resend integration ready for deployment secrets.
6. **Phase 6 — SEO, Accessibility & Performance Optimization:** `public/robots.txt`, `public/sitemap.xml`, `public/_headers`, image/SVG checks, heading hierarchy audit, contrast verification.
7. **Phase 7 — Testing, Security Review & Production Deployment:** `astro check`, production build verification, local API handler test, `docs/DEPLOYMENT.md`, `README.md`, and final audit checklist.
