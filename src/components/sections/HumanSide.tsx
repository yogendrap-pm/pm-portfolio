import Image from "next/image";
import { interests } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function HumanSide() {
  return (
    <section id="human" className="py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="The Human Side"
          title={
            <>
              Beyond the{" "}
              <span className="gradient-text">product metrics</span>
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Photo placeholder */}
          <Reveal>
            <div className="w-full rounded-2xl overflow-hidden aspect-[4/5] relative" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
              <Image
                src="/profile.png"
                alt="Yogendra"
                fill
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={0.15}>
            <div className="flex flex-col gap-5">
              <h3
                className="font-syne font-bold leading-tight"
                style={{ fontSize: "clamp(22px, 3vw, 32px)", letterSpacing: "-0.02em" }}
              >
                A builder who happens to be a PM,
                <br />
                <span className="text-primary">not a PM who can't build.</span>
              </h3>

              <p className="text-muted leading-relaxed">
                I grew up watching my family run a small business that was
                underserved by traditional banking. That frustration became my
                obsession — making financial infrastructure work for people
                who've been excluded from it.
              </p>

              <p className="text-muted leading-relaxed">
                Outside work, I think deeply about systemic problems: why do
                loan officers still manually key in data? Why can't a kirana
                shop owner get credit in 10 minutes? These questions keep me
                up at night in the best possible way.
              </p>

              {/* Interests grid */}
              <div className="grid grid-cols-2 gap-3 mt-2">
                {interests.map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-sm text-muted">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                      style={{
                        background: "rgba(99,102,241,0.1)",
                        border: "1px solid rgba(99,102,241,0.2)",
                      }}
                    >
                      {item.icon}
                    </div>
                    {item.label}
                  </div>
                ))}
              </div>

              {/* Personal quote */}
              <div
                className="mt-2 p-5 rounded-xl"
                style={{
                  background: "rgba(99,102,241,0.07)",
                  borderLeft: "3px solid #6366F1",
                  border: "1px solid rgba(99,102,241,0.2)",
                  borderLeftWidth: 3,
                }}
              >
                <p className="font-syne font-semibold text-sm leading-relaxed">
                  "I measure my impact in time saved for borrowers,
                  <br />
                  not slides delivered to stakeholders."
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
