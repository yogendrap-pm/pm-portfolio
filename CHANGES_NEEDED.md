# CHANGES NEEDED — Yogendra's Portfolio

Items that require your real data before the portfolio is fully credible.
Each item maps to a `// TODO(yogendra):` comment in the codebase.

---

## CRITICAL — Fix before sharing with hiring panels

### 1. METRIC CONTRADICTION: AI Repayment Schedule Generator

Two locations show different values for the same metric:

| Location | File | Value |
|---|---|---|
| Case study metrics card | `src/lib/data.ts` → `caseStudies[1].metrics[1].value` | `"4 min"` |
| Projects section description | `src/lib/data.ts` → `projects[0].desc` | `"under 10 seconds"` |

**Action required:** Confirm the real figure, update both locations to the same value,
then remove the TODO comments in data.ts.

---

## HIGH — Social links & identity

### 2. LinkedIn URL
- **Where:** `src/lib/data.ts` → `siteConfig.linkedin`
- **Current:** empty string (icon hidden)
- **Action:** Add your real LinkedIn URL e.g. `https://linkedin.com/in/your-handle`

### 3. Twitter / X URL
- **Where:** `src/lib/data.ts` → `siteConfig.twitter`
- **Current:** empty string (icon hidden)
- **Action:** Add real URL or leave empty to keep hidden

### 4. Substack URL
- **Where:** `src/lib/data.ts` → `siteConfig.substack`
- **Current:** empty string (icon hidden)
- **Action:** Add real URL or leave empty to keep hidden

### 5. CV / Resume PDF
- **Where:** `public/cv.pdf` (file does not exist yet)
- **Buttons:** Navbar "↓ CV" + Contact "↓ Download CV (PDF)" both link to `/cv.pdf`
- **Action:** Drop your PDF at `portfolio/public/cv.pdf`

### 6. Warrior Gym Demo Link
- **Where:** `src/lib/data.ts` → `projects[3].demoLink`
- **Current:** empty string (button hidden)
- **Action:** Add your real Vercel deployment URL

---

## MEDIUM — Metric provenance (add baseline + timeframe + contribution)

Each metric in `caseStudies` has a `_meta` field with `baseline`, `timeframe`, and `note`.
Fill these in so a hiring panel can understand the context behind each number.
They are not currently rendered — once filled, ask to wire them into the UI.

| Metric | Location | What to fill |
|---|---|---|
| TAT: 10 min (from 5 days) | `stp.metrics[0]._meta` | Baseline TAT, when measured, your specific contribution vs team |
| 98% Automation Rate | `stp.metrics[1]._meta` | How measured, over what volume, timeframe |
| 3.2× Volume Growth | `stp.metrics[2]._meta` | Baseline volume, period, attribution |
| 60% Reduced Defaults | `ai-repayment.metrics[0]._meta` | Baseline default rate, measurement period |
| Schedule Gen Time | `ai-repayment.metrics[1]._meta` | **Resolve contradiction above first** |
| 92% Borrower Acceptance | `ai-repayment.metrics[2]._meta` | Sample size, timeframe, how measured |
| 40+ Active Lenders | `lender-os.metrics[0]._meta` | Clarify platform-level vs your direct contribution |
| 14 days onboarding | `lender-os.metrics[1]._meta` | Baseline, timeframe, your contribution |
| 85% Eng Time Saved | `lender-os.metrics[2]._meta` | Measurement methodology |

---

## LOW — Case study detail pages

Detail pages exist at `/case-studies/stp`, `/case-studies/ai-repayment`,
and `/case-studies/lender-os`. Every section in each page is a TODO placeholder.

**File:** `src/app/case-studies/[slug]/page.tsx`

Fill in each section using the template structure:
- **Context** — business situation when you joined
- **Constraints** — real constraints (tech, time, regulatory, team)
- **Options Considered** — alternatives evaluated and why ruled out
- **Decision** — what you chose and why
- **Outcome** — real numbers with baseline, timeframe, your contribution
- **What I'd Do Differently** — honest retrospective

---

## RESOLVED ✓

- [x] GitHub URL updated to `https://github.com/yogendrap-pm`
- [x] Email updated to `yogendrayp1108@gmail.com`
- [x] Dynamic copyright year in Footer
- [x] Skill percentage bars removed
- [x] Custom cursor removed (default browser cursor restored)
- [x] `prefers-reduced-motion` handled in Reveal component and orb CSS
- [x] Social icon aria-labels added
- [x] Profile image alt text made descriptive
- [x] Footer copyright year is dynamic
- [x] `https://vercel.com` placeholder link removed from projects
- [x] README rewritten with real project info
- [x] Placeholder strings (`yourname`, `yourhandle`, `you@yourname.com`) removed from siteConfig
