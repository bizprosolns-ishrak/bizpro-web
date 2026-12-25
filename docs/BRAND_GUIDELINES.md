# BizProSolution — Brand Guidelines

**Brand Name:** BizProSolution  
**Domain:** `https://bizprosolution.com`  
**Tagline:** *Smart Solutions. Better Business.*  
**Positioning:** Balanced business consultancy and practical technology partner for SMEs, growing enterprises, and corporate organizations in Bangladesh and international markets.

---

## 1. Visual Character

The brand should feel **calm, capable, precise, and internationally credible** — closer to a respected management and systems consultancy than a flashy software agency.

- **Use:** Strong typographic hierarchy, crisp 1px borders, generous whitespace, structured grids, disciplined two-color contrast (Navy + Teal), and plain business visuals (clean architectural diagrams, structured workflow cards).
- **Avoid:** Heavy gradients, neon accents, cartoon illustrations, glassmorphism blobs, busy stock-photo collages, and gratuitous scroll animations.

---

## 2. Color Palette

| Token | Name | Hex | Role |
|---|---|---|---|
| `--color-navy` | Deep Navy | `#142D4E` | Primary brand color, headings, header wordmark, dark sections, primary buttons |
| `--color-navy-dark` | Slate Navy | `#0E213A` | Hover state for Navy, footer base background |
| `--color-teal` | Corporate Teal | `#087E83` | Secondary brand color, key accents, links, active states, secondary CTAs |
| `--color-teal-dark` | Deep Teal | `#06666A` | Hover state for Teal; higher contrast for small text links |
| `--color-teal-tint` | Ice Teal | `#EBF5F5` | Subtle icon badge background, callout highlight |
| `--color-surface` | Light Surface | `#F3F6FA` | Alternating section backgrounds, subtle cards, form surfaces |
| `--color-white` | Pure White | `#FFFFFF` | Primary page canvas, card backgrounds |
| `--color-border` | Cool Border | `#DCE3EC` | Hairline dividers, card borders, form inputs |
| `--color-ink` | Body Text | `#202B3C` | Primary body copy |
| `--color-muted` | Secondary Text | `#526073` | Captions, metadata, helper copy (passes AA contrast on white & `#F3F6FA`) |
| `--color-success` | Status Success | `#0D6E4F` | Enquiry confirmation |
| `--color-error` | Status Error | `#B42318` | Form validation and error alerts |

### Contrast Check (WCAG 2.1 AA)
- `#202B3C` on `#FFFFFF` → **14.3:1** (AAA)
- `#142D4E` on `#FFFFFF` → **13.5:1** (AAA)
- `#FFFFFF` on `#142D4E` → **13.5:1** (AAA)
- `#FFFFFF` on `#087E83` → **4.9:1** (AA)
- `#06666A` on `#F3F6FA` → **6.1:1** (AA+)
- `#526073` on `#FFFFFF` → **6.4:1** (AA)

---

## 3. Typography

- **Display / Headings:** `Manrope` (weights 600, 700, 800) — tight tracking (`-0.025em` on H1/H2), crisp geometric clarity.
- **Body / UI:** `Inter` (weights 400, 500, 600) — exceptional readability at 15px–18px and in tables/forms.
- **Mono (optional labels/codes):** System monospace stack for reference IDs only.

| Role | Mobile | Desktop | Line Height | Weight |
|---|---|---|---|---|
| H1 (Hero) | `2.125rem` (34px) | `3.375rem` (54px) | `1.12` | 700 |
| H2 (Section) | `1.75rem` (28px) | `2.25rem` (36px) | `1.18` | 700 |
| H3 (Card / Sub) | `1.2rem` (19px) | `1.375rem` (22px) | `1.30` | 600 |
| Body Lead | `1.0625rem` (17px) | `1.1875rem` (19px) | `1.60` | 400 |
| Body Default | `1rem` (16px) | `1rem` (16px) | `1.65` | 400 |
| Label / Eyebrow | `0.75rem` (12px) | `0.75rem` (12px) | `1.20` | 600 uppercase, `+0.08em` tracking |

---

## 4. Logo System — BP Monogram & Wordmark

- **Symbol (BP Monogram):** A minimal, balanced 40×40 geometric emblem on a rounded-square Navy (`#142D4E`) tile with crisp interlocking architectural strokes forming **B** and **P** in white, accented by a precision Teal (`#087E83`) modular bar/dot symbolizing connected business systems and upward flow.
- **Wordmark:** `BizPro` (Manrope 700, `#142D4E` on light / `#FFFFFF` on dark) + `Solution` (Manrope 500, `#087E83` on light / `#5AC2C6` on dark). Subtle weight and color contrast gives instant readability without clutter.
- **Clear Space:** Minimum padding equal to 25% of the monogram height on all sides.
- **Minimum Size:** Monogram icon 24×24px (favicon uses simplified sharp SVG); full lockup minimum width 150px.
- **Lockup Variants:**
  - `primary` — Navy tile monogram + dark wordmark (light headers).
  - `inverted` — White/Teal accent monogram + white wordmark (dark footer).
  - `mark` — Standalone BP monogram (favicon, social avatar).

---

## 5. Layout & Spacing System

- **Max Content Width:** `1280px` (`max-w-7xl`) with responsive horizontal padding (`px-5 sm:px-8 lg:px-10`).
- **Vertical Section Rhythm:** `py-16 md:py-24` (64px mobile / 96px desktop).
- **Border Radius:** Restrained and corporate — `rounded-lg` (8px) for buttons/inputs, `rounded-xl` (12px) for cards and structured panels.
- **Shadows:** Minimal hairline border (`border-[#DCE3EC]`) preferred; subtle shadow only on sticky header scroll, dropdown menus, and elevated primary panels.

---

## 6. Motion Guidelines

- Honor `prefers-reduced-motion: reduce`.
- Transitions limited to crisp 150ms–220ms `opacity` / `transform` / `color` interactions on hover, focus, dropdown open, and FAQ expand.
- Zero heavy scroll-jacking, parallax gimmicks, or bouncing icons.

---

## 7. Tone of Voice

- **Direct & Practical:** Speak to operational clarity, visibility, accountability, and measurable process improvement.
- **Business-First, Not Jargon-First:** Prefer *"connect sales, inventory, and accounting in one reliable workflow"* over *"leverage microservices-driven synergistic orchestration"*.
- **Honest & Grounded:** Never fabricate client logos, testimonials, awards, headcount, or ROI percentages. Use clear placeholders where facts are pending.
