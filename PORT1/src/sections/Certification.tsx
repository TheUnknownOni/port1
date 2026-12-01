import { useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { Award, BadgeCheck } from "lucide-react";
import { certification } from "../data/site";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Chapter 5 — Certification.
 * A holographic credential card with an iridescent foil layer that
 * responds to pointer tilt — the spectrum, on paper.
 */
export function Certification() {
  const cardRef = useRef<HTMLDivElement>(null);
  const foilRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current || !foilRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    gsap.to(cardRef.current, {
      rotateY: (px - 0.5) * 14,
      rotateX: (0.5 - py) * 12,
      transformPerspective: 900,
      duration: 0.5,
      ease: "power2.out",
    });
    foilRef.current.style.backgroundPosition = `${px * 100}% ${py * 100}%`;
    foilRef.current.style.opacity = "0.85";
  };

  const onLeave = () => {
    if (!cardRef.current || !foilRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.9,
      ease: "elastic.out(1, 0.5)",
    });
    foilRef.current.style.opacity = "0.35";
  };

  return (
    <section id="certification" aria-label="Certification" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          kicker="Credential"
          title={
            <>
              Certified, <span className="text-spectral">not just claimed</span>
            </>
          }
          description="Formal recognition of the engineering foundation behind the AI-native practice."
        />

        <Reveal delay={0.15} y={44}>
          <div className="mt-16 flex justify-center" style={{ perspective: 1200 }}>
            <div
              ref={cardRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              className="glass-deep spectral-border relative w-full max-w-xl overflow-hidden rounded-[2rem] p-8 sm:p-10"
              role="img"
              aria-label={`${certification.title}: ${certification.subtitle}, ${certification.year}`}
            >
              {/* Iridescent foil layer */}
              <div
                ref={foilRef}
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(115deg, rgba(34,211,238,0.22) 0%, rgba(139,92,246,0.18) 28%, rgba(232,121,249,0.16) 52%, rgba(251,191,36,0.14) 76%, rgba(34,211,238,0.2) 100%)",
                  backgroundSize: "220% 220%",
                }}
              />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-glow/25 via-ultraviolet/25 to-magenta/25">
                    <Award className="h-7 w-7 text-pearl" aria-hidden />
                  </div>
                  <span className="font-mono flex items-center gap-1.5 text-[10px] tracking-[0.3em] text-cyan-glow uppercase">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                    Verified
                  </span>
                </div>

                <p className="font-mono mt-8 text-[11px] tracking-[0.4em] text-mist uppercase">
                  {certification.issuer}
                </p>
                <h3 className="font-display mt-3 text-3xl font-semibold text-pearl sm:text-4xl">
                  {certification.title}
                </h3>
                <p className="font-display mt-2 text-xl text-pearl/85">{certification.subtitle}</p>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="font-mono text-xs tracking-[0.3em] text-mist uppercase">
                    Credential · {certification.year}
                  </span>
                  <span className="font-display text-2xl font-bold text-spectral">
                    {certification.year}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
