"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const line1 = "Yogendra's".split("");
const line2 = "Portfolio".split("");

const roles = ["Product Manager", "Fintech Builder", "AI Automation", "Systems Thinker"];

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 1000);
    const hide = setTimeout(() => {
      clearInterval(roleInterval);
      setVisible(false);
    }, 4200);
    return () => {
      clearInterval(roleInterval);
      clearTimeout(hide);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#0B0F19" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(99,102,241,0.12), transparent)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Staggered letters — line 1 */}
            <div className="flex gap-[0.04em] mb-1">
              {line1.map((l, i) => (
                <motion.span
                  key={i}
                  className="font-syne font-extrabold"
                  style={{
                    fontSize: "clamp(32px, 6vw, 64px)",
                    letterSpacing: "-0.02em",
                    background: "linear-gradient(135deg, #fff 30%, #6366F1 70%, #22C55E 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l === " " ? " " : l}
                </motion.span>
              ))}
            </div>

            {/* Staggered letters — line 2 */}
            <div className="flex gap-[0.04em] mb-4">
              {line2.map((l, i) => (
                <motion.span
                  key={i}
                  className="font-syne font-extrabold"
                  style={{
                    fontSize: "clamp(32px, 6vw, 64px)",
                    letterSpacing: "-0.02em",
                    background: "linear-gradient(135deg, #6366F1 0%, #22C55E 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (line1.length + i) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l}
                </motion.span>
              ))}
            </div>

            {/* Separator line that draws itself */}
            <motion.div
              className="mb-4"
              style={{ height: 1, background: "linear-gradient(90deg, transparent, #6366F1, #22C55E, transparent)" }}
              initial={{ width: 0 }}
              animate={{ width: 220 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            />

            {/* Cycling role */}
            <motion.div
              className="h-5 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: "#6366F1" }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Progress bar */}
            <div className="w-40 h-px bg-white/10 rounded-full overflow-hidden mt-8">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #6366F1, #22C55E)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.8, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
