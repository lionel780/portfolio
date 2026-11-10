import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-cobalt ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.5rem] lg:text-[2.9rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-[15px] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
