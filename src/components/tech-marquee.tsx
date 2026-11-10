import { marqueeItems } from "@/data/portfolio";

export function TechMarquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative overflow-hidden border-y border-line bg-card py-5">
      <div
        className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="font-mono text-[12.5px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-cobalt">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
