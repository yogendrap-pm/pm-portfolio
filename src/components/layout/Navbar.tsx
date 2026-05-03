"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/data";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#casestudies", label: "Work" },
  { href: "#frameworks", label: "Thinking" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300 backdrop-blur-xl ${
        scrolled ? "border-b" : ""
      }`}
      style={{
        background: "rgba(11,15,25,0.8)",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      <div className="font-syne font-extrabold text-lg gradient-text tracking-tight">
        {siteConfig.name}
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-9">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="nav-link relative text-subtle hover:text-white text-xs font-medium uppercase tracking-widest transition-colors duration-200"
          >
            {l.label}
          </a>
        ))}
      </div>

      <a
        href={`mailto:${siteConfig.email}`}
        className="hidden md:inline-flex items-center gap-2 text-primary border text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 hover:bg-primary hover:text-white"
        style={{
          background: "rgba(99,102,241,0.1)",
          borderColor: "rgba(99,102,241,0.3)",
        }}
      >
        Hire Me →
      </a>

      {/* Mobile burger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span
          className={`w-5 h-px bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
        />
        <span
          className={`w-5 h-px bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
        />
        <span
          className={`w-5 h-px bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
        />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 right-0 border-b py-6 px-6 flex flex-col gap-4 md:hidden"
          style={{
            background: "rgba(11,15,25,0.98)",
            borderColor: "rgba(255,255,255,0.06)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted hover:text-white text-sm uppercase tracking-widest transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-primary text-sm font-medium mt-2"
          >
            Hire Me →
          </a>
        </div>
      )}
    </nav>
  );
}
