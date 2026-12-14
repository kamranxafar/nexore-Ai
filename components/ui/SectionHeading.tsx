import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Tag } from "./Tag";

export function SectionHeading({
  label,
  title,
  body,
  align = "left",
  className = "",
}: {
  /** kept so older call sites keep compiling; not rendered */
  index?: string;
  label: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      <Reveal>
        <Tag>{label}</Tag>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] text-balance text-ink">{title}</h2>
      </Reveal>
      {body && (
        <Reveal delay={0.16}>
          <p className={`mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl ${center ? "mx-auto" : ""}`}>
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
