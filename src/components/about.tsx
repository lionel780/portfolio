import { certifications, education, profile } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { Award, Check, GraduationCap } from "./icons";

const highlights = [
  "Un niveau intermédiaire assumé, avec l'envie d'apprendre sur chaque projet.",
  "Trois certifications : Développement web cybersécurité et intelligence artificielle.",
  "De l'expérience en remote comme intervenant pour différentes structures.",
];

export function About() {
  return (
    <section id="a-propos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="À propos"
              title={
                <>
                  Curieux de nature,
                  <br />
                  <span className="mark">développeur dans l&apos;âme.</span>
                </>
              }
              description="Je m'appelle Vinny. Je suis développeur mobile de niveau intermédiaire, spécialisé en Dart et Flutter, et je construis des projets concrets pour progresser chaque jour."
            />

            <Reveal delay={120}>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-muted">
                <p>
                  Titulaire d&apos;un <strong className="font-semibold text-ink">DUT</strong> et
                  d&apos;une{" "}
                  <strong className="font-semibold text-ink">
                    Licence Technologique en Génie Logiciel
                  </strong>
                  , j&apos;ai acquis les bases solides du développement
                  d&apos;applications. Je continue aujourd&apos;hui à apprendre
                  par la pratique, en réalisant des projets variés.
                </p>
                <p>
                  Je travaille également à distance comme intervenant pour
                  d&apos;autres structures. Cette expérience m&apos;a appris à
                  m&apos;adapter rapidement, à communiquer clairement et à
                  livrer un travail soigné.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <ul className="mt-8 space-y-3.5 border-t border-line pt-7">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-ink-deep">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-[14px] leading-relaxed text-ink/75">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Dart", "Flutter", "React", "Laravel", "Next.js", "Remote"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-card px-3.5 py-1.5 font-mono text-[11.5px] text-ink/65"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal delay={100}>
              <div className="paper-card overflow-hidden rounded-2xl">
                <div className="flex items-center gap-2.5 border-b border-line bg-paper/60 px-5 py-3.5">
                  <GraduationCap className="h-4 w-4 text-cobalt" />
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                    Formation
                  </p>
                </div>
                <ol className="divide-y divide-line">
                  {education.map((item) => (
                    <li key={item.degree} className="flex gap-4 px-5 py-4">
                      <span className="mt-0.5 shrink-0 rounded-md bg-cobalt-soft px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-cobalt">
                        {item.period}
                      </span>
                      <div>
                        <p className="text-[13.5px] font-semibold leading-snug text-ink">
                          {item.degree}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-muted">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="relative overflow-hidden rounded-2xl bg-inverse p-5 text-on-inverse">
                <div className="dot-grid-light absolute inset-0 opacity-40" />
                <div className="relative">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-ink-deep">
                      <Award className="h-4.5 w-4.5" />
                    </span>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-on-inverse/60">
                      Certification
                    </p>
                  </div>
                  {certifications.map((cert) => (
                    <div key={cert.title} className="mt-4">
                      <p className="font-display text-[1.05rem] font-semibold leading-snug">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-[12.5px] text-on-inverse/60">
                        {cert.issuer}
                      </p>
                    </div>
                  ))}
                  <p className="mt-4 border-t border-white/10 pt-4 text-[12px] leading-relaxed text-on-inverse/55">
                    Deux certifications qui valident mes bases en sécurité des
                    applications et en intelligence artificielle.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="paper-card flex items-center gap-4 rounded-2xl p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cobalt font-display text-sm font-semibold text-white">
                  {profile.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-[14px] font-semibold text-ink">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-muted">
                    {profile.level} · {profile.location}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
