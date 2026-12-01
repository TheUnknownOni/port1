import { site, navLinks } from "../data/site";
import { scrollToId } from "../app/scroll";

/** Minimal footer — name, nav, copyright. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/8 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <button
          type="button"
          onClick={() => scrollToId("hero")}
          className="font-display text-lg font-semibold tracking-[0.25em] text-pearl uppercase"
          aria-label="Back to top"
        >
          Shehroz <span className="text-spectral">Khan</span>
        </button>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToId(link.id)}
              className="text-sm text-mist transition-colors hover:text-pearl"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <p className="font-mono text-[11px] tracking-[0.25em] text-mist/70 uppercase">
          © {year} {site.name} · Full Stack → AI-Native
        </p>
        <p className="font-mono text-[10px] tracking-[0.25em] text-mist/50 uppercase">
          Built with Three.js · GSAP · Lenis
        </p>
      </div>
    </footer>
  );
}
