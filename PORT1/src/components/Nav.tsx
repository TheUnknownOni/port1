import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/site";
import { scrollToId } from "../app/scroll";
import type { ScrollProgressRef } from "../hooks/useScrollProgress";
import { cn } from "../utils/cn";

interface NavProps {
  progressRef: React.RefObject<ScrollProgressRef>;
  visible: boolean;
}

/**
 * Floating glass pill navigation with active-section indicator,
 * a slim spectrum progress line and a mobile overlay menu.
 */
export function Nav({ progressRef, visible }: NavProps) {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Spectrum progress line — driven by the shared progress ref */
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progressRef.current.value})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progressRef]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      {/* Spectrum progress line */}
      <div className="fixed inset-x-0 top-0 z-[65] h-[3px] bg-white/5" aria-hidden>
        <div
          ref={barRef}
          className="spectrum-line h-full w-full origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-4 z-[60] flex justify-center px-4 transition-all duration-700",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0",
        )}
      >
        <nav
          aria-label="Primary"
          className="glass spectral-border flex items-center gap-1 rounded-full p-1.5"
        >
          <button
            type="button"
            onClick={() => go("hero")}
            aria-label="Shehroz Khan — home"
            className="mr-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-glow/25 via-ultraviolet/25 to-magenta/25 font-display text-sm font-bold text-pearl"
          >
            SK
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                  active === link.id ? "text-pearl" : "text-mist hover:text-pearl",
                )}
              >
                {active === link.id && (
                  <span className="absolute inset-0 rounded-full bg-white/10" aria-hidden />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full text-pearl md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={cn(
          "fixed inset-0 z-[55] flex flex-col items-center justify-center gap-2 bg-ink-0/85 backdrop-blur-2xl transition-opacity duration-500 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        {navLinks.map((link, i) => (
          <button
            key={link.id}
            type="button"
            onClick={() => go(link.id)}
            className={cn(
              "font-display px-6 py-3 text-3xl font-semibold transition-all duration-500",
              active === link.id ? "text-spectral" : "text-pearl/80",
            )}
            style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}

/** GSAP helper re-exported for tree-shaken ticker usage elsewhere. */
export { gsap };
