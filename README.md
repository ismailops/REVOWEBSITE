# REVŌ — Laptop Diagnosis & System Recovery

Production website for REVŌ, a laptop diagnosis and system recovery service for international students in China.

## Tech Stack

- Next.js 16 (App Router)
- TailwindCSS v4
- Framer Motion (scroll animations)
- TypeScript

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Deploy — zero config required

Set `NEXT_PUBLIC_SITE_URL` in environment if different from default.

## Contact

WhatsApp: `wa.me/8617762036814`
WeChat: `IsmailChekrouni`

## SEO

- Structured data (LocalBusiness schema) in `src/app/layout.tsx`
- OpenGraph metadata configured
- SEO keywords set in layout metadata
- Robots config allows indexing

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, SEO, schema
│   ├── page.tsx            # Section assembly
│   ├── globals.css         # Tailwind v4 theme
│   └── api/contact/route.ts # Contact endpoint with rate limiting
└── components/
    ├── Hero.tsx            # Primary conversion section
    ├── ThreeScene.tsx      # Subtle 3D wireframe object (Three.js)
    ├── ProblemAwareness.tsx # Pain point cards
    ├── HowItWorks.tsx      # 3-step process
    ├── Pricing.tsx         # Psychology-optimized pricing
    ├── Trust.tsx           # Testimonials + stats
    ├── About.tsx           # Founder story
    ├── CTA.tsx             # Contact form section
    ├── Header.tsx          # Fixed navigation
    ├── Footer.tsx          # Site footer
    └── ScrollAnimation.tsx # Reusable scroll wrapper
```

## Conversion Design

- No discounts, countdowns, or urgency manipulation
- Diagnosis is always the first step (¥20)
- Pricing visible but not dominant
- Every section routes to contact
- Trust signals throughout
- Mobile-first responsive
