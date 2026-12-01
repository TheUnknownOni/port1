import type { LucideIcon } from "lucide-react";
import { Layers, Database, Box, Sparkles, Brain, Terminal } from "lucide-react";
import { services, type Service } from "../data/services";
import { SectionHeading } from "../components/SectionHeading";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";

const ICONS: Record<Service["icon"], LucideIcon> = {
  layers: Layers,
  database: Database,
  box: Box,
  sparkles: Sparkles,
  brain: Brain,
  terminal: Terminal,
};

/**
 * Chapter 2 — Services.
 * The beam splits into six spectral bands — one per discipline.
 * Each card carries its band's accent colour.
 */
export function Services() {
  return (
    <section id="services" aria-label="Services" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          kicker="Disciplines"
          title={
            <>
              One developer, <span className="text-spectral">split into spectrum</span>
            </>
          }
          description="Six disciplines, one continuous practice. Every engagement draws on the full spectrum — and every band reinforces the others."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={(i % 3) * 0.1} y={40}>
                <GlassCard className="group h-full p-7 transition-transform duration-500 hover:-translate-y-1.5">
                  {/* Spectral accent bar */}
                  <span
                    aria-hidden
                    className="absolute inset-x-7 top-0 h-[3px] rounded-full opacity-80"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
                    }}
                  />
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      background: `${service.accent}1A`,
                      boxShadow: `inset 0 0 0 1px ${service.accent}40`,
                    }}
                  >
                    <Icon className="h-5 w-5" style={{ color: service.accent }} aria-hidden />
                  </div>
                  <h3 className="font-display mt-6 text-xl font-semibold text-pearl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium" style={{ color: service.accent }}>
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{service.description}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
