import { techStack } from "../data/techStack";
import { SectionHeading } from "../components/SectionHeading";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";

/**
 * Chapter 3 — Tech Stack Arsenal.
 * Frosted-glass tiles in layered category rows. Official Simple Icons
 * SVGs render monochrome and bloom into brand colour on hover;
 * brands without an official icon get a typographic tile instead.
 */
export function TechStack() {
  return (
    <section id="stack" aria-label="Technology stack" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          kicker="Arsenal"
          title={
            <>
              The stack, <span className="text-spectral">layered in glass</span>
            </>
          }
          description="Production tools, chosen for the job — not for the logo wall. Hover any tile to see its true colours."
        />

        <div className="mt-16 space-y-5">
          {techStack.map((category, ci) => (
            <Reveal key={category.id} delay={ci * 0.05} y={36}>
              <GlassCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                  <div className="shrink-0 lg:w-52">
                    <span className="font-mono text-[11px] tracking-[0.3em] text-cyan-glow uppercase">
                      {String(ci + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-2 text-lg font-semibold text-pearl">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="grid flex-1 grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <div
                          className="tech-tile group flex flex-col items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.04] px-2 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
                          title={item.name}
                        >
                          {item.slug ? (
                            <img
                              src={`https://cdn.simpleicons.org/${item.slug}/${item.color ?? "EAF2FF"}`}
                              alt={`${item.name} logo`}
                              loading="lazy"
                              width={28}
                              height={28}
                              className="tech-icon h-7 w-7"
                            />
                          ) : (
                            <span
                              aria-hidden
                              className="tech-icon font-display flex h-7 w-7 items-center justify-center text-[11px] font-bold tracking-tight text-pearl"
                            >
                              {item.name
                                .split(" ")
                                .map((w) => w[0])
                                .slice(0, 2)
                                .join("")}
                            </span>
                          )}
                          <span className="text-center text-[10px] leading-tight font-medium text-mist">
                            {item.name}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
