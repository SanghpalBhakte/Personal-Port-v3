# Technical reference
- **Editorial Layout & Design**: Clean typography using Google Fonts `DM Sans` & `DM Mono` via `next/font/google`.
- **Custom Cursor Interaction**: Cursor follower dot and ring with fine-pointer and reduced-motion detection.
- **Serverless API Routes**:
  - `POST /api/contact`: Direct message handler with Zod validation, honeypot spam protection, rate limiting, and email dispatch.
  - `GET / POST /api/stats`: Visitor counts and project reactions with Upstash Redis persistence (or ephemeral in-memory fallback).
  - `GET /api/projects`: Structured endpoint returning current project listings.
  - `GET /api/health`: Uptime and feature diagnostics.
- **Security headers** (set in `next.config.ts`): Content Security Policy, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy.
- **SEO Ready**: Automated dynamic `sitemap.ts`, `robots.ts`, and JSON-LD schema markup.

---

## Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict mode)
- **Styling**: Self-contained semantic CSS with CSS variables
- **Database / KV (Optional)**: Upstash Redis via `@upstash/redis`
- **Rate Limiting (Optional)**: `@upstash/ratelimit`
- **Email Service (Optional)**: Resend via `resend`
- **Validation**: Zod
- **Hosting Target**: Vercel

---

## Repository structure

```
portfolio/
├── app/
│   ├── api/
│   │   ├── contact/route.ts      # Contact form submission endpoint
│   │   ├── health/route.ts       # Health check and feature flags endpoint
│   │   ├── projects/route.ts     # Project metadata endpoint
│   │   └── stats/route.ts        # Views and project likes endpoint
│   ├── globals.css               # Editorial CSS styles and animations
│   ├── icon.svg                  # Favicon SVG asset for Next.js metadata
│   ├── layout.tsx                # Fonts, metadata, JSON-LD schema
│   ├── opengraph-image.tsx       # Generated social share image (Next.js ImageResponse)
│   ├── page.tsx                  # Single-page layout
│   ├── robots.ts                 # Dynamic robots.txt
│   └── sitemap.ts                # Dynamic sitemap generator
├── components/
│   ├── Archive.tsx               # Older design work and earlier portfolio sites
│   ├── ClipPlayer.tsx            # Click-to-play case study clip
│   ├── ContactSection.tsx        # Footer, social links, copy email, note form
│   ├── CustomCursor.tsx          # Interactive cursor dot and ring
│   ├── Header.tsx                # Top navigation and wordmark
│   ├── Hero.tsx                  # Hero section
│   ├── HowIWork.tsx              # Work principles and manifesto
│   ├── SelectedWork.tsx          # Project showcase
│   ├── Toast.tsx                 # Toast notification system
│   ├── Toolbox.tsx               # Tech stack grouping
│   └── VisualWork.tsx            # Design links to Behance
├── lib/
│   ├── data.ts                   # Portfolio content and project data
│   ├── db.ts                     # Upstash Redis client with memory fallback
│   ├── email.ts                  # Resend email dispatcher with logging fallback
│   └── rate-limit.ts             # Distributed rate limiter with memory fallback
├── public/
│   ├── design/                   # Behance covers for Visual work and the Archive
│   ├── og/                       # Image used in the social share preview
│   ├── projects/                 # Project screenshots (sample data only)
│   │   └── clarity-desk/         # Case study screens and the share-flow clip
│   └── favicon.svg               # Static SVG icon
├── types/
│   └── index.ts                  # Shared TypeScript interfaces
├── .editorconfig                 # Formatting rules
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── .prettierrc                   # Prettier configuration
├── CHANGELOG.md                  # Release log
├── CONTRIBUTING.md               # Contribution workflow
├── GLOSSARY.md                   # Words used for the site's sections
├── LICENSE                       # MIT License
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript compiler configuration
└── vercel.json                   # Cache policy configuration
```

---
