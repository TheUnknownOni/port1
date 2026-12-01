import { useEffect, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { site, roles } from "../data/site";
import { scrollToId } from "../app/scroll";
import { MagneticButton } from "../components/MagneticButton";
import { useReducedMotion } from "../hooks/useReducedMotion";

/** Rotating role tag — one discipline at a time, cross-faded. */
function RoleRotator() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    gsap.fromTo(
      "#role-word",
      { y: 14, opacity: 0, filter: "blur(6px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power3.out" },
    );
  }, [index, reduced]);

  return (
    <div className="flex items-center justify-center gap-3">
      <Sparkles className="h-4 w-4 text-cyan-glow" aria-hidden />
      <span className="font-mono text-xs tracking-[0.35em] text-mist uppercase sm:text-sm">
        {roles[index]}
      </span>
      <span id="role-word" className="sr-only" aria-live="polite">
        {roles[index]}
      </span>
    </div>
  );
}

/**
 * Chapter 0 — Hero.
 * The prism sits centre-stage behind the type; the beam disperses
 * into a spectrum as the visitor arrives.
 */
export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-20 text-center"
    >
      {/* Readability halo behind the type */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 46%, rgba(5,6,10,0.55) 0%, transparent 70%)",
        }}
      />

      <div className="relative">
        <p className="font-mono text-[11px] tracking-[0.5em] text-cyan-glow uppercase sm:text-xs">
          Portfolio — MMXXVI
        </p>

        <h1 className="font-display mt-6 text-[17vw] leading-[0.95] font-bold tracking-tight text-pearl sm:text-8xl lg:text-[9rem]">
          Shehroz
          <span className="text-spectral block">Khan</span>
        </h1>

        <p className="font-display mx-auto mt-6 max-w-2xl text-lg leading-snug font-medium text-pearl/90 sm:text-2xl">
          {site.roleLine}
        </p>

        <div className="mt-6">
          <RoleRotator />
        </div>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
          {site.intro}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            onClick={() => scrollToId("projects")}
            ariaLabel="View selected projects"
            className="glass spectral-border rounded-full px-7 py-3.5 text-sm font-semibold text-pearl transition-colors hover:bg-white/10"
          >
            View Projects
            <ArrowUpRight className="ml-2 h-4 w-4 text-cyan-glow" aria-hidden />
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollToId("contact")}
            ariaLabel="Go to contact section"
            className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-cyan-glow/50 hover:text-pearl"
          >
            Let&apos;s Talk
          </MagneticButton>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollToId("about")}
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-mist transition-colors hover:text-pearl"
      >
        <span className="font-mono text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <ArrowDown className="animate-cue h-3 w-3" aria-hidden />
        </span>
      </button>
    </section>
  );
}
