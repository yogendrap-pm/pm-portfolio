import { skillGroups } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Skills"
          title={
            <>
              Toolkit &{" "}
              <span className="gradient-text">Depth</span>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.08}>
              <div className="glass rounded-xl p-6 h-full" data-hover>
                <h3
                  className="font-syne font-bold text-sm mb-4"
                  style={{ color: "#6366F1" }}
                >
                  {group.group}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span
                        className="w-1 h-1 rounded-full shrink-0"
                        style={{ background: "#22C55E" }}
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
