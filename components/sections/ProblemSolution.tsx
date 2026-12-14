"use client";

import { useState } from "react";
import { Check, Clock, Inbox, MailWarning, Copy, CalendarX2, UserPlus, Sparkles, Database, Mail, CalendarCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const manual = [
  { icon: Inbox, title: "Lead lands in a shared inbox", note: "Waits until someone notices", time: "Mon 9:12" },
  { icon: MailWarning, title: "Read, judged, forwarded by hand", note: "Quality depends on who's on shift", time: "Tue 2:40" },
  { icon: Copy, title: "Copy-pasted into the CRM", note: "Typos, duplicates, missing fields", time: "Wed 11:05" },
  { icon: Clock, title: "Follow-up written from scratch", note: "Slips when the week gets busy", time: "Thu 4:30" },
  { icon: CalendarX2, title: "Email ping-pong to find a time", note: "Many leads go cold before this", time: "Fri…?" },
];

const auto = [
  { icon: UserPlus, title: "Lead captured instantly", note: "Every channel, one pipeline", time: "0:00" },
  { icon: Sparkles, title: "Qualified and routed by AI", note: "Uncertain cases go to a human", time: "0:04" },
  { icon: Database, title: "CRM record created cleanly", note: "Mapped fields, no re-typing", time: "0:06" },
  { icon: Mail, title: "Personalized follow-up sent", note: "In your voice, from your template", time: "0:09" },
  { icon: CalendarCheck, title: "Meeting on the calendar", note: "Invite sent to everyone", time: "0:12" },
];

function Column({ kind }: { kind: "manual" | "auto" }) {
  const rows = kind === "manual" ? manual : auto;
  const isAuto = kind === "auto";
  return (
    <div className={`h-full rounded-[1.75rem] p-5 sm:p-8 ${isAuto ? "bg-[#0d0d18]" : "bg-[#0c0c12]"}`}>
      <div className={`mb-6 flex items-center justify-between ${isAuto ? "flex-row-reverse" : ""}`}>
        <p className={`eyebrow ${isAuto ? "!text-cyan" : ""}`}>{isAuto ? "With NEXORA AI" : "Manual operations"}</p>
        <p className="font-mono text-xs text-muted">{isAuto ? "elapsed 0:12" : "elapsed ~5 days"}</p>
      </div>
      <ol className="relative flex flex-col gap-2.5">
        {rows.map((r, i) => (
          <li
            key={r.title}
            className={`flex items-center gap-4 rounded-2xl border px-4 py-3.5 ${
              isAuto ? "border-cyan/20 bg-cyan/[0.04]" : "border-line bg-white/[0.02]"
            }`}
            style={!isAuto ? { transform: `translateX(${[0, 10, -6, 12, -2][i]}px) rotate(${[0, 0.4, -0.5, 0.3, -0.2][i]}deg)` } : undefined}
          >
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                isAuto ? "bg-cyan/10 text-cyan" : "bg-white/5 text-muted"
              }`}
            >
              <r.icon className="size-[18px]" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.95rem] text-ink">{r.title}</span>
              <span className="block truncate text-xs text-muted">{r.note}</span>
            </span>
            {isAuto ? (
              <Check className="size-4 shrink-0 text-cyan" aria-hidden />
            ) : (
              <span className="hidden font-mono text-xs text-muted sm:block">{r.time}</span>
            )}
            {isAuto && <span className="hidden font-mono text-xs text-muted sm:block">{r.time}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Strike({ children }: { children: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block text-muted">
      {children}
      <motion.span
        aria-hidden
        className="absolute left-0 top-[56%] h-[0.07em] w-full origin-left rounded-full bg-gradient-to-r from-violet to-cyan"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -30% 0px" }}
        transition={{ duration: 1.1, delay: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />
    </span>
  );
}

export function ProblemSolution() {
  const [pos, setPos] = useState(50); // % of reveal for the automated side

  return (
    <section id="problem" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          big
          index="01"
          label="The problem"
          title={
            <>
              Your team wasn&rsquo;t hired to do <Strike>busywork.</Strike>
            </>
          }
          body="Every handoff that depends on someone remembering is a place where revenue leaks. Drag the divider to compare the same lead journey, done by hand and done by a connected system."
        />

        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <div className="panel relative overflow-hidden p-2 sm:p-3">
            {/* Slider comparison */}
            <div className="relative">
              <Column kind="manual" />
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 0 0 ${pos}%)`, transition: "clip-path 0s" }}
                aria-hidden={pos >= 99}
              >
                <Column kind="auto" />
              </div>

              {/* divider */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-10 w-px bg-gradient-to-b from-transparent via-violet to-transparent"
                style={{ left: `${pos}%` }}
              >
                <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-bg/90 text-xs text-ink shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                  ⇆
                </span>
              </div>

              <label className="sr-only" htmlFor="compare">
                Compare manual and automated lead handling
              </label>
              <input
                id="compare"
                type="range"
                min={0}
                max={100}
                step={1}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-valuetext={`${100 - pos}% manual, ${pos}% automated`}
                className="absolute inset-0 z-20 size-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-4 sm:px-5">
              <div className="flex gap-2" role="group" aria-label="Snap comparison">
                <button
                  type="button"
                  onClick={() => setPos(100)}
                  className="min-h-11 rounded-full border border-line-strong px-5 text-sm text-ink transition-colors hover:bg-white/10"
                >
                  Manual
                </button>
                <button
                  type="button"
                  onClick={() => setPos(0)}
                  className="min-h-11 rounded-full border border-cyan/30 bg-cyan/10 px-5 text-sm text-cyan transition-colors hover:bg-cyan/20"
                >
                  Automated
                </button>
              </div>
              <p className="text-xs text-muted">Illustrative scenario. Timings are examples, not measured results.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
