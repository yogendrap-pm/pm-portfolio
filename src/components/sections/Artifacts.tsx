"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { artifacts } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const colorMap: Record<string, string> = {
  primary: "rgba(99,102,241,0.1)",
  accent: "rgba(34,197,94,0.1)",
  gold: "rgba(245,158,11,0.1)",
  purple: "rgba(139,92,246,0.1)",
};
const borderMap: Record<string, string> = {
  primary: "rgba(99,102,241,0.25)",
  accent: "rgba(34,197,94,0.25)",
  gold: "rgba(245,158,11,0.25)",
  purple: "rgba(139,92,246,0.25)",
};

export default function Artifacts() {
  const [active, setActive] = useState<(typeof artifacts)[0] | null>(null);

  return (
    <section id="artifacts" className="py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Artifacts"
          title={
            <>
              The <span className="gradient-text">paper trail</span>
            </>
          }
          subtitle="PRDs, BRDs, architecture diagrams, and frameworks I've shipped. Click to preview."
        />

        <Reveal className="mt-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {artifacts.map((a) => (
              <button
                key={a.id}
                onClick={() => setActive(a)}
                className="artifact-card glass text-left rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 relative group"
                data-hover
              >
                <span className="artifact-arrow text-subtle group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 absolute top-5 right-5 text-lg">
                  ↗
                </span>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{
                    background: colorMap[a.color] || colorMap.primary,
                    border: `1px solid ${borderMap[a.color] || borderMap.primary}`,
                  }}
                >
                  {a.icon}
                </div>
                <div className="font-mono text-xs text-subtle uppercase tracking-widest mb-2">
                  {a.type}
                </div>
                <div className="font-syne font-bold text-base mb-2">
                  {a.name}
                </div>
                <p className="text-xs text-subtle leading-relaxed">{a.desc}</p>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
          >
            <motion.div
              className="relative rounded-2xl overflow-hidden w-full max-w-2xl max-h-[80vh] overflow-y-auto"
              style={{
                background: "#0F1422",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="flex items-start justify-between p-8 pb-0">
                <div>
                  <div className="font-mono text-xs text-primary uppercase tracking-widest mb-2">
                    {active.type}
                  </div>
                  <h3 className="font-syne font-bold text-xl">{active.name}</h3>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg text-subtle hover:text-red-400 transition-colors shrink-0"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  ✕
                </button>
              </div>
              <div className="p-8">
                <p className="text-muted text-sm mb-5">{active.desc}</p>
                <div
                  className="rounded-xl p-6 font-mono text-xs leading-loose whitespace-pre-wrap"
                  style={{
                    background: "#0B0F19",
                    border: "1px solid rgba(255,255,255,0.06)",
                    color: "#94A3B8",
                  }}
                >
                  {active.preview}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
