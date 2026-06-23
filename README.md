# REVŌ — Diagnostic-First System Stability Service

Production website for REVŌ, a diagnostic-first laptop service for international students in Qingdao.

## Tech Stack

- Next.js 16 (App Router, SSG)
- TailwindCSS v4
- Framer Motion (scroll animations)
- Three.js (subtle 3D hero element)

## Quick Start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # code quality
```

## SEO Architecture

| Element | Location |
|---|---|
| LocalBusiness schema | `src/app/layout.tsx` |
| FAQ schema (6 questions) | `src/app/layout.tsx` |
| OpenGraph + Twitter Cards | `src/app/layout.tsx` |
| sitemap.xml | `public/sitemap.xml` |
| robots.txt | `public/robots.txt` |
| Canonical URL | Metadata in layout |
| GEO keywords | Metadata + body copy |

## Page Structure

```
Hero            → Outcome statement, single CTA
Problem Pain    → 6 relatable pain points
Services (3)    → Diagnosis / Stability Fix / Emergency Recovery
Pricing Table   → Transparent rows, diagnosis-first
Process (3)     → Send > Diagnose > Approve + Fix
FAQ (6)         → Objection handling
Testimonials    → 4 student stories + stats
Founder         → Transparency section
Contact CTA     → WhatsApp / WeChat / Instagram
```

## Contact

- WhatsApp: `wa.me/8617762036814`
- WeChat: `IsmailChekrouni`
- Instagram: `@ismail.chekrounii`

## Deployment (Vercel)

```bash
git init && git add . && git commit -m "init"
# Push to GitHub, then import at vercel.com/new
```

## Conversion Rules

- No discounts, urgency, countdowns
- Diagnosis (¥20) is always the entry point
- Pricing visible, not dominant
- Every section routes to contact
- Mobile-first responsive
