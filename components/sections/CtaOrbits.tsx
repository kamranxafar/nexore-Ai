"use client";

import { useReducedMotion } from "motion/react";

/** Closing-scene backdrop: a light beam from above and orbit rings with one slow signal node. */
export function CtaOrbits() {
  const reduce = useReducedMotion();
  const ring = (rx: number, ry: number) =>
    `M ${720 - rx},330 a ${rx},${ry} 0 1,0 ${rx * 2},0 a ${rx},${ry} 0 1,0 ${-rx * 2},0`;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="absolute inset-x-0 top-0 h-[80%] [mask-image:linear-gradient(to_bottom,#000_20%,transparent)]"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 143deg, rgba(168,85,247,0.12) 160deg, rgba(168,85,247,0.34) 180deg, rgba(168,85,247,0.12) 200deg, transparent 217deg)",
        }}
      />
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="cta-a" x1="0" x2="1">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id="cta-glow">
            <stop offset="0" stopColor="#67e8f9" stopOpacity="0.9" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform="rotate(-7 720 330)">
          <path d={ring(760, 250)} fill="none" stroke="rgba(255,255,255,0.06)" />
          <path d={ring(560, 185)} fill="none" stroke="rgba(255,255,255,0.09)" />
          <path id="cta-path" d={ring(380, 125)} fill="none" stroke="url(#cta-a)" strokeWidth="1.4" />
          {!reduce && (
            <>
              <circle r="38" fill="url(#cta-glow)" opacity="0.6">
                <animateMotion dur="26s" repeatCount="indefinite">
                  <mpath href="#cta-path" />
                </animateMotion>
              </circle>
              <circle r="4.5" fill="#cffafe">
                <animateMotion dur="26s" repeatCount="indefinite">
                  <mpath href="#cta-path" />
                </animateMotion>
              </circle>
            </>
          )}
          {reduce && <circle cx="1100" cy="330" r="4.5" fill="#cffafe" />}
        </g>
      </svg>
      <div className="absolute left-1/2 top-[34%] h-[420px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(168,85,247,0.28),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
