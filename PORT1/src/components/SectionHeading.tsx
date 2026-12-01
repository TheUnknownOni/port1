import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}

/** Consistent chapter heading: mono counter + kicker, display title, lede. */
export function SectionHeading({
  index,
  kicker,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "text-center" : ""}>
      <Reveal>
        <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
          <span className="font-mono text-xs tracking-[0.3em] text-cyan-glow">{index}</span>
          <span
            className="h-px w-12 bg-gradient-to-r from-cyan-glow/70 to-transparent"
            aria-hidden
          />
          <span className="font-mono text-xs tracking-[0.3em] text-mist uppercase">{kicker}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-pearl sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg ${
              centered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
