"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { caseStudies } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const sectionLabels: Record<string, string> = {
  problem: "Problem",
  constraints: "Constraints",
  thinking: "My Thinking",
  solution: "Solution",
  tradeoffs: "Trade-offs",
  learnings: "Learnings",
};

export default function CaseStudies() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="casestudies"
      className="py-28 px-6 md:px-12"
      style={{ background: "rgba(255,255,255,0.005)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Case Studies"
          title={
            <>
              The work that{" "}
              <span className="gradient-text">actually mattered</span>
            </>
          }
          subtitle="Not polished decks. Real problems, real constraints, real impact."
        />

        <div className="mt-16 flex flex-col gap-8">
          {caseStudies.map((cs, i) => {
            const isOpen = openId === cs.id;
            return (
              <Reveal key={cs.id} delay={i * 0.1}>
                <div
                  className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/10"
                  data-hover
                >
                  {/* Header */}
                  <div className="p-8 md:p-10 flex flex-col md:flex-row gap-6 md:items-start md:justify-between">
                    <div className="flex-1">
                      <div className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
                        {cs.label}
                      </div>
                      <h3
                        className="font-syne font-extrabold mb-3"
                        style={{ fontSize: "clamp(22px, 3vw, 30px)", letterSpacing: "-0.02em" }}
                      >
                        {cs.title}
                      </h3>
                      <p className="text-muted text-sm md:text-base leading-relaxed max-w-xl mb-5">
                        {cs.tagline}
                      </p>
                      {/* Metrics */}
                      <div className="flex flex-wrap gap-3">
                        {cs.metrics.map((m) => (
                          <div
                            key={m.key}
                            className="text-center px-4 py-2.5 rounded-xl"
                            style={{
                              background: "rgba(255,255,255,0.03)",
                              border: "1px solid rgba(255,255,255,0.06)",
                            }}
                          >
                            <span className="block font-syne font-extrabold text-xl gradient-text">
                              {m.value}
                            </span>
                            <span className="font-mono text-xs text-subtle uppercase tracking-wider">
                              {m.key}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Icon */}
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                      style={{
                        background: "rgba(99,102,241,0.1)",
                        border: "1px solid rgba(99,102,241,0.25)",
                      }}
                    >
                      {cs.icon}
                    </div>
                  </div>

                  {/* Toggle */}
                  <button
                    onClick={() => setOpenId(isOpen ? null : cs.id)}
                    className="flex items-center gap-2 px-8 md:px-10 pb-6 font-medium text-sm text-primary hover:gap-3 transition-all duration-200"
                  >
                    {isOpen ? "Close case study" : "Read case study"}{" "}
                    <motion.span
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      →
                    </motion.span>
                  </button>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-8 md:px-10 pb-10 pt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                          style={{
                            borderTop: "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          {Object.entries(cs.sections).map(([key, val]) => (
                            <div
                              key={key}
                              className="rounded-xl p-5"
                              style={{
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid rgba(255,255,255,0.06)",
                              }}
                            >
                              <div className="flex items-center gap-2 font-syne font-bold text-xs text-primary uppercase tracking-widest mb-3">
                                <span
                                  className="w-1 h-3.5 rounded-sm"
                                  style={{ background: "#6366F1" }}
                                />
                                {sectionLabels[key]}
                              </div>
                              <p className="text-sm text-muted leading-relaxed">
                                {val}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
