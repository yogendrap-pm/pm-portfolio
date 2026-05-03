# PM Portfolio — Next.js

Premium PM portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Syne (headings), DM Sans (body), JetBrains Mono (code)
- **Language**: TypeScript

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:3000
```

## Personalization (required before deploying)

### 1. Update your info — `src/lib/data.ts`
```ts
export const siteConfig = {
  name: "Your Real Name",
  email: "you@yourname.com",
  linkedin: "https://linkedin.com/in/yourhandle",
  github: "https://github.com/yourhandle",
  twitter: "https://twitter.com/yourhandle",
  substack: "https://yourname.substack.com",
};
```

### 2. Add your photo
- Add your photo as `/public/photo.jpg`
- Then update `HumanSide.tsx`:
```tsx
// Replace the placeholder div with:
<Image
  src="/photo.jpg"
  alt="Your Name"
  width={600}
  height={750}
  className="w-full rounded-2xl object-cover"
  style={{ aspectRatio: "4/5" }}
/>
```

### 3. Update case studies, timeline, metrics
All content lives in `src/lib/data.ts`. Edit values to match your actual experience.

## Folder Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + fonts + metadata
│   │   └── page.tsx            # Main page — assembles all sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Journey.tsx
│   │   │   ├── CaseStudies.tsx
│   │   │   ├── Artifacts.tsx
│   │   │   ├── Frameworks.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── HumanSide.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Cursor.tsx
│   │       ├── Loader.tsx
│   │       ├── Reveal.tsx
│   │       ├── MarqueeTicker.tsx
│   │       ├── QuoteBlock.tsx
│   │       └── SectionHeader.tsx
│   ├── lib/
│   │   ├── data.ts             # ALL content lives here
│   │   └── utils.ts
│   └── styles/
│       └── globals.css
├── public/
│   └── (add photo.jpg here)
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Deploy to Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and connect to Vercel dashboard — zero config needed.

## Deploy to Netlify

```bash
npm run build
# Upload the .next folder or connect GitHub repo
```

## Customization Tips

- **Colors**: Edit CSS variables in `globals.css` under `:root`
- **Fonts**: Swap font imports in `app/layout.tsx`
- **Add sections**: Create a new file in `components/sections/`, import in `page.tsx`
- **Animation speed**: Adjust `duration` values in Framer Motion components
