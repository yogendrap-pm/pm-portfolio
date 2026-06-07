export const siteConfig = {
  name: "Yogendra's Portfolio",
  title: "Yogendra's Portfolio — Product Manager | Fintech & Lending",
  email: "yogendrayp1108@gmail.com",
  // TODO(yogendra): add your LinkedIn URL e.g. https://linkedin.com/in/your-handle
  linkedin: "",
  github: "https://github.com/yogendrap-pm",
  // TODO(yogendra): add Twitter/X URL or leave empty string to keep icon hidden
  twitter: "",
  // TODO(yogendra): add Substack URL or leave empty string to keep icon hidden
  substack: "",
  location: "Mumbai, India",
  available: true,
};

export const timelineItems = [
  {
    year: "Jan 2026 — Present",
    role: "Product Manager",
    company: "Homeville Group · Mumbai",
    description:
      "Managing a co-lending platform's product workflows across gold loan, commercial vehicle, and retail lending. Built an STP system that reduced loan approval TAT to ~10 minutes by eliminating manual bottlenecks. Integrated OCR APIs with manual review interfaces into a unified decision layer, and shipped an AI-powered repayment schedule generator using the Claude API.",
    tags: [
      { label: "STP Engine", type: "accent" },
      { label: "Co-lending Platform", type: "primary" },
      { label: "AI Automation", type: "gold" },
    ],
    highlight: true,
  },
  {
    year: "Aug 2024 — Jan 2026",
    role: "Product Manager",
    company: "Western Capital Advisors · Mumbai",
    description:
      "Onboarded 7+ lending and technology partnerships in 6 months. Led API integration of CKYC and DigiLocker into KYC and e-sign workflows, cutting customer onboarding time by ~40%. Built a real-time HRMS–O365 integration to automate employee provisioning, and shipped a vernacular document signing feature for tier-2 and tier-3 markets.",
    tags: [
      { label: "KYC Automation", type: "primary" },
      { label: "API Integrations", type: "accent" },
      { label: "Workflow Automation", type: "primary" },
    ],
    highlight: false,
  },
];

export const caseStudies = [
  {
    id: "stp",
    label: "Case Study 01 · Lending Infrastructure",
    title: "STP Loan Processing Engine",
    tagline:
      "Reducing loan turnaround time from 5 days to 10 minutes through intelligent automation and API orchestration.",
    icon: "⚡",
    metrics: [
      {
        value: "10 min",
        key: "TAT (from 5 days)",
        // TODO(yogendra): confirm baseline TAT, exact timeframe measured, and your specific contribution vs team
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
      {
        value: "98%",
        key: "Automation Rate",
        // TODO(yogendra): confirm measurement methodology and timeframe
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
      {
        value: "3.2×",
        key: "Volume Growth",
        // TODO(yogendra): confirm over what period and attribution
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
    ],
    sections: {
      problem:
        "Manual loan processing required 12 touchpoints across 3 teams, averaging 5 working days. Sales was losing deals to faster competitors. Credit team was overwhelmed with repetitive checks.",
      constraints:
        "Existing CBS couldn't be replaced. 6 lender APIs had inconsistent schemas. Team had zero ML expertise. Had to ship in 90 days before board review.",
      thinking:
        "Instead of building AI, I mapped the decision tree. 78% of rejections followed 4 deterministic rules. I automated those first, then added bureau integration for decisioning. API schema normalization via a thin adapter layer.",
      solution:
        "Rules engine → Bureau API → Lender eligibility matrix → Auto-offer generation. Built a fallback queue for the 22% edge cases requiring human review. Created a unified webhook layer for all lender responses.",
      tradeoffs:
        "Chose speed over flexibility. Hard-coded rules that should have been configurable. Took on 18 months of tech debt. Decision: ship now, refactor in Q2. That Q2 refactor became the next case study.",
      learnings:
        "Most 'AI' problems are really deterministic logic problems in disguise. Get to 80% automation fast — the last 20% takes 80% of the effort and often isn't worth it at first.",
    },
  },
  {
    id: "ai-repayment",
    label: "Case Study 02 · AI × Fintech",
    title: "AI Repayment Schedule Generator",
    tagline:
      "Using Claude API to dynamically generate personalised repayment plans based on borrower cash flow patterns and lender constraints.",
    icon: "🤖",
    metrics: [
      {
        value: "60%",
        key: "Reduced Defaults",
        // TODO(yogendra): confirm baseline default rate, measurement period, attribution
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
      {
        // TODO(yogendra): METRIC CONTRADICTION — this card says "4 min"; the Projects section description
        // says "under 10 seconds". Confirm the correct value and update both locations.
        // See CHANGES_NEEDED.md for full context.
        value: "4 min",
        key: "Schedule Gen Time",
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
      {
        value: "92%",
        key: "Borrower Acceptance",
        // TODO(yogendra): confirm measurement methodology, sample size, timeframe
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
    ],
    sections: {
      problem:
        "One-size-fits-all EMI schedules were causing early delinquencies. Borrowers with seasonal income couldn't keep up with fixed monthly payments. Collection costs were rising 30% YoY.",
      constraints:
        "RBI guidelines on flexible EMI structures. Lenders needed predetermined schedules before disbursal. No historical cash flow data for first-time borrowers. Claude API rate limits at scale.",
      thinking:
        "Framed it as a structured output problem, not a chat problem. Designed a prompt engineering framework that takes borrower income pattern, lender constraints, and regulatory limits — then outputs a structured JSON repayment schedule with a human-readable explanation.",
      solution:
        "Built a prompt template library for 8 income archetypes (seasonal farmer, gig worker, salaried, etc.). Claude generates the schedule + explanation. A validation layer checks regulatory compliance before surfacing to borrower. Borrower can negotiate in natural language.",
      tradeoffs:
        "Latency vs. quality: streaming felt faster but broke our validation pipeline. Chose batch generation with a 'pending' state rather than streaming. Cost per schedule: ₹0.8 vs. ₹0 for rigid schedules. Justified by 60% default reduction.",
      learnings:
        "LLMs are product features, not products. The moat isn't the AI — it's the domain knowledge baked into the prompts, the validation layer, and the UX. We rebuilt prompts 11 times before it felt right.",
    },
  },
  {
    id: "lender-os",
    label: "Case Study 03 · Partnership Platform",
    title: "Lender Partnership OS",
    tagline:
      "Building a self-serve integration layer that scaled lender partnerships without proportional engineering effort.",
    icon: "🏦",
    metrics: [
      {
        value: "40+",
        key: "Active Lenders",
        // TODO(yogendra): clarify — platform-level count, not solely your individual contribution
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
      {
        value: "14 days",
        key: "Onboarding (from 60)",
        // TODO(yogendra): confirm baseline, timeframe, and your specific contribution
        _meta: { baseline: "60 days", timeframe: "TODO", note: "TODO" },
      },
      {
        value: "85%",
        key: "Eng Time Saved",
        // TODO(yogendra): confirm measurement methodology
        _meta: { baseline: "TODO", timeframe: "TODO", note: "TODO" },
      },
    ],
    sections: {
      problem:
        "Each new lender onboarding took 60 days and 2 engineers. At 5 lenders we were barely surviving. To hit our disbursement target we needed 40+. The math didn't work.",
      constraints:
        "Every lender had different: API schemas, auth mechanisms, rate limits, eligibility criteria, and documentation quality. Some had no APIs at all — email-based workflows only.",
      thinking:
        "Studied Stripe Connect and Plaid's partner models. Built an abstraction taxonomy: every lender interaction maps to one of 6 event types. Wrote a universal schema and adapter framework before writing code. Made the schema the product.",
      solution:
        "Config-driven integration framework: lender onboarding via JSON config + webhook spec. Built a sandbox environment for lenders to self-test. Created a no-code eligibility rule builder so partnership managers could update criteria without engineers.",
      tradeoffs:
        "Flexibility vs. maintainability. The config-driven approach covered 75% of cases. The other 25% still needed custom code. Chose to accept this — the 25% were large enough lenders worth the effort.",
      learnings:
        "The best API design is one that makes the next integration obvious. Internal APIs deserve the same care as external ones. We stopped thinking of lender integrations as projects and started treating them as products.",
    },
  },
];

export const artifacts = [
  {
    id: "prd1",
    type: "PRD",
    name: "STP Engine v1.0",
    desc: "Product Requirements Document for the Straight-Through Processing loan engine. Includes system design, API contracts, and acceptance criteria.",
    icon: "📋",
    color: "primary",
    // TODO(yogendra): replace preview text with your actual PRD content, or upload /public/artifacts/stp-prd.pdf
    preview: `PRODUCT REQUIREMENTS DOCUMENT
STP Loan Processing Engine v1.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OVERVIEW
Reduce loan TAT from 5 days → 10 minutes via
straight-through processing for eligible applicants.

OBJECTIVES
• Automate 80%+ of loan decisioning
• Reduce manual touchpoints from 12 to ≤2
• API-first design for lender integrations

API CONTRACT
POST /v1/applications
{
  "applicant_id": "string",
  "loan_amount": 500000,
  "product_type": "personal_loan",
  "lender_preferences": ["hdfc", "axis"]
}

ACCEPTANCE CRITERIA
✓ P95 processing time ≤ 10 minutes
✓ Fallback to human queue if bureau unavailable
✓ Zero data loss on system failure
✓ 99.9% uptime SLA`,
  },
  {
    id: "brd1",
    type: "BRD",
    name: "Lender Integration Framework",
    desc: "Business Requirements Document for the config-driven lender onboarding platform. Covers all 6 integration event types.",
    icon: "📊",
    color: "accent",
    // TODO(yogendra): replace preview text with your actual BRD content, or upload /public/artifacts/lender-brd.pdf
    preview: `BUSINESS REQUIREMENTS DOCUMENT
Lender Integration Platform
━━━━━━━━━━━━━━━━━━━━━━━━━━━

BUSINESS PROBLEM
Each lender onboarding: 60 days, 2 engineers.
Target: 40+ lenders in 12 months. Math doesn't work.

SUCCESS METRICS
• Onboarding time: 60 days → 14 days
• Engineering hours: 160hrs → 24hrs per lender
• Active lenders: growing portfolio

6 INTEGRATION EVENT TYPES
1. Eligibility Check
2. Application Submission
3. Document Collection
4. Offer Generation
5. Disbursement Trigger
6. Repayment Event

CORE REQUIREMENTS
✓ Config-driven via JSON schema
✓ Sandbox for lender self-testing
✓ No-code rule builder
✓ Real-time webhook dashboard
✓ SLA monitoring per lender`,
  },
  {
    id: "arch1",
    type: "Architecture",
    name: "AI Repayment System Design",
    desc: "System architecture for the Claude API integration. Shows prompt pipeline, validation layer, and fallback mechanisms.",
    icon: "🏗️",
    color: "gold",
    // TODO(yogendra): replace preview with your actual architecture diagram or upload /public/artifacts/ai-arch.pdf
    preview: `SYSTEM ARCHITECTURE
AI Repayment Schedule Generator
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

┌─────────────────────────────┐
│      Borrower Input Layer   │
│  Income Pattern + Constraints│
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│   Prompt Engineering Layer  │
│  Income Archetype Classifier│
│  Context Assembly Engine    │
│  Template Library (8 types) │
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│      Claude API (Sonnet)    │
│  Structured JSON Output     │
│  Schedule + Explanation     │
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│      Validation Layer       │
│  RBI Compliance Check       │
│  Lender Constraint Check    │
│  Rejection → Fallback Prompt│
└──────────────┬──────────────┘
               ↓
        Borrower-Facing UI`,
  },
  {
    id: "fw1",
    type: "Framework",
    name: "Lending Product Metrics Tree",
    desc: "North Star metric decomposition framework. Maps borrower journey touchpoints to leading indicators and business outcomes.",
    icon: "🧩",
    color: "purple",
    preview: `METRICS TREE
North Star: Net Disbursement Volume (₹)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

├── ACQUISITION
│   ├── Lead Volume
│   ├── Lead → Application Conversion %
│   └── Channel Attribution
│
├── PROCESSING
│   ├── Application → Offer Conversion %
│   ├── Median TAT (minutes)
│   ├── STP Rate % (auto-decisioned)
│   └── Bureau Pull Success Rate %
│
├── ACCEPTANCE
│   ├── Offer → Acceptance Rate %
│   ├── Acceptance → Disbursal Time
│   └── Drop-off Analysis by Step
│
└── PORTFOLIO HEALTH
    ├── 30/60/90 DPD %
    ├── Repayment Rate %
    └── NPA %`,
  },
  {
    id: "prd2",
    type: "PRD",
    name: "No-Code Rule Builder",
    desc: "Product spec for the eligibility rule configuration tool used by partnership managers.",
    icon: "📋",
    color: "primary",
    // TODO(yogendra): replace preview with your actual PRD content
    preview: `PRODUCT REQUIREMENTS DOCUMENT
No-Code Eligibility Rule Builder
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROBLEM
Engineers spend 40hrs/lender updating eligibility.
Partnership managers need to move faster.

SOLUTION
No-code rule builder — zero engineering required.

KEY FEATURES
✓ Drag-and-drop AND/OR logic builder
✓ 25+ pre-built conditions
✓ Rule simulation with test profiles
✓ Version control with rollback
✓ Compliance audit trail

RULE SCHEMA
{
  "lender_id": "hdfc_001",
  "rules": [
    {
      "field": "cibil_score",
      "operator": "gte",
      "value": 700
    },
    {
      "field": "monthly_income",
      "operator": "gte",
      "value": 25000
    }
  ],
  "logic": "AND"
}`,
  },
  {
    id: "res1",
    type: "Research",
    name: "SME Borrower User Research",
    desc: "Depth interviews with SME owners on their lending experience. Core insight: trust, not speed, drives decisions.",
    icon: "🔬",
    color: "accent",
    // TODO(yogendra): replace preview with your actual research synthesis
    preview: `USER RESEARCH SYNTHESIS
SME Lending Experience Study
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

METHODOLOGY
Depth interviews across loan types

TOP INSIGHT
Borrowers do NOT optimise for lowest rate.
They optimise for:
TRUST → SPEED → AMOUNT → RATE

KEY FINDINGS

1. "Bank ke chakkar" = #1 pain point
   Multiple branch visits per application.

2. Rejection without explanation = permanent
   trust loss. "They just said no. I don't
   know why."

3. Fastest acceptable TAT: 24 hours for ₹5L+
   Beyond 3 days = competitive loss.

4. Informal lenders win on relationship,
   not product. "My sahukar knows my business.
   The bank doesn't."

DESIGN IMPLICATIONS
→ Build for transparency, not just speed
→ Explain every decision in plain language
→ Proactive updates > reactive tracking`,
  },
];

export const frameworks = [
  {
    number: "01",
    icon: "🎯",
    title: "LEVER Framework",
    desc: "My prioritisation model for fintech products. Cuts through regulatory pressure vs. user needs vs. business goals.",
    steps: [
      { label: "L", text: "Legal & Regulatory Floor — what's non-negotiable" },
      { label: "E", text: "Economic Impact — revenue or cost implication" },
      { label: "V", text: "Volume of users affected by this decision" },
      { label: "E", text: "Effort to build reliably at production scale" },
      { label: "R", text: "Reversibility of the decision if wrong" },
    ],
  },
  {
    number: "02",
    icon: "🔁",
    title: "API Contract First Principle",
    desc: "For integration-heavy products: write the API contract before a single line of code. The contract is the requirement.",
    steps: [
      { label: "1", text: "Define the data model as the single source of truth" },
      { label: "2", text: "Write the OpenAPI spec before engineering starts" },
      { label: "3", text: "Validate contract with 3 real partner use cases" },
      { label: "4", text: "Treat schema changes as breaking changes from day 1" },
    ],
  },
  {
    number: "03",
    icon: "⚡",
    title: "Automation Wedge Model",
    desc: "A structured approach to introducing automation in manual-heavy workflows without disrupting existing operations.",
    steps: [
      { label: "1", text: "Map every decision point in the manual flow" },
      { label: "2", text: "Classify: deterministic vs. judgment-based" },
      { label: "3", text: "Automate the deterministic 70-80% first" },
      { label: "4", text: "Human-in-loop for edge cases, then iterate" },
    ],
  },
  {
    number: "04",
    icon: "🏗️",
    title: "Platform Thinking for B2B",
    desc: "Every internal tool is a product for teammates. I apply platform thinking to internal systems the same as customer-facing ones.",
    steps: [
      { label: "1", text: "Identify internal customers and their JTBD" },
      { label: "2", text: "Build for configurability, not just current use case" },
      { label: "3", text: "Document as if an external developer will use it" },
      { label: "4", text: "Instrument everything — internal tools need analytics too" },
    ],
  },
];

// Skill groups — no self-rated percentages
export const skillGroups = [
  {
    group: "Product & Strategy",
    skills: [
      "Product Strategy & Roadmapping",
      "Stakeholder Management",
      "User Research & Discovery",
      "Prioritisation Frameworks",
    ],
  },
  {
    group: "Technical",
    skills: [
      "API Design & System Architecture",
      "Data Analysis & SQL",
      "AI / LLM Product Design",
      "OCR & Document Pipelines",
    ],
  },
  {
    group: "Fintech Domain",
    skills: [
      "Co-lending & Lender Partnerships",
      "Credit Lifecycle Management",
      "Regulatory Compliance (RBI)",
      "KYC / e-Sign Workflows",
    ],
  },
  {
    group: "Execution & Tools",
    skills: [
      "Figma & Prototyping",
      "Prompt Engineering",
      "Jira / Linear / Notion",
      "Metabase / Analytics",
    ],
  },
];

export const projects = [
  {
    tag: "AI Tool · Homeville Group",
    title: "AI Repayment Schedule Generator",
    // TODO(yogendra): METRIC CONTRADICTION — this desc says "under 10 seconds";
    // the case study card (ai-repayment metrics) says "4 min". Confirm correct value.
    // See CHANGES_NEEDED.md for full context.
    desc: "Designed and shipped an AI tool using Claude API + prompt engineering to auto-generate loan repayment schedules. Reduced schedule creation time from 20+ minutes to under 10 seconds for operations teams.",
    stack: ["Claude API", "Prompt Engineering", "Fintech", "Ops Tooling"],
    artifactLink: "#artifacts",
    caseStudyLink: "/case-studies/ai-repayment",
  },
  {
    tag: "Platform · Homeville Group",
    title: "STP Loan Processing Engine",
    desc: "Architected a Straight Through Processing pipeline that automated credit decisioning end-to-end — from bureau checks to offer generation — reducing approval TAT to ~10 minutes.",
    stack: ["STP", "API Orchestration", "Credit Decisioning", "Co-lending"],
    artifactLink: "#artifacts",
    caseStudyLink: "/case-studies/stp",
  },
  {
    tag: "Integration · Western Capital",
    title: "HRMS–O365 Real-Time Integration",
    desc: "Designed and delivered a real-time sync between HRMS and Microsoft O365, automating employee onboarding provisioning and eliminating manual IT handoff delays.",
    stack: ["HRMS", "Microsoft O365", "Workflow Automation", "APIs"],
    artifactLink: "#artifacts",
  },
  {
    tag: "Freelance · Full-Stack",
    title: "Warrior Gym Management App",
    desc: "Built a full-stack gym management web app with JWT auth, member management, attendance tracking, lead-to-member pipeline, and a real-time analytics dashboard. Deployed on Vercel + Render.",
    stack: ["React 19", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT", "Recharts"],
    // TODO(yogendra): replace with real Vercel URL for Warrior Gym app
    demoLink: "",
  },
];

export const interests = [
  { icon: "📚", label: "Financial history & economics" },
  { icon: "♟️", label: "Chess & game theory" },
  { icon: "🏃", label: "Distance running" },
  { icon: "✍️", label: "Writing about fintech" },
  { icon: "🎙️", label: "System design podcasts" },
  { icon: "🌏", label: "Travelling to understand markets" },
];
