import { profile, services } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { ArrowUpRight, iconMap } from "./icons";

export function Services() {
  return (
    <section
      id="services"
      className="relative border-y border-line bg-card py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Services"
              title={
                <>
                  Ce que je peux
                  <br />
                  <span className="mark">construire pour vous.</span>
                </>
              }
              description="Un besoin précis ou un projet complet ? Je m'adapte à votre contexte avec Dart, Flutter et les bons outils."
            />

            <Reveal delay={140}>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-cobalt px-5 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-inverse"
              >
                Discutons de votre besoin
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>

          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper/60">
            {services.map((service, index) => {
              const Icon =
                iconMap[service.icon as keyof typeof iconMap] ?? iconMap.code;
              return (
                <Reveal key={service.title} delay={index * 70}>
                  <article className="group flex gap-5 p-6 transition-colors duration-300 hover:bg-card">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt transition-colors duration-300 group-hover:bg-cobalt group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                          {service.title}
                        </h3>
                        <span className="font-mono text-[11px] text-muted/50">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                        {service.description}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[10.5px] text-ink/60"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl bg-inverse p-7 text-on-inverse sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime font-display text-sm font-semibold text-ink-deep">
                {profile.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold">
                  Un projet en tête ?
                </p>
                <p className="mt-0.5 text-[13px] text-on-inverse/55">
                  Discutons-en, même à distance.
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-[13px] font-semibold text-ink-deep transition-transform duration-300 hover:-translate-y-0.5"
            >
              Démarrer la conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
