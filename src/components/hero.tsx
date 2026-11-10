import { profile, stats } from "@/data/portfolio";
import { Reveal } from "./reveal";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  GraduationCap,
  MapPin,
  WhatsApp,
  socialIconMap,
} from "./icons";

function ProfileCard() {
  const rows = [
    { icon: GraduationCap, label: "Formation", value: "Licence en Génie Logiciel" },
    { icon: Award, label: "Certifications", value: "Développement web, Cybersécurité & Intelligence artificielle" },
    { icon: MapPin, label: "Localisation", value: profile.location },
  ];

  return (
    <div className="relative">
      <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-[2rem] border border-ink/15" />
      <div className="paper-card relative overflow-hidden rounded-[2rem] p-2">
        <div className="rounded-[1.6rem] bg-card p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-cobalt font-display text-xl font-semibold tracking-tight text-white">
                {profile.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold leading-tight text-ink">
                  {profile.name}
                </p>
                <p className="mt-1 text-[12.5px] text-muted">{profile.role}</p>
              </div>
            </div>
            <span className="hidden shrink-0 rounded-full border border-cobalt/25 bg-cobalt-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cobalt sm:inline-block">
              {profile.level}
            </span>
          </div>

          <div className="mt-6 space-y-3 border-t border-line pt-5">
            {rows.map((row) => (
              <div key={row.label} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-paper text-cobalt">
                  <row.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted/80">
                    {row.label}
                  </p>
                  <p className="mt-0.5 text-[12.5px] font-medium leading-snug text-ink">
                    {row.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 rounded-xl bg-inverse px-4 py-3.5 text-on-inverse">
            <span className="flex items-center gap-2 text-[12px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              {profile.availability}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-inverse/50">
              Remote
            </span>
          </div>
        </div>
      </div>

      <div className="animate-float absolute -left-4 top-10 hidden -rotate-6 rounded-xl bg-lime px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-deep shadow-lg sm:block">
        Dart · Flutter
      </div>
      <div className="animate-float absolute -bottom-4 right-6 hidden rounded-full border border-line bg-card px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted shadow-md sm:block">
        Open to work
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-36 lg:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_35%,black_20%,transparent_75%)]" />
        <div className="absolute -left-32 top-10 h-[26rem] w-[26rem] rounded-full bg-cobalt/[0.07] blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-lime/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
              {profile.displayName}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.7rem,6.2vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
              Développeur mobile
              <br />
              <span className="mark">Dart &amp; Flutter</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {profile.tagline}
            </p>
            <p className="mt-4 flex items-center gap-2 text-[13px] text-muted">
              <MapPin className="h-4 w-4 text-cobalt" />
              {profile.location}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projets"
                className="group inline-flex items-center gap-2.5 rounded-full bg-cobalt px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_16px_36px_-18px_rgba(36,73,255,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-inverse"
              >
                Voir mes projets
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 bg-transparent px-6 py-3.5 text-[13.5px] font-medium text-ink transition-all duration-300 hover:border-cobalt/40 hover:text-cobalt"
              >
                Discutons de votre projet
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <WhatsApp className="h-4.5 w-4.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex items-center gap-4">
              <div className="flex items-center gap-2">
                {profile.socials.map((social) => {
                  const Icon =
                    socialIconMap[social.label as keyof typeof socialIconMap];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/40 hover:text-cobalt"
                    >
                      {Icon ? <Icon className="h-4 w-4" /> : null}
                    </a>
                  );
                })}
              </div>
              <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-[1.35rem] font-semibold leading-tight text-ink">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-[10.5px] uppercase leading-snug tracking-[0.1em] text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <ProfileCard />
        </Reveal>
      </div>

      <a
        href="#a-propos"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-cobalt lg:flex"
      >
        Défiler
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
