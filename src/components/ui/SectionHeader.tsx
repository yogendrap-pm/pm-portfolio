import Reveal from "@/components/ui/Reveal";

interface SectionHeaderProps {
  tag: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeader({
  tag,
  title,
  subtitle,
  center = false,
}: SectionHeaderProps) {
  return (
    <div className={center ? "text-center" : ""}>
      <Reveal>
        <div className={`section-tag mb-4 ${center ? "justify-center" : ""}`}>
          {tag}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          className="font-syne font-extrabold leading-none mb-4"
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p
            className="text-muted font-light max-w-lg"
            style={{ fontSize: "18px", lineHeight: 1.6 }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
