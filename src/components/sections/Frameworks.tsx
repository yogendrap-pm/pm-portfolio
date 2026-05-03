import { frameworks } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function Frameworks() {
  return (
    <section
      id="frameworks"
      className="py-28 px-6 md:px-12"
      style={{ background: "rgba(255,255,255,0.005)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Product Thinking"
          title={
            <>
              How I <span className="gradient-text">think</span>
            </>
          }
          subtitle="Frameworks I've developed and refined through building in fintech."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {frameworks.map((fw, i) => (
            <Reveal key={fw.title} delay={i * 0.1}>
              <div
                className="glass rounded-2xl p-8 relative overflow-hidden transition-all duration-300 hover:border-white/10 hover:-translate-y-1"
                data-hover
              >
                {/* Background number */}
                <div
                  className="absolute top-3 right-5 font-syne font-extrabold pointer-events-none select-none"
                  style={{ fontSize: 72, color: "rgba(99,102,241,0.07)", lineHeight: 1 }}
                >
                  {fw.number}
                </div>
                <div className="text-3xl mb-4">{fw.icon}</div>
                <h3 className="font-syne font-bold text-lg mb-2">{fw.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">
                  {fw.desc}
                </p>
                <div className="flex flex-col gap-2.5">
                  {fw.steps.map((step, j) => (
                    <div key={j} className="flex gap-3 items-start text-sm text-subtle">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                        style={{
                          background: "rgba(99,102,241,0.12)",
                          border: "1px solid rgba(99,102,241,0.3)",
                          color: "#6366F1",
                        }}
                      >
                        {step.label}
                      </span>
                      <span>{step.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
