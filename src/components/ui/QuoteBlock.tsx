import Reveal from "@/components/ui/Reveal";

interface QuoteBlockProps {
  quote: string;
  highlight: string;
  attr: string;
}

export default function QuoteBlock({ quote, highlight, attr }: QuoteBlockProps) {
  const parts = quote.split(highlight);
  return (
    <div
      className="py-20 px-12 text-center border-y"
      style={{
        background:
          "linear-gradient(135deg,rgba(99,102,241,0.05),rgba(34,197,94,0.03))",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      <Reveal>
        <p
          className="font-syne font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight max-w-3xl mx-auto mb-5"
          style={{ letterSpacing: "-0.025em" }}
        >
          {parts[0]}
          <em
            className="not-italic gradient-text"
          >
            {highlight}
          </em>
          {parts[1]}
        </p>
        <p className="font-mono text-xs text-subtle">{attr}</p>
      </Reveal>
    </div>
  );
}
