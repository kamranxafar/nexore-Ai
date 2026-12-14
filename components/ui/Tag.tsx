import type { ReactNode } from "react";

/** Small rectangular section label: red edge, red-to-black fade. */
export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center border-l-2 border-violet bg-gradient-to-r from-deep/80 via-deep/25 to-transparent py-1.5 pl-3 pr-10 text-[0.8rem] font-medium uppercase tracking-[0.04em] text-ink ${className}`}
    >
      {children}
    </span>
  );
}
