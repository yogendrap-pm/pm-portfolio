const items = [
  "Fintech",
  "Lending Infrastructure",
  "AI Automation",
  "API Design",
  "System Architecture",
  "Workflow Automation",
  "Lender Partnerships",
  "Product Strategy",
  "STP Engines",
  "LLM Integration",
];

export default function MarqueeTicker() {
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-y py-4"
      style={{
        background:
          "linear-gradient(135deg,rgba(99,102,241,0.06),rgba(34,197,94,0.03))",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      <div
        className="flex gap-16 w-max"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-16 shrink-0">
            <span className="font-mono text-xs text-subtle tracking-wider">
              {item}
            </span>
            <span className="font-mono text-xs text-primary">→</span>
          </span>
        ))}
      </div>
    </div>
  );
}
