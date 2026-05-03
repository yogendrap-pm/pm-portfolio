"use client";

import { useRef, useEffect, useState } from "react";
import { skills } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-28 px-6 md:px-12">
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
        <Reveal>
          <div
            ref={ref}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {skills.map((s) => (
              <div
                key={s.name}
                className="glass rounded-xl p-5"
                data-hover
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium">{s.name}</span>
                  <span className="font-mono text-xs text-primary">{s.pct}%</span>
                </div>
                <div
                  className="h-1 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="skill-bar-fill"
                    style={{ width: animate ? `${s.pct}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
