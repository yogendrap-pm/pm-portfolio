import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0F19",
          2: "#0F1422",
          3: "#141828",
        },
        primary: {
          DEFAULT: "#6366F1",
          dim: "rgba(99,102,241,0.12)",
          glow: "rgba(99,102,241,0.3)",
        },
        accent: {
          DEFAULT: "#22C55E",
          dim: "rgba(34,197,94,0.12)",
        },
        gold: "#F59E0B",
        surface: "rgba(255,255,255,0.03)",
        "surface-2": "rgba(255,255,255,0.06)",
        border: {
          DEFAULT: "rgba(255,255,255,0.06)",
          2: "rgba(255,255,255,0.1)",
        },
        muted: "#94A3B8",
        subtle: "#64748B",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        marquee: "marquee 25s linear infinite",
        pulse: "pulse 2s infinite",
        "scroll-line": "scrollLine 2s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
        "load-fill": "loadFill 1.8s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-20px) scale(1.05)" },
          "66%": { transform: "translate(-20px,30px) scale(0.95)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scrollLine: {
          "0%": { opacity: "0", transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0", transform: "scaleY(1)", transformOrigin: "top" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        loadFill: {
          to: { width: "100%" },
        },
      },
      backdropBlur: {
        xs: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
