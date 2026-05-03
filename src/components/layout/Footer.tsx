import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      className="border-t px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <p className="font-mono text-xs text-subtle">
        © 2025 · Built with craft, not templates
      </p>
      <p className="font-mono text-xs text-subtle">
        PM Portfolio · {siteConfig.location}
      </p>
    </footer>
  );
}
