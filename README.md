# Yogendra's Portfolio

PM portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.
Live at: [yogendrap-pm/pm-portfolio](https://github.com/yogendrap-pm/pm-portfolio)

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion v11 |
| Fonts | Syne · DM Sans · JetBrains Mono (Google Fonts) |
| Language | TypeScript |
| Deployment | Vercel (recommended) |

## Running locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Content model

**All content lives in one file: `src/lib/data.ts`**

| Export | What it controls |
|---|---|
| `siteConfig` | Name, email, social links, location |
| `timelineItems` | Career history (Journey section) |
| `caseStudies` | Case study cards with metrics and narrative sections |
| `artifacts` | PRD / BRD / Architecture preview cards |
| `frameworks` | PM frameworks section |
| `skillGroups` | Skills section — grouped competencies |
| `projects` | Projects grid with artifact + demo links |
| `interests` | Human side section interests |

## Adding your CV

Drop your PDF at `public/cv.pdf`. The "↓ CV" button in the Navbar and
the "↓ Download CV (PDF)" button in the Contact section will activate automatically.

## Case study detail pages

Scaffolded at `src/app/case-studies/[slug]/page.tsx`.
Routes: `/case-studies/stp`, `/case-studies/ai-repayment`, `/case-studies/lender-os`.
Fill in the TODO sections in that file with your real narrative.

## What still needs your input

See **CHANGES_NEEDED.md** at the repo root for a full checklist.
Critical items: metric contradiction in AI Repayment case study, LinkedIn/social links, CV PDF.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout + fonts + metadata
│   ├── page.tsx                # Main page — assembles all sections
│   └── case-studies/[slug]/    # Case study detail pages
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Journey.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── Artifacts.tsx
│   │   ├── Frameworks.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── HumanSide.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Loader.tsx
│       ├── Reveal.tsx          # Scroll-triggered animation (respects prefers-reduced-motion)
│       ├── MarqueeTicker.tsx
│       ├── QuoteBlock.tsx
│       └── SectionHeader.tsx
├── lib/
│   └── data.ts                 # Single source of truth for all content
└── styles/
    └── globals.css
public/
└── profile.png                 # Profile photo
```

## Deploy

Push to GitHub and connect to [Vercel](https://vercel.com) — zero config needed for Next.js.
