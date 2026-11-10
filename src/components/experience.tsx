import {
  certifications,
  education,
  experiences,
} from "@/data/portfolio";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { Award, Briefcase, GraduationCap } from "./icons";

export function Experience() {
  return (
    <section id="parcours" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Parcours"
          title={
            <>
              Une progression
              <br />
              <span className="mark">étape par étape.</span>
            </>
          }
          description="Ma formation, mes certifications et mes expériences en remote : un parcours cohérent, construit avec curiosité et régularité."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Reveal>
              <div className="flex items-center gap-2.5 border-b border-line pb-3">
                <Briefcase className="h-4 w-4 text-cobalt" />
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  Expériences
                </p>
              </div>
            </Reveal>

            <ol className="mt-6 space-y-4">
              {experiences.map((item, index) => (
                <Reveal as="li" key={item.role} delay={index * 80}>
                  <div className="card-lift rounded-2xl border border-line bg-card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-cobalt-soft px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                        {item.period}
                      </span>
                      <span className="font-mono text-[10.5px] text-muted">
                        {item.company}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-[10.5px] text-ink/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <Reveal>
              <div className="flex items-center gap-2.5 border-b border-line pb-3">
                <GraduationCap className="h-4 w-4 text-cobalt" />
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  Formation &amp; certification
                </p>
              </div>
            </Reveal>

            <ol className="mt-6 space-y-3">
              {education.map((item, index) => (
                <Reveal as="li" key={item.degree} delay={index * 70}>
                  <div className="flex gap-4 rounded-2xl border border-line bg-card p-5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lime text-ink-deep">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[13.5px] font-semibold leading-snug text-ink">
                          {item.degree}
                        </p>
                        <span className="rounded-md bg-paper px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}

              {certifications.map((cert, index) => (
                <Reveal as="li" key={cert.title} delay={(education.length + index) * 70}>
                  <div className="flex gap-4 rounded-2xl border border-cobalt/20 bg-cobalt-soft p-5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cobalt text-white">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold leading-snug text-ink">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-[12px] text-cobalt">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
