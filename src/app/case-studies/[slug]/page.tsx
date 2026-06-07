import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/data";

// TODO(yogendra): fill in each section below with your real case study narrative.
// The structure follows: Context → Constraints → Options Considered → Decision → Outcome → Retrospective

interface Props {
  params: { slug: string };
}

const detailSections: Record<string, {
  context: string;
  constraints: string;
  optionsConsidered: string;
  decision: string;
  outcome: string;
  retrospective: string;
}> = {
  stp: {
    context:
      "TODO(yogendra): describe the business context — what the platform was, who the users were, and why this problem mattered when you joined.",
    constraints:
      "TODO(yogendra): list the real constraints you faced — tech debt, timelines, team size, regulatory, budget.",
    optionsConsidered:
      "TODO(yogendra): describe 2-3 options you evaluated (e.g. buy vs build, ML vs rules engine) and why you ruled them out.",
    decision:
      "TODO(yogendra): explain the specific decision you made and the reasoning — not just what, but why this over the alternatives.",
    outcome:
      "TODO(yogendra): describe the measurable outcome — with baseline, timeframe, and your specific contribution clearly separated from team/company contribution.",
    retrospective:
      "TODO(yogendra): what would you do differently? What surprised you? What would you tell a PM starting this project today?",
  },
  "ai-repayment": {
    context:
      "TODO(yogendra): describe what the repayment schedule problem looked like before you started — who was affected, what the manual process was.",
    constraints:
      "TODO(yogendra): real constraints — Claude API rate limits, RBI compliance requirements, ops team adoption curve.",
    optionsConsidered:
      "TODO(yogendra): what alternatives did you consider? Hard-coded templates? Rules engine? Fine-tuned model?",
    decision:
      "TODO(yogendra): why Claude API + prompt engineering specifically? Walk through the reasoning.",
    outcome:
      "TODO(yogendra): real outcome with confirmed numbers. NOTE: resolve the metric contradiction first — '4 min' (case study card) vs 'under 10 seconds' (projects section). See CHANGES_NEEDED.md.",
    retrospective:
      "TODO(yogendra): what would you do differently? Prompt engineering lessons? Anything you'd build into the product from day one?",
  },
  "lender-os": {
    context:
      "TODO(yogendra): describe the lender partnership landscape when you joined — how many lenders, what the onboarding process looked like.",
    constraints:
      "TODO(yogendra): real constraints — heterogeneous APIs, no dedicated engineering bandwidth, compliance requirements per lender.",
    optionsConsidered:
      "TODO(yogendra): what integration patterns did you consider? Direct integrations? Third-party aggregator? Config-driven framework?",
    decision:
      "TODO(yogendra): why the config-driven approach? What were the tradeoffs you consciously accepted?",
    outcome:
      "TODO(yogendra): real outcome — clarify that 40+ lenders is platform-level, not solely your contribution. Describe what you specifically drove.",
    retrospective:
      "TODO(yogendra): what would you refactor? What's the biggest thing you learned about platform/partner product?",
  },
};

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.id }));
}

export default function CaseStudyPage({ params }: Props) {
  const cs = caseStudies.find((c) => c.id === params.slug);
  if (!cs) notFound();

  const detail = detailSections[cs.id];

  const sections = [
    { label: "Context", content: detail?.context },
    { label: "Constraints", content: detail?.constraints },
    { label: "Options Considered", content: detail?.optionsConsidered },
    { label: "Decision", content: detail?.decision },
    { label: "Outcome", content: detail?.outcome },
    { label: "What I'd Do Differently", content: detail?.retrospective },
  ];

  return (
    <main className="min-h-screen px-6 md:px-12 py-28 max-w-4xl mx-auto">
      {/* Back */}
      <a
        href="/#casestudies"
        className="inline-flex items-center gap-2 font-mono text-xs text-subtle hover:text-white transition-colors mb-12 uppercase tracking-widest"
      >
        ← Back to case studies
      </a>

      {/* Header */}
      <div className="mb-12">
        <div className="font-mono text-xs text-accent tracking-widest uppercase mb-4">
          {cs.label}
        </div>
        <h1
          className="font-syne font-extrabold mb-4"
          style={{ fontSize: "clamp(28px, 5vw, 52px)", letterSpacing: "-0.03em" }}
        >
          {cs.title}
        </h1>
        <p className="text-muted text-lg leading-relaxed max-w-2xl">{cs.tagline}</p>
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap gap-4 mb-14">
        {cs.metrics.map((m) => (
          <div
            key={m.key}
            className="px-5 py-3 rounded-xl text-center"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <span className="block font-syne font-extrabold text-2xl gradient-text">
              {m.value}
            </span>
            <span className="font-mono text-xs text-subtle uppercase tracking-wider">
              {m.key}
            </span>
          </div>
        ))}
      </div>

      {/* Detail sections */}
      <div className="flex flex-col gap-8">
        {sections.map(({ label, content }) => (
          <div
            key={label}
            className="rounded-2xl p-7"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <h2
              className="font-syne font-bold text-sm uppercase tracking-widest mb-3"
              style={{ color: "#6366F1" }}
            >
              {label}
            </h2>
            <p className="text-muted leading-relaxed">{content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
