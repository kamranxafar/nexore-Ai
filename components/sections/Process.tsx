"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We map how work actually moves today, where it stalls, and which handoffs are worth automating first.",
    items: ["Workflow and tool audit", "Opportunity ranking", "Success criteria agreed up front"],
  },
  {
    n: "02",
    title: "Architect",
    body: "We design the system on paper first: triggers, decisions, integrations, and exactly where a human approves.",
    items: ["Workflow blueprint", "Data and access plan", "Human-in-the-loop rules"],
  },
  {
    n: "03",
    title: "Build",
    body: "We build, connect and test against real scenarios, then hand over documentation your team can follow.",
    items: ["Integrations and logic", "Edge-case testing", "Docs and team walkthrough"],
  },
  {
    n: "04",
    title: "Optimize",
    body: "We watch how it performs, review exceptions together, and keep tuning as your business changes.",
    items: ["Monitoring and review", "Prompt and rule tuning", "New automation backlog"],
  },
];

function StepArt({ i }: { i: number }) {
  // a tiny SVG per step: scattered → ordered
  const dots = [
    [12, 20], [46, 8], [70, 34], [24, 52], [58, 60], [86, 18], [92, 54],
  ];
  if (i === 0)
    return (
      <svg viewBox="0 0 100 70" className="h-16 w-24" aria-hidden>
        {dots.map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="2.4" fill="#9ca3af" opacity={0.6} />
        ))}
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 100 70" className="h-16 w-24" aria-hidden fill="none" stroke="#a855f7" strokeOpacity="0.7">
        <rect x="8" y="10" width="26" height="18" rx="4" />
        <rect x="66" y="10" width="26" height="18" rx="4" />
        <rect x="37" y="44" width="26" height="18" rx="4" />
        <path d="M34 19h32M21 28l22 16M79 28L57 44" strokeDasharray="3 3" />
      </svg>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 100 70" className="h-16 w-24" aria-hidden fill="none">
        <path d="M10 35h24M34 35c10 0 10-18 20-18h20M34 35c10 0 10 18 20 18h20" stroke="url(#pg)" strokeWidth="1.6" />
        <defs><linearGradient id="pg"><stop offset="0" stopColor="#a855f7" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
        {[[10, 35], [34, 35], [54, 17], [74, 17], [54, 53], [74, 53]].map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="3.2" fill="#09090f" stroke="#22d3ee" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 100 70" className="h-16 w-24" aria-hidden fill="none">
      <path d="M6 54 28 40l18 6 22-22 26-12" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 62h88" stroke="rgba(255,255,255,0.12)" />
    </svg>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [lit, setLit] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setLit(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length + 0.15))));
  });

  return (
    <section id="process" className="section-y relative">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                index="05"
                label="Process"
                title={
                  <>
                    From manual chaos to <span className="text-grad">intelligent systems.</span>
                  </>
                }
                body="Four clear stages, a defined scope at each, and a system your team understands and owns."
              />
              <Reveal delay={0.2} className="mt-10">
                <Button href="#contact" variant="secondary">
                  Start with a discovery call
                </Button>
              </Reveal>
            </div>
          </div>

          <div ref={ref} className="relative lg:col-span-7">
            {/* progress rail */}
            <div aria-hidden className="absolute bottom-6 left-[1.05rem] top-6 w-px bg-line-strong sm:left-[1.4rem]">
              <motion.div
                className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-violet to-cyan"
                style={{ scaleY: reduce ? 1 : progress }}
              />
            </div>

            <ol className="flex flex-col gap-6 sm:gap-8">
              {steps.map((s, i) => {
                const on = reduce || i <= lit;
                return (
                  <li key={s.n} className="relative pl-12 sm:pl-16">
                    <span
                      aria-hidden
                      className={`absolute left-0 top-7 grid size-[2.15rem] place-items-center rounded-full border font-mono text-[0.7rem] transition-all duration-500 sm:size-[2.85rem] sm:text-xs ${
                        on ? "border-cyan bg-bg text-cyan shadow-[0_0_0_4px_rgba(34,211,238,0.09)]" : "border-line-strong bg-bg text-muted"
                      }`}
                    >
                      {s.n}
                    </span>
                    <Reveal>
                      <div
                        className={`rounded-3xl border p-6 transition-colors duration-500 sm:p-8 ${
                          i === lit && !reduce ? "border-cyan/30 bg-white/[0.05]" : on ? "border-line-strong bg-white/[0.035]" : "border-line bg-white/[0.015]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-6">
                          <h3 className="display text-3xl text-ink sm:text-4xl">{s.title}</h3>
                          <StepArt i={i} />
                        </div>
                        <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted">{s.body}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {s.items.map((it) => (
                            <li key={it} className="rounded-full border border-line px-3.5 py-1.5 text-xs text-ink/85">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
