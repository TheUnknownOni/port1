import { ArrowRight, Code2, Cpu } from "lucide-react";
import { site } from "../data/site";
import { SectionHeading } from "../components/SectionHeading";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";

/**
 * Chapter 1 — Evolution.
 * A two-panel timeline: the engineering foundation, then the AI-native
 * layer built on top of it. Panels drift in at different depths.
 */
export function About() {
  return (
    <section id="about" aria-label="About and evolution" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          kicker="Evolution"
          title={
            <>
              From Full Stack <span className="text-spectral">to AI-Native</span>
            </>
          }
          description={site.intro}
        />

        <div className="relative mt-16 grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="absolute top-1/2 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-cyan-glow/50 via-ultraviolet/50 to-magenta/50 md:block"
          />

          {/* Then */}
          <Reveal y={44}>
            <GlassCard className="h-full p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.35em] text-cyan-glow uppercase">
                  Then
                </span>
                <Code2 className="h-5 w-5 text-cyan-glow" aria-hidden />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-pearl">
                Full Stack Developer
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                The foundation: HTML, CSS, JavaScript and TypeScript through React, Node.js and
                relational databases — interfaces, APIs and data modelled as one coherent system,
                shipped to production.
              </p>
              <ul className="mt-6 space-y-2 font-mono text-[11px] tracking-wider text-mist/80 uppercase">
                <li>· Front-end &amp; back-end architecture</li>
                <li>· Databases, ORMs &amp; auth</li>
                <li>· Deployment &amp; performance</li>
              </ul>
            </GlassCard>
          </Reveal>

          {/* Arrow */}
          <div className="hidden items-center justify-center md:flex" aria-hidden>
            <span className="glass flex h-12 w-12 items-center justify-center rounded-full">
              <ArrowRight className="h-5 w-5 text-pearl" />
            </span>
          </div>

          {/* Now */}
          <Reveal y={44} delay={0.15}>
            <GlassCard className="h-full p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.35em] text-magenta uppercase">
                  Now
                </span>
                <Cpu className="h-5 w-5 text-magenta" aria-hidden />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-pearl">
                AI-Native Builder
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                The same fundamentals, accelerated: AI coding and prompt engineering layered over
                deep engineering discipline — CRM platforms, 3D experiences and intelligent products
                built faster, sharper and more refined.
              </p>
              <ul className="mt-6 space-y-2 font-mono text-[11px] tracking-wider text-mist/80 uppercase">
                <li>· AI vibecoding workflows</li>
                <li>· LLM integration &amp; agents</li>
                <li>· Prompt engineering systems</li>
              </ul>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-14 max-w-2xl text-center text-sm leading-relaxed text-mist">
            The prism is the metaphor: one beam of engineering, split into a spectrum of disciplines
            — each band a service, all of them one builder.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
