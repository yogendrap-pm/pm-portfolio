import { timelineItems } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const tagClass = {
  primary: "tag-primary",
  accent: "tag-accent",
  gold: "tag-gold",
};

export default function Journey() {
  return (
    <section id="journey" className="py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Journey"
          title={
            <>
              From curiosity
              <br />
              to <span className="gradient-text">conviction</span>
            </>
          }
          subtitle="Not a linear path. A series of high-leverage bets that compound."
        />

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Center line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px timeline-line -translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {timelineItems.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="relative md:grid md:grid-cols-[1fr_80px_1fr] items-start gap-0">
                    {/* Desktop: alternate sides */}
                    {isLeft ? (
                      <>
                        <TimelineCard item={item} align="right" />
                        <DotCol highlight={item.highlight} />
                        <div />
                      </>
                    ) : (
                      <>
                        <div />
                        <DotCol highlight={item.highlight} />
                        <TimelineCard item={item} align="left" />
                      </>
                    )}

                    {/* Mobile: always full width with left dot */}
                    <div className="md:hidden flex gap-4 items-start">
                      <div className="flex flex-col items-center shrink-0">
                        <div
                          className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                          style={{
                            background: item.highlight ? "#22C55E" : "#6366F1",
                            boxShadow: item.highlight
                              ? "0 0 20px rgba(34,197,94,0.5)"
                              : "0 0 16px rgba(99,102,241,0.4)",
                            border: "3px solid #0B0F19",
                          }}
                        />
                        {i < timelineItems.length - 1 && (
                          <div
                            className="w-px flex-1 mt-2"
                            style={{
                              background:
                                "linear-gradient(to bottom, #6366F1, transparent)",
                              minHeight: 48,
                            }}
                          />
                        )}
                      </div>
                      <TimelineCard item={item} align="left" mobile />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function DotCol({ highlight }: { highlight: boolean }) {
  return (
    <div className="hidden md:flex justify-center pt-2 z-10 relative">
      <div
        className="w-3.5 h-3.5 rounded-full"
        style={{
          background: highlight ? "#22C55E" : "#6366F1",
          boxShadow: highlight
            ? "0 0 20px rgba(34,197,94,0.5)"
            : "0 0 16px rgba(99,102,241,0.4)",
          border: "3px solid #0B0F19",
        }}
      />
    </div>
  );
}

function TimelineCard({
  item,
  align,
  mobile = false,
}: {
  item: (typeof timelineItems)[0];
  align: "left" | "right";
  mobile?: boolean;
}) {
  return (
    <div
      className={`glass rounded-2xl p-6 md:p-7 transition-all duration-300 group hover:border-primary/30 hover:-translate-y-1 ${
        mobile ? "block" : "hidden md:block"
      } ${align === "right" ? "md:text-right" : "md:text-left"}`}
      style={{ boxShadow: "0 0 0 0 transparent" }}
    >
      <div className="font-mono text-xs text-primary tracking-widest mb-1.5">
        {item.year}
      </div>
      <div className="font-syne font-bold text-lg mb-1">{item.role}</div>
      <div className="text-muted text-sm mb-3">{item.company}</div>
      <p className="text-subtle text-sm leading-relaxed mb-4">
        {item.description}
      </p>
      <div
        className={`flex flex-wrap gap-1.5 ${align === "right" ? "md:justify-end" : ""}`}
      >
        {item.tags.map((tag, i) => (
          <span
            key={i}
            className={`tag-${tag.type as keyof typeof tagClass} inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium`}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  );
}
