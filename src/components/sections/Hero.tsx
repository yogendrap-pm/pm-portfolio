"use client";

import { motion } from "framer-motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-28 pb-20 overflow-hidden"
    >
      {/* Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="orb"
          style={{
            width: 600,
            height: 600,
            background: "radial-gradient(circle,#6366F1,transparent)",
            top: "-10%",
            left: "-10%",
            animationDelay: "-2s",
          }}
        />
        <div
          className="orb"
          style={{
            width: 400,
            height: 400,
            background: "radial-gradient(circle,#22C55E,transparent)",
            bottom: 0,
            right: "10%",
            animationDelay: "-5s",
          }}
        />
        <div
          className="orb"
          style={{
            width: 300,
            height: 300,
            background: "radial-gradient(circle,#8B5CF6,transparent)",
            top: "40%",
            left: "50%",
            animationDelay: "-1s",
          }}
        />
        <div className="absolute inset-0 grid-bg" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div {...fade(1.8)} className="inline-flex items-center gap-2 mb-8">
          <span
            className="inline-flex items-center gap-2 border px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest"
            style={{
              background: "rgba(99,102,241,0.12)",
              borderColor: "rgba(99,102,241,0.3)",
              color: "#6366F1",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent"
              style={{ animation: "pulse 2s infinite" }}
            />
            Available for new opportunities
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          {...fade(2.0)}
          className="font-syne font-extrabold leading-none mb-6"
          style={{
            fontSize: "clamp(44px, 7vw, 88px)",
            letterSpacing: "-0.04em",
          }}
        >
          I build products
          <br />
          that{" "}
          <span className="gradient-text-white">move money faster</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fade(2.2)}
          className="text-muted font-light max-w-xl mx-auto mb-10"
          style={{ fontSize: "clamp(17px, 2.5vw, 22px)", lineHeight: 1.55 }}
        >
          Product Manager specializing in fintech infrastructure, lending
          systems, and AI-powered automation. Turning complex financial
          workflows into elegant experiences.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fade(2.5)}
          className="flex gap-4 justify-center flex-wrap mb-20"
        >
          <a
            href="#casestudies"
            className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm"
          >
            View Case Studies →
          </a>
          <a
            href="#contact"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-medium text-sm text-white"
          >
            Get in Touch
          </a>
        </motion.div>

      </div>

      {/* Scroll hint */}
      <motion.div
        {...fade(3.0)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-subtle tracking-widest uppercase">
          scroll
        </span>
        <div
          className="w-px h-12"
          style={{
            background: "linear-gradient(to bottom, #6366F1, transparent)",
            animation: "scrollLine 2s ease-in-out infinite",
          }}
        />
      </motion.div>
    </section>
  );
}
