import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { SectionHeading } from "../components/SectionHeading";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";

/**
 * Chapter 4 — Projects Showcase.
 * Large glass display panels with live-site previews.
 * The camera advances panel to panel as you scroll.
 */
export function Projects() {
  return (
    <section id="projects" aria-label="Selected projects" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          kicker="Selected Work"
          title={
            <>
              Live sites, <span className="text-spectral">in the wild</span>
            </>
          }
          description="Four production websites — designed, built and shipped end to end. Every link below opens the live site."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.12} y={48}>
              <GlassCard className="group h-full overflow-hidden">
                {/* Preview */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`Preview of ${project.title} website`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink-1/80 via-transparent to-transparent"
                  />
                  <span
                    className="font-mono absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] tracking-[0.25em] uppercase backdrop-blur-md"
                    style={{
                      background: `${project.accent}22`,
                      color: project.accent,
                      boxShadow: `inset 0 0 0 1px ${project.accent}55`,
                    }}
                  >
                    {project.domain}
                  </span>
                </div>

                {/* Body */}
                <div className="p-7">
                  <h3 className="font-display text-2xl font-semibold text-pearl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium text-mist"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live site`}
                    className="mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-pearl transition-all duration-300 hover:gap-3"
                    style={{
                      background: `${project.accent}1A`,
                      boxShadow: `inset 0 0 0 1px ${project.accent}55`,
                    }}
                  >
                    Visit Live Site
                    <ArrowUpRight
                      className="h-4 w-4"
                      style={{ color: project.accent }}
                      aria-hidden
                    />
                  </a>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
