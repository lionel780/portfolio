import { navLinks, profile } from "@/data/portfolio";
import { ArrowUp, socialIconMap } from "./icons";

export function Footer() {
  const year = 2026;
  const socials = profile.socials;

  return (
    <footer className="relative border-t border-white/10 bg-inverse text-on-inverse">
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#accueil" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime font-display text-sm font-semibold text-ink-deep">
                {profile.initials}
              </span>
              <span className="font-display text-base font-semibold">
                {profile.name}
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-on-inverse/50">
              Développeur mobile intermédiaire spécialisé en Dart et Flutter,
              avec des compétences web en React et Laravel. Licence en Génie
              Logiciel, certifications en Dévelopement web cybersécurité et IA, expérience remote.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((social) => {
                const Icon =
                  socialIconMap[social.label as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-on-inverse/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-on-inverse/40">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-on-inverse/60 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-on-inverse/40">
              Contact
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 block text-[13.5px] font-medium text-on-inverse/80 transition-colors hover:text-lime"
            >
              {profile.email}
            </a>
            <a
              href={profile.phoneHref}
              className="mt-2 block text-[13.5px] font-medium text-on-inverse/80 transition-colors hover:text-lime"
            >
              {profile.phone}
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-emerald-300/80 transition-colors hover:text-emerald-300"
            >
              WhatsApp
            </a>
            <p className="mt-2 text-[12.5px] text-on-inverse/40">{profile.location}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-1.5 text-[11px] text-emerald-300/90">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Disponible pour missions
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-[11.5px] text-on-inverse/40">
            © {year} {profile.name}. Tous droits réservés.
          </p>
          <p className="text-[11.5px] text-on-inverse/30">
            Conçu et développé avec Next.js &amp; Tailwind CSS.
          </p>
          <a
            href="#accueil"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11.5px] text-on-inverse/60 transition-all duration-300 hover:border-lime/50 hover:text-lime"
          >
            Retour en haut
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
