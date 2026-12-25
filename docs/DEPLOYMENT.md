# BizProSolution — Deployment Guide

This site deploys as a static **Astro** build on **Cloudflare Pages**, with `functions/api/contact.ts` automatically served on Cloudflare's Workers runtime as `POST /api/contact`.

---

## 1. Prerequisites

- GitHub account with a **private or protected repository** (protect `main` branch, require PR checks where applicable).
- Cloudflare account managing DNS for `bizprosolution.com`.
- Transactional email provider account (**Resend** recommended) with a verified sender domain for `bizprosolution.com`.
- Configured destination mailbox: `info@bizprosolution.com`.

---

## 2. Connect GitHub → Cloudflare Pages

1. Push the `bizprosolution/` project to your GitHub repository.
2. In the **Cloudflare Dashboard**, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and `main` branch.
4. Configure build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (or `bizprosolution` if placed inside a subfolder)
   - **Node.js version:** `20` or `22` (via `NODE_VERSION` env variable if needed)
5. Deploy once to confirm static pages build cleanly.

---

## 3. Environment Variables & Secrets

Configure these under **Cloudflare Pages → Settings → Environment variables** (Production and Preview). **Never commit real values to Git.**

| Variable | Type | Required | Description |
|---|---|---|---|
| `CONTACT_TO_EMAIL` | Plain text | Yes | Destination inbox (`info@bizprosolution.com`) |
| `CONTACT_FROM_EMAIL` | Plain text | Yes | Verified sender address (e.g. `no-reply@bizprosolution.com`) |
| `EMAIL_PROVIDER` | Plain text | Yes | Set to `resend` |
| `RESEND_API_KEY` | **Secret** | Yes (prod) | Server-side Resend API key |
| `ALLOWED_ORIGINS` | Plain text | Yes | `https://bizprosolution.com,https://www.bizprosolution.com` |
| `PUBLIC_TURNSTILE_SITE_KEY` | Plain text (build-time) | Optional | Renders Turnstile widget in `ContactForm.tsx` |
| `TURNSTILE_SECRET_KEY` | **Secret** | Optional | Enables server-side Turnstile verification |
| `CONTACT_DRY_RUN` | Plain text | Dev only | Set `true` locally to validate without sending emails |

> **Important:** After setting or changing `PUBLIC_TURNSTILE_SITE_KEY`, trigger a **redeploy** so Astro embeds the public site key into the static `/contact` page.

---

## 4. Rate Limiting & Duplicate Protection (Cloudflare KV)

The function works out of the box with an in-isolate fallback map, but for durable edge-wide rate limiting and duplicate-submission locks:

1. Create a KV namespace in Cloudflare (e.g., `BIZPRO_RATE_LIMIT`).
2. Under **Pages → Settings → Functions → KV namespace bindings**, add:
   - **Variable name:** `RATE_LIMIT_KV`
   - **KV namespace:** `BIZPRO_RATE_LIMIT`
3. Redeploy. The function will automatically enforce:
   - Max **5 submissions per IP per 15 minutes** (`429 Too Many Requests`).
   - **120-second duplicate payload lock** (`409 Conflict`).

---

## 5. Email Delivery Setup (Resend)

1. Add `bizprosolution.com` inside Resend and add the requested SPF, DKIM, and DMARC DNS records in Cloudflare DNS.
2. Wait for domain verification to turn **Verified**.
3. Generate an API key restricted to sending emails and store it as `RESEND_API_KEY` (Secret) in Cloudflare Pages.
4. Test a real submission from `https://bizprosolution.com/contact` and confirm arrival in `info@bizprosolution.com` with `Reply-To` pointing to the visitor's email.

---

## 6. Custom Domain & Security Verification

1. Under **Pages → Custom domains**, bind `bizprosolution.com` (and optionally redirect `www.bizprosolution.com` → apex).
2. Confirm HTTPS is active (**Full (strict)** SSL/TLS mode in Cloudflare).
3. Verify `public/_headers` responses (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy`) using browser DevTools → Network.
4. Future subdomains (`erp.bizprosolution.com`, `crm.bizprosolution.com`, `support.bizprosolution.com`) should be configured as separate DNS records pointing to their own application hosts — completely isolated from this corporate site.

---

## 7. Pre-Launch Checklist

- [ ] Replace all editable placeholders (`phonePlaceholder`, `addressPlaceholder`, `businessHoursPlaceholder`, LinkedIn URL in `src/data/site.ts`, legal entity details and dates in `/about`, `/privacy`, `/terms`, `/cookies`).
- [ ] Submit `https://bizprosolution.com/sitemap.xml` to **Google Search Console**.
- [ ] Verify `robots.txt` is reachable at `https://bizprosolution.com/robots.txt`.
- [ ] Run Lighthouse checks (target Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+).
- [ ] Test enquiry form submission end-to-end (valid submit, validation errors, Turnstile if enabled, duplicate guard).
- [ ] Run `npm audit` periodically and update dependencies safely.
