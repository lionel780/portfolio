import { skillGroups } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { iconMap } from "./icons";

export function Skills() {
  return (
    <section
      id="competences"
      className="relative border-y border-line bg-card py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Compétences"
            title={
              <>
                Une boîte à outils
                <br />
                <span className="mark">qui grandit avec moi.</span>
              </>
            }
          />
          <Reveal delay={120}>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-muted md:text-right">
              Les technologies que j&apos;utilise au quotidien, avec un niveau
              intermédiaire et une vraie envie de progresser.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon =
              iconMap[group.icon as keyof typeof iconMap] ?? iconMap.code;
            return (
              <Reveal key={group.title} delay={index * 70}>
                <article className="card-lift group relative h-full overflow-hidden rounded-2xl border border-line bg-paper/60 p-6">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-cobalt-soft text-cobalt transition-colors duration-300 group-hover:bg-cobalt group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-muted/50">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[10.5px] text-ink/60 transition-colors duration-300 group-hover:border-cobalt/25 group-hover:text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
