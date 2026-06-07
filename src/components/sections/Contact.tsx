"use client";

import { siteConfig } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const allSocials = [
  { label: "in", title: "LinkedIn",  href: siteConfig.linkedin  },
  { label: "gh", title: "GitHub",    href: siteConfig.github    },
  { label: "𝕏",  title: "Twitter",  href: siteConfig.twitter   },
  { label: "ss", title: "Substack",  href: siteConfig.substack  },
];

// Only render icons with a real URL
const socials = allSocials.filter((s) => Boolean(s.href));

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6 md:px-12 text-center"
      style={{ background: "rgba(255,255,255,0.005)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Let's Talk"
          title={
            <>
              Ready to build{" "}
              <span className="gradient-text">something meaningful?</span>
            </>
          }
          center
        />

        <Reveal className="mt-14">
          <div
            className="max-w-xl mx-auto rounded-3xl p-10 md:p-16 relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.12), transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <div className="text-5xl mb-5">👋</div>
              <p className="text-muted mb-6 max-w-sm mx-auto leading-relaxed">
                I&apos;m open to PM roles in fintech, lending infrastructure, and
                AI-powered financial products.
              </p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="block font-syne font-extrabold gradient-text mb-6 transition-all duration-200 hover:opacity-80 break-all"
                style={{ fontSize: "clamp(14px, 2.5vw, 22px)" }}
              >
                {siteConfig.email}
              </a>

              {/* CV download */}
              {/* TODO(yogendra): drop your CV PDF at /public/cv.pdf to activate this button */}
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 text-xs font-medium px-5 py-2.5 rounded-lg mb-8 transition-all duration-200 hover:opacity-80"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#94A3B8",
                }}
                aria-label="Download Yogendra's CV as a PDF"
              >
                ↓ Download CV (PDF)
              </a>

              {/* Social links — only rendered if URL is set */}
              {socials.length > 0 && (
                <div className="flex gap-3 justify-center">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Yogendra's ${s.title} profile`}
                      className="w-12 h-12 flex items-center justify-center rounded-xl font-mono text-sm text-muted transition-all duration-200 hover:-translate-y-1"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.12)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.3)";
                        (e.currentTarget as HTMLElement).style.color = "#6366F1";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLElement).style.color = "#94A3B8";
                      }}
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
