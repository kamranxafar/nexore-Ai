"use client";

import { useReducedMotion } from "motion/react";

/**
 * Cinematic backdrop: tilted orbit rings with one travelling signal node.
 * It echoes the orbit that circles the N in the official logo without redrawing it.
 */
export function HeroOrbits() {
  const reduce = useReducedMotion();
  const ring = (rx: number, ry: number) =>
    `M ${1020 - rx},430 a ${rx},${ry} 0 1,0 ${rx * 2},0 a ${rx},${ry} 0 1,0 ${-rx * 2},0`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="orb-a" x1="0" x2="1">
          <stop offset="0" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="0.45" stopColor="#a855f7" stopOpacity="0.55" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="orb-glow">
          <stop offset="0" stopColor="#67e8f9" stopOpacity="0.9" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orb-b" x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <g transform="rotate(-16 1020 430)">
        <path d={ring(760, 250)} fill="none" stroke="url(#orb-b)" strokeWidth="1" />
        <path d={ring(600, 190)} fill="none" stroke="url(#orb-a)" strokeWidth="1.4" />
        <path d={ring(430, 130)} fill="none" stroke="url(#orb-b)" strokeWidth="1" />
        <path id="orbit-path" d={ring(600, 190)} fill="none" stroke="none" />
        {!reduce && (
          <g>
            <circle r="46" fill="url(#orb-glow)" opacity="0.55">
              <animateMotion dur="22s" repeatCount="indefinite" rotate="0">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
            <circle r="5" fill="#cffafe">
              <animateMotion dur="22s" repeatCount="indefinite" rotate="0">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
          </g>
        )}
        {reduce && <circle cx="1620" cy="430" r="5" fill="#cffafe" />}
      </g>
    </svg>
  );
}
