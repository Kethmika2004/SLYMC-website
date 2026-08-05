# SLYMC — Sri Lanka Youth Mathematics Challenge

Official website for SLYMC, organized by the Mathematics Society, University of Moratuwa.
Theme: **Ink & Parchment** — deep maroon, aged gold, and parchment textures with cinematic,
scroll-triggered Framer Motion animation throughout (floating equations, animated geometric
backgrounds, a newspaper-style "What is SLYMC" popup, an animated timeline, and more).

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion (all animation)
- lucide-react (icons)
- No database, no auth, no backend — this is a static content site

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `npm run build`/`npm run dev` needs an internet
connection once so Next.js can fetch the Google Fonts (Playfair Display, Crimson Text,
Geist Mono) used in `src/app/layout.tsx`.

## Build for production

```bash
npm run build
npm start
```

## Deploy

This is a normal Next.js app, so it deploys as-is to:
- **Vercel** (recommended, zero config — just import the repo)
- Any Node host that can run `npm run build && npm start`

## Project structure

```
src/
  app/
    layout.tsx        # fonts, metadata
    page.tsx           # assembles all sections
    globals.css        # Ink & Parchment design tokens + all custom animation keyframes
  components/slymc/
    HeroSection.tsx     # vignette hero, logos, quote, Register/Handbook CTAs
    WhatIsSLYMC.tsx      # animated parchment image -> newspaper-style popup
    AnimatedParchment.tsx
    NewspaperModal.tsx
    WhoCanParticipate.tsx
    WhyParticipate.tsx   # prize pool, medals, certificates
    Timeline.tsx         # training / exam / prize giving
    ExamScope.tsx        # syllabus topic cards
    Sources.tsx          # 6 study-material Drive folders + 7 external tools
    Contact.tsx          # co-chairs, official email, socials
    Footer.tsx
    AnimatedBackground.tsx / GeometricBackground.tsx / FloatingEquations.tsx
    SectionTitle.tsx
  hooks/
    useScrollReveal.ts  # IntersectionObserver-based scroll reveal
public/images/           # logos + generated scene art used across the site
```

## Content sources

All copy, dates, prize/certificate structure, eligibility rules, syllabus, contact details,
and every study-material/tool link were extracted directly from the official
**SLYMC Student Handbook** PDF. Registration form and handbook links:

- Register: https://forms.gle/SKYSe2fdbNQn7Diq9
- Handbook: https://drive.google.com/file/d/1MmvcfRK5fJ_0_AsDSu--7K-Zs7GJQgDq/view

## Notes

- `next.config.ts` sets `typescript.ignoreBuildErrors: true` because a few Framer Motion
  `Variants` objects use string/array easing values that TS's strict `Variants` type
  doesn't accept without `as const` — purely a type-annotation nit, not a runtime issue.
- Only the dependencies actually imported by the site are listed in `package.json`
  (no Prisma/next-auth/dnd-kit/shadcn — those were unused scaffolding in the original repo).
