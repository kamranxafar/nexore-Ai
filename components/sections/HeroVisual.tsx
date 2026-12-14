"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarCheck, Database, Mail, ShieldCheck, Sparkles, UserPlus, type LucideIcon } from "lucide-react";

type Step = { icon: LucideIcon; label: string; log: string; t: string };

const STEPS: Step[] = [
  { icon: UserPlus, label: "Lead in", log: "New lead received from website form", t: "00:00" },
  { icon: Sparkles, label: "AI qualify", log: "Scored 86/100: high intent, good fit", t: "00:03" },
  { icon: Database, label: "CRM sync", log: "Contact and deal written to the CRM", t: "00:05" },
  { icon: Mail, label: "Follow-up", log: "Personalized follow-up sent", t: "00:08" },
  { icon: CalendarCheck, label: "Booked", log: "Meeting scheduled: Thu 10:30 AM", t: "00:11" },
];

// 600 x 280 canvas
const POS = [
  { x: 52, y: 176 },
  { x: 176, y: 176 },
  { x: 300, y: 176 },
  { x: 424, y: 176 },
  { x: 548, y: 176 },
];
const REVIEW = { x: 238, y: 64 };

const line = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x},${a.y} L${b.x},${b.y}`;
const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
};

/** Illustrative "operations command center": a labelled, looping simulation. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((t) => (t + 1) % 8), 1800);
    return () => clearInterval(id);
  }, [reduce]);

  const active = reduce ? 5 : tick; // 0..4 active, 5..7 rest (all complete)
  const reached = Math.min(active + 1, 5);
  const feed = STEPS.slice(0, reached).reverse().slice(0, 4);
  const done = (i: number) => i < active || active >= 5;

  return (
    <div className="relative w-full">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 opacity-90"
        style={{
          background:
            "radial-gradient(55% 50% at 55% 40%, rgba(168,85,247,0.3), transparent 70%), radial-gradient(35% 30% at 10% 90%, rgba(34,211,238,0.12), transparent 70%)",
        }}
      />

      <div className="panel relative overflow-hidden">
        {/* luminous top edge ties the panel to the orbit above */}
        <div aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />

        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet/15 text-violet-soft">
              <ShieldCheck className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[0.82rem] font-medium text-ink">Lead intake workflow</p>
              <p className="truncate text-[0.7rem] text-muted">Human review when the AI is unsure</p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-2 rounded-full border border-line px-2.5 py-1 text-[0.68rem] text-muted">
            <span className="size-1.5 rounded-full bg-cyan" aria-hidden />
            Illustrative
          </span>
        </div>

        <div className="grid lg:grid-cols-[1.55fr_1fr]">
          {/* graph */}
          <div className="relative px-2 pb-2 pt-3 sm:px-4">
            <svg
              viewBox="0 0 600 280"
              className="hidden h-auto w-full sm:block"
              role="img"
              aria-label="Workflow: a lead is captured, qualified by AI (with optional human review), synced to the CRM, followed up, and booked."
            >
              <defs>
                <linearGradient id="hv-line" x1="0" x2="1">
                  <stop offset="0" stopColor="#a855f7" />
                  <stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
              </defs>

              {/* human review branch */}
              <path d={curve(POS[1], REVIEW)} fill="none" stroke="rgba(168,85,247,0.35)" strokeWidth="1.4" strokeDasharray="3 5" />
              <path d={curve(REVIEW, POS[2])} fill="none" stroke="rgba(168,85,247,0.35)" strokeWidth="1.4" strokeDasharray="3 5" />
              <g transform={`translate(${REVIEW.x - 78}, ${REVIEW.y - 20})`} opacity={active === 1 ? 1 : 0.7} style={{ transition: "opacity .5s" }}>
                <rect width="156" height="40" rx="12" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.5)" />
                <g transform="translate(12,10)" style={{ color: "#c084fc" }}>
                  <ShieldCheck width={20} height={20} strokeWidth={1.6} />
                </g>
                <text x="40" y="17" fontSize="11" fill="#f8fafc" fontFamily="var(--font-inter)">Human review</text>
                <text x="40" y="30" fontSize="9.5" fill="#9ca3af" fontFamily="var(--font-inter)">only if confidence is low</text>
              </g>

              {/* main path */}
              {POS.slice(0, -1).map((p, i) => {
                const d = line(p, POS[i + 1]);
                return (
                  <g key={i}>
                    <path d={d} stroke="rgba(255,255,255,0.1)" strokeWidth="1.6" />
                    <motion.path
                      d={d}
                      stroke="url(#hv-line)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={false}
                      animate={{ pathLength: done(i) ? 1 : 0, opacity: done(i) ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {i === active && !reduce && (
                      <path d={d} stroke="#67e8f9" strokeWidth="2.4" strokeDasharray="4 12" strokeLinecap="round" className="anim-flow" />
                    )}
                  </g>
                );
              })}

              {POS.map((p, i) => {
                const isActive = i === active && !reduce;
                const isDone = done(i);
                const Icon = STEPS[i].icon;
                return (
                  <g key={i} transform={`translate(${p.x - 26}, ${p.y - 26})`}>
                    {isActive && <rect x="-6" y="-6" width="64" height="64" rx="20" fill="none" stroke="#22d3ee" strokeOpacity="0.35" />}
                    <rect
                      width="52"
                      height="52"
                      rx="16"
                      fill={isActive ? "rgba(34,211,238,0.14)" : isDone ? "rgba(168,85,247,0.1)" : "rgba(255,255,255,0.04)"}
                      stroke={isActive ? "#22d3ee" : isDone ? "rgba(168,85,247,0.7)" : "rgba(255,255,255,0.16)"}
                      strokeWidth="1.3"
                      style={{ transition: "all .5s ease" }}
                    />
                    <g transform="translate(14,14)" style={{ color: isActive ? "#22d3ee" : isDone ? "#c084fc" : "#9ca3af" }}>
                      <Icon width={24} height={24} strokeWidth={1.6} />
                    </g>
                    <text x="26" y="76" textAnchor="middle" fontSize="12" fill={isActive ? "#f8fafc" : "#9ca3af"} fontFamily="var(--font-inter)">
                      {STEPS[i].label}
                    </text>
                    <text x="26" y="92" textAnchor="middle" fontSize="9.5" fill="#6b7280" fontFamily="var(--font-inter)">
                      {i + 1}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* compact stepper for phones: same story, legible at 320px */}
            <ol className="flex items-start px-2 pb-1 pt-4 sm:hidden" aria-label="Workflow steps">
              {STEPS.map((st, i) => {
                const isActive = i === active && !reduce;
                const isDone = done(i);
                return (
                  <li key={st.label} className="flex flex-1 items-start">
                    <div className="flex w-full flex-col items-center gap-2">
                      <span
                        className={`grid size-10 place-items-center rounded-xl border transition-colors duration-500 ${
                          isActive
                            ? "border-cyan bg-cyan/15 text-cyan"
                            : isDone
                              ? "border-violet/60 bg-violet/10 text-violet-soft"
                              : "border-line-strong bg-white/[0.04] text-muted"
                        }`}
                      >
                        <st.icon className="size-[18px]" aria-hidden />
                      </span>
                      <span className={`text-center text-[0.62rem] leading-tight ${isActive ? "text-ink" : "text-muted"}`}>{st.label}</span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <span aria-hidden className={`mt-5 h-px w-2 shrink-0 transition-colors duration-500 ${isDone ? "bg-cyan/70" : "bg-white/15"}`} />
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="flex items-center gap-2 px-3 pt-3 text-[0.7rem] text-muted sm:hidden">
              <ShieldCheck className="size-3.5 shrink-0 text-violet-soft" aria-hidden />A person reviews anything the AI is unsure about.
            </p>

            {/* what the workflow produced, filling in as it runs */}
            <div className="mt-1 flex flex-wrap gap-2 px-2 pb-3 text-[0.72rem]">
              {[
                { k: "Fit score", v: "86 / 100", show: active >= 2 },
                { k: "Owner", v: "Sales", show: active >= 3 },
                { k: "Next", v: "Thu 10:30 AM", show: active >= 4 },
              ].map((c) => (
                <span
                  key={c.k}
                  className={`rounded-full border px-3 py-1.5 transition-all duration-500 ${
                    c.show ? "border-cyan/40 bg-cyan/10 text-ink" : "border-line text-muted/50"
                  }`}
                >
                  <span className="text-muted">{c.k}: </span>
                  {c.show ? c.v : "…"}
                </span>
              ))}
            </div>
          </div>

          {/* feed */}
          <div className="border-t border-line px-5 py-4 lg:border-l lg:border-t-0">
            <p className="eyebrow mb-3 !text-[0.64rem]">Activity</p>
            <ul className="relative flex h-[150px] flex-col gap-2 overflow-hidden lg:h-[210px]" aria-live="off">
              <AnimatePresence initial={false} mode="popLayout">
                {feed.map((s, idx) => (
                  <motion.li
                    key={s.t}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: -12 }}
                    animate={{ opacity: 1 - idx * 0.2, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.025] px-3 py-2.5"
                  >
                    <s.icon className="size-4 shrink-0 text-cyan" aria-hidden />
                    <span className="min-w-0 flex-1 truncate text-[0.82rem] text-ink/90">{s.log}</span>
                    <span className="font-mono text-[0.68rem] tabular-nums text-muted">{s.t}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
