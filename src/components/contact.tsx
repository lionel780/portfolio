"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./reveal";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
  WhatsApp,
  socialIconMap,
} from "./icons";

const socialOrder = ["GitHub", "WhatsApp", "Email"];

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Nouveau projet — ${name}`);
    const body = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\n\n${message}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-card py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute right-0 top-0 h-[26rem] w-[26rem] rounded-full bg-lime/20 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-cobalt">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                Contact
              </span>
              <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.5rem] lg:text-[2.9rem]">
                Travaillons
                <br />
                <span className="mark">ensemble.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                Une idée, un projet, une question ou une collaboration ?
                J&apos;écris et je réponds rapidement. Je suis disponible pour
                des missions à distance.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-4 transition-colors duration-300 hover:border-cobalt/40 hover:bg-paper"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] font-medium text-ink group-hover:text-cobalt">
                      {profile.email}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
                </a>

                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-4 transition-colors duration-300 hover:border-emerald-500/40 hover:bg-paper"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <WhatsApp className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] font-medium text-ink group-hover:text-emerald-400">
                      Discuter sur WhatsApp
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
                </a>

                <a
                  href={profile.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-4 transition-colors duration-300 hover:border-cobalt/40 hover:bg-paper"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Téléphone
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] font-medium text-ink group-hover:text-cobalt">
                      {profile.phone}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper text-muted">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Localisation
                    </span>
                    <span className="mt-0.5 block text-[14px] font-medium text-ink">
                      {profile.location}
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Retrouvez-moi
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socialOrder.map((label) => {
                    const social = profile.socials.find((s) => s.label === label);
                    if (!social) return null;
                    const Icon =
                      socialIconMap[label as keyof typeof socialIconMap];
                    return (
                      <a
                        key={label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-3.5 py-2 text-[12px] text-ink/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/40 hover:text-cobalt"
                      >
                        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                        {social.handle}
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl bg-inverse p-6 text-on-inverse shadow-[0_40px_90px_-40px_rgba(20,21,28,0.7)] sm:p-8"
            >
              <div className="dot-grid-light absolute inset-0 opacity-30" />
              <div className="relative">
                <p className="font-display text-lg font-semibold">
                  Parlons de votre projet
                </p>
                <p className="mt-1.5 text-[12.5px] text-on-inverse/50">
                  Remplissez ce formulaire, votre client mail s&apos;ouvrira
                  pré-rempli.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-on-inverse/50">
                        Nom
                      </span>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Votre nom"
                        className="w-full rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-[13.5px] text-on-inverse placeholder:text-on-inverse/30 transition-all duration-300 focus:border-lime/60 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-lime/15"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-on-inverse/50">
                        Email
                      </span>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="vous@email.com"
                        className="w-full rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-[13.5px] text-on-inverse placeholder:text-on-inverse/30 transition-all duration-300 focus:border-lime/60 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-lime/15"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-on-inverse/50">
                      Message
                    </span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Décrivez votre projet, vos objectifs..."
                      className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-[13.5px] leading-relaxed text-on-inverse placeholder:text-on-inverse/30 transition-all duration-300 focus:border-lime/60 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-lime/15"
                    />
                  </label>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-lime px-5 py-3.5 text-[13.5px] font-semibold text-ink-deep transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" />
                    Envoyer le message
                  </button>

                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 px-5 py-3 text-[12.5px] font-medium text-on-inverse/70 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    <WhatsApp className="h-4 w-4" />
                    Ou discuter directement sur WhatsApp
                  </a>

                  {sent ? (
                    <p className="text-center text-[11.5px] text-lime">
                      Merci ! Votre client mail devrait s&apos;être ouvert.
                    </p>
                  ) : (
                    <p className="text-center text-[11px] text-on-inverse/35">
                      Ou écrivez-moi directement à {profile.email}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
