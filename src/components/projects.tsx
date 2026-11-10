import { profile, projects, type Project } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { ArrowUpRight } from "./icons";

const accents: Record<Project["accent"], string> = {
  cobalt: "bg-cobalt text-white",
  lime: "bg-lime text-ink-deep",
  ink: "bg-inverse text-on-inverse",
  soft: "bg-cobalt-soft text-cobalt",
};

export function Projects() {
  return (
    <section id="projets" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Mes projets"
            title={
              <>
                Des projets concrets,
                <br />
                <span className="mark">appris en les construisant.</span>
              </>
            }
          />
          <Reveal delay={120}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-[12.5px] font-medium text-ink transition-all duration-300 hover:border-cobalt/40 hover:text-cobalt"
            >
              Tout voir sur GitHub
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 90}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card ${
                  project.featured ? "md:min-h-[25rem]" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    accents[project.accent]
                  } ${project.featured ? "h-52" : "h-40"}`}
                >
                  <div className="dot-grid-light absolute inset-0 opacity-20" />
                  <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full border border-current opacity-20" />
                  <div className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full border border-current opacity-15" />

                  <span className="absolute left-5 top-5 rounded-full border border-current/30 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] opacity-90">
                    {project.category}
                  </span>

                  <span className="absolute right-5 top-2 font-display text-[5rem] font-semibold leading-none opacity-20">
                    0{index + 1}
                  </span>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] opacity-70">
                      {project.year}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-current/30 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-ink-deep">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-cobalt">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
