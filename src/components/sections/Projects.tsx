import { projects } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 md:px-12"
      style={{ background: "rgba(255,255,255,0.005)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Projects & Work"
          title={
            <>
              Things I&apos;ve{" "}
              <span className="gradient-text">shipped</span>
            </>
          }
          subtitle="Real projects from professional work and freelancing."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div
                className="glass rounded-2xl p-7 transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 h-full flex flex-col"
                data-hover
              >
                <span
                  className="inline-flex px-3 py-0.5 rounded-full text-xs font-semibold mb-4 self-start"
                  style={{
                    background: "rgba(99,102,241,0.12)",
                    color: "#6366F1",
                    border: "1px solid rgba(99,102,241,0.25)",
                  }}
                >
                  {p.tag}
                </span>
                <h3 className="font-syne font-bold text-base mb-2">{p.title}</h3>
                <p className="text-sm text-subtle leading-relaxed mb-5 flex-1">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2 py-0.5 rounded"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        color: "#64748B",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 mt-auto">
                  {"artifactLink" in p && p.artifactLink && (
                    <a
                      href={p.artifactLink}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200"
                      style={{
                        background: "rgba(99,102,241,0.12)",
                        color: "#6366F1",
                        border: "1px solid rgba(99,102,241,0.25)",
                      }}
                    >
                      View Artifacts →
                    </a>
                  )}
                  {"demoLink" in p && p.demoLink && (
                    <a
                      href={p.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200"
                      style={{
                        background: "rgba(34,197,94,0.10)",
                        color: "#22C55E",
                        border: "1px solid rgba(34,197,94,0.25)",
                      }}
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
