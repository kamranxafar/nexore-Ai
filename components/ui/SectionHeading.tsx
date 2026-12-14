import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  label,
  title,
  body,
  align = "left",
  className = "",
  big = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  className?: string;
  big?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${big ? "max-w-6xl" : "max-w-4xl"} ${className}`}>
      <Reveal>
        <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""}`}>
          <span className="text-cyan">{index}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          <span>{label}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`display mt-6 ${big ? "text-[clamp(2.6rem,8.4vw,7.6rem)] leading-[0.95] tracking-[-0.05em]" : "text-[clamp(2.2rem,5.4vw,4.4rem)]"} text-balance text-ink`}>{title}</h2>
      </Reveal>
      {body && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg ${
              center ? "mx-auto" : ""
            }`}
          >
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
