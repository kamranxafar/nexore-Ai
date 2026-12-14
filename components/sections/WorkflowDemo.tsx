"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CalendarCheck,
  Check,
  Database,
  Mail,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type Scenario = "clear" | "review";
type Status = "idle" | "running" | "paused" | "review" | "done" | "escalated";
type Tone = "info" | "ok" | "warn" | "human";
type LogEntry = { id: number; t: number; text: string; tone: Tone };

const NODES: { id: string; label: string; sub: string; icon: LucideIcon; ms: number }[] = [
  { id: "lead", label: "New Lead", sub: "Form submission", icon: UserPlus, ms: 1300 },
  { id: "qualify", label: "AI Qualification", sub: "Score and route", icon: Sparkles, ms: 2000 },
  { id: "crm", label: "CRM Update", sub: "Contact and deal", icon: Database, ms: 1500 },
  { id: "follow", label: "Follow-Up", sub: "Personalized email", icon: Mail, ms: 1600 },
  { id: "meet", label: "Meeting Scheduled", sub: "Calendar invite", icon: CalendarCheck, ms: 1300 },
];
const LAST = NODES.length - 1;

const SCRIPT: Record<Scenario, { start: string[]; done: string[] }> = {
  clear: {
    start: [
      "Lead received: Maya R., Head of Operations (sample lead)",
      "AI reading the inquiry and scoring fit…",
      "Writing the contact and deal to the CRM…",
      "Drafting a follow-up from your approved template…",
      "Finding a time that works for both calendars…",
    ],
    done: [
      "Parsed company, role, team size and intent.",
      "Fit score 86/100 · intent: high · confidence 92% → route to Sales.",
      "CRM updated: contact created, deal staged at “Discovery”.",
      "Follow-up sent. Account owner notified in chat.",
      "Meeting booked: Thu 10:30 AM ET. Invites sent.",
    ],
  },
  review: {
    start: [
      "Lead received: Jordan K., “not sure what we need yet” (sample lead)",
      "AI reading the inquiry and scoring fit…",
      "Writing the contact and deal to the CRM…",
      "Drafting a follow-up from your approved template…",
      "Finding a time that works for both calendars…",
    ],
    done: [
      "Parsed company and message. Intent is ambiguous.",
      "Confidence 54%: below your 70% threshold. Paused for human review.",
      "CRM updated: contact created, deal staged at “Discovery”.",
      "Follow-up sent. Account owner notified in chat.",
      "Meeting booked: Thu 10:30 AM ET. Invites sent.",
    ],
  },
};

const toneClass: Record<Tone, string> = {
  info: "text-muted",
  ok: "text-ink",
  warn: "text-[#fbbf24]",
  human: "text-violet-soft",
};

export function WorkflowDemo() {
  const [scenario, setScenario] = useState<Scenario>("clear");
  const [status, setStatus] = useState<Status>("idle");
  const [active, setActive] = useState(-1);
  const [approved, setApproved] = useState(false);
  const [log, setLog] = useState<LogEntry[]>([]);
  const clock = useRef(0);
  const logId = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  const push = (text: string, tone: Tone = "info") => {
    logId.current += 1;
    setLog((l) => [{ id: logId.current, t: clock.current, text, tone }, ...l].slice(0, 14));
  };

  // demo clock: only advances while running
  useEffect(() => {
    if (status !== "running") return;
    const id = setInterval(() => (clock.current += 0.1), 100);
    return () => clearInterval(id);
  }, [status]);

  // step engine
  useEffect(() => {
    if (status !== "running" || active < 0 || active > LAST) return;
    const id = setTimeout(() => {
      push(SCRIPT[scenario].done[active], active === 1 && scenario === "review" && !approved ? "warn" : "ok");
      if (active === 1 && scenario === "review" && !approved) {
        setStatus("review");
        return;
      }
      if (active === LAST) {
        setActive(LAST + 1);
        setStatus("done");
        return;
      }
      push(SCRIPT[scenario].start[active + 1]);
      setActive(active + 1);
    }, NODES[active].ms);
    return () => clearTimeout(id);
  }, [status, active, scenario, approved]);

  const reset = (next: Scenario = scenario) => {
    setScenario(next);
    setStatus("idle");
    setActive(-1);
    setApproved(false);
    setLog([]);
    clock.current = 0;
  };

  const run = () => {
    setApproved(false);
    setLog([]);
    clock.current = 0;
    logId.current += 1;
    setLog([{ id: logId.current, t: 0, text: SCRIPT[scenario].start[0], tone: "info" }]);
    setActive(0);
    setStatus("running");
  };

  const approve = () => {
    push("Reviewer approved. Routed to Sales (demo action).", "human");
    setApproved(true);
    push(SCRIPT[scenario].start[2]);
    setActive(2);
    setStatus("running");
  };

  const escalate = () => {
    push("Escalated to a teammate. Task created; no automated email sent.", "human");
    setStatus("escalated");
  };

  const primary = () => {
    if (status === "idle" || status === "done" || status === "escalated") run();
    else if (status === "running") setStatus("paused");
    else if (status === "paused") setStatus("running");
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "r") {
      e.preventDefault();
      run();
    } else if (k === "p" && (status === "running" || status === "paused")) {
      e.preventDefault();
      primary();
    }
  };

  const nodeState = (i: number) => {
    if (status === "idle") return "idle" as const;
    if (i < active) return "complete" as const;
    if (i === active) {
      if (status === "review") return "review" as const;
      if (status === "escalated") return "escalated" as const;
      return "active" as const;
    }
    return status === "escalated" ? ("skipped" as const) : ("pending" as const);
  };

  const label =
    status === "idle"
      ? "Run Demo"
      : status === "running"
        ? "Pause"
        : status === "paused"
          ? "Resume"
          : status === "review"
            ? "Awaiting review"
            : "Replay";
  const PrimaryIcon = status === "running" ? Pause : status === "done" || status === "escalated" ? RotateCcw : Play;

  const completed = status === "done" ? NODES.length : Math.max(0, Math.min(active, NODES.length));
  const pct = Math.round((completed / NODES.length) * 100);
  const record = [
    { k: "Source", v: "Website form", show: active > 0 || (active === 0 && status !== "running") || status === "done" },
    {
      k: "Fit score",
      v: scenario === "review" && !approved ? "54 · needs review" : scenario === "review" ? "54 · approved" : "86 / 100",
      show: active > 1 || (active === 1 && (status === "review" || status === "escalated")) || status === "done",
    },
    { k: "CRM stage", v: "Discovery", show: active > 2 },
    { k: "Follow-up", v: "Email sent", show: active > 3 },
    { k: "Meeting", v: "Thu 10:30 AM ET", show: status === "done" },
  ];

  return (
    <section id="demo" className="section-y relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[60%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(168,85,247,0.09),transparent)]" />
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Workflow lab"
          title={
            <>
              See your workflow <span className="text-grad">think for itself.</span>
            </>
          }
          body="A working simulation of a lead-to-meeting workflow. Run it, then try the uncertain lead to see where a human steps in. Everything here is front-end only and uses sample data."
        />

        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <div ref={root} onKeyDown={onKey} className="panel overflow-hidden" role="region" aria-label="Interactive workflow demo">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-line px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={primary}
                  disabled={status === "review"}
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-ink px-5 text-[0.95rem] font-medium text-bg shadow-[0_12px_30px_-12px_rgba(168,85,247,0.6)] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <PrimaryIcon className="size-4" aria-hidden />
                  {label}
                </button>
                <button
                  type="button"
                  onClick={() => reset()}
                  disabled={status === "idle"}
                  aria-label="Reset demo"
                  className="grid size-11 place-items-center rounded-full border border-line-strong text-muted transition hover:bg-white/10 hover:text-ink disabled:opacity-40"
                >
                  <RotateCcw className="size-4" aria-hidden />
                </button>
                <div role="radiogroup" aria-label="Choose a sample lead" className="flex rounded-full border border-line p-1">
                  {(
                    [
                      ["clear", "Clear-fit lead"],
                      ["review", "Uncertain lead"],
                    ] as const
                  ).map(([v, t]) => (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={scenario === v}
                      onClick={() => reset(v)}
                      className={`min-h-9 rounded-full px-4 text-sm transition ${
                        scenario === v ? "bg-white/10 text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted">
                <span className="rounded-full border border-line px-3 py-1.5">Illustrative demo · no real data or backend</span>
                <span className="hidden xl:inline">
                  Keys: <kbd className="rounded border border-line px-1.5 font-mono">R</kbd> replay ·{" "}
                  <kbd className="rounded border border-line px-1.5 font-mono">P</kbd> pause
                </span>
              </div>
            </div>

            {/* Graph */}
            <div className="px-4 py-8 sm:px-6 lg:py-12">
              <div className="mb-8 flex items-center gap-4" aria-hidden>
                <span className="w-20 shrink-0 font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                  Step {Math.min(completed + (status === "done" ? 0 : 1), NODES.length)} / {NODES.length}
                </span>
                <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet to-cyan transition-[width] duration-700 ease-out"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="w-9 shrink-0 text-right font-mono text-[0.7rem] text-muted tabular-nums">{pct}%</span>
              </div>
              <ol className="flex flex-col items-stretch lg:flex-row lg:items-start">
                {NODES.map((n, i) => {
                  const s = nodeState(i);
                  const Icon = n.icon;
                  const lit = s === "active" || s === "review";
                  return (
                    <li key={n.id} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row lg:items-start">
                      <div className="flex-1 lg:flex-none lg:basis-[9.5rem] lg:grow">
                        <div
                          className={`relative flex items-center gap-4 rounded-2xl border p-4 transition-all duration-500 lg:flex-col lg:items-start lg:gap-5 ${
                            s === "active"
                              ? "-translate-y-0.5 border-cyan/70 bg-cyan/[0.08] shadow-[0_0_0_4px_rgba(34,211,238,0.08),0_18px_40px_-20px_rgba(34,211,238,0.5)]"
                              : s === "review"
                                ? "border-[#fbbf24]/60 bg-[#fbbf24]/[0.05]"
                                : s === "complete"
                                  ? "border-violet/40 bg-violet/[0.06]"
                                  : s === "escalated"
                                    ? "border-violet/60 bg-violet/10"
                                    : "border-line bg-white/[0.02]"
                          } ${s === "skipped" ? "opacity-40" : ""}`}
                        >
                          <span
                            className={`relative grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
                              lit
                                ? "bg-cyan/15 text-cyan"
                                : s === "complete"
                                  ? "bg-violet/20 text-violet-soft"
                                  : "bg-white/[0.05] text-muted"
                            } ${s === "active" ? "anim-ring" : ""}`}
                          >
                            {s === "complete" ? <Check className="size-5" aria-hidden /> : <Icon className="size-5" aria-hidden />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.95rem] font-medium leading-tight text-ink">{n.label}</span>
                            <span className="mt-1 block text-xs text-muted">{n.sub}</span>
                            <span
                              className={`mt-2.5 inline-block rounded-full px-2 py-0.5 text-[0.66rem] uppercase tracking-wider ${
                                s === "active"
                                  ? "bg-cyan/15 text-cyan"
                                  : s === "complete"
                                    ? "bg-violet/15 text-violet-soft"
                                    : s === "review"
                                      ? "bg-[#fbbf24]/15 text-[#fbbf24]"
                                      : s === "escalated"
                                        ? "bg-violet/20 text-violet-soft"
                                        : "bg-white/5 text-muted"
                              }`}
                            >
                              {s === "active"
                                ? "Running"
                                : s === "complete"
                                  ? i === 1 && approved
                                    ? "Approved"
                                    : "Complete"
                                  : s === "review"
                                    ? "Needs review"
                                    : s === "escalated"
                                      ? "Escalated"
                                      : s === "skipped"
                                        ? "Skipped"
                                        : "Waiting"}
                            </span>
                          </span>
                        </div>

                        {/* human review branch */}
                        {i === 1 && scenario === "review" && (
                          <div className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-line-strong px-3 py-2 text-[0.72rem] text-muted">
                            <ShieldCheck
                              className={`size-4 shrink-0 ${status === "review" ? "text-[#fbbf24]" : approved ? "text-violet-soft" : "text-muted"}`}
                              aria-hidden
                            />
                            Human review if confidence &lt; 70%
                          </div>
                        )}
                      </div>

                      {i < LAST && (
                        <div
                          aria-hidden
                          className="relative mx-auto my-1 h-8 w-px shrink-0 overflow-hidden bg-white/10 lg:mx-0 lg:my-0 lg:mt-[2.35rem] lg:h-px lg:w-8 xl:w-10"
                        >
                          <div
                            className="absolute inset-0 origin-top bg-gradient-to-b from-violet to-cyan transition-transform duration-700 ease-out lg:origin-left lg:bg-gradient-to-r"
                            style={{ transform: `scale(${i < active ? 1 : 0})` }}
                          />
                          {i === active && status === "running" && <div className="dash-flow-y absolute inset-0 lg:hidden" />}
                          {i === active && status === "running" && <div className="dash-flow-x absolute inset-0 hidden lg:block" />}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>

              {/* completion state */}
              <AnimatePresence>
                {status === "done" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="mt-8 flex flex-col gap-4 rounded-2xl border border-cyan/30 bg-cyan/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <p className="flex items-center gap-3 text-sm text-ink">
                      <span className="grid size-8 place-items-center rounded-full bg-cyan/15 text-cyan">
                        <Check className="size-4" aria-hidden />
                      </span>
                      Lead qualified, logged and booked for Thu 10:30 AM. No one typed a thing.
                    </p>
                    <button
                      type="button"
                      onClick={primary}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm text-ink transition hover:bg-white/10"
                    >
                      <RotateCcw className="size-4" aria-hidden />
                      Replay
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* review prompt */}
              <AnimatePresence>
                {status === "review" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#fbbf24]/40 bg-[#fbbf24]/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="flex items-center gap-2 text-sm font-medium text-ink">
                        <ShieldCheck className="size-4 text-[#fbbf24]" aria-hidden />
                        Human review required
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        The AI isn&rsquo;t confident about this lead. You decide what happens next.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={approve}
                        className="min-h-11 rounded-full bg-ink px-5 text-sm font-medium text-bg transition hover:bg-white"
                      >
                        Approve and continue
                      </button>
                      <button
                        type="button"
                        onClick={escalate}
                        className="min-h-11 rounded-full border border-line-strong px-5 text-sm text-ink transition hover:bg-white/10"
                      >
                        Escalate to a teammate
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Log + record */}
            <div className="grid border-t border-line lg:grid-cols-[1.5fr_1fr]">
              <div className="p-4 sm:p-6">
                <p className="eyebrow mb-4 !text-[0.66rem]">Activity log</p>
                <div
                  role="log"
                  aria-live="polite"
                  aria-label="Workflow activity"
                  className="flex min-h-[190px] flex-col gap-2 font-mono text-[0.78rem]"
                >
                  {log.length === 0 && (
                    <p className="text-muted">Press “Run Demo” to start. Events appear here as each step completes.</p>
                  )}
                  <>
                    {log.slice(0, 6).map((l, i) => (
                      <motion.p
                        key={l.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1 - i * 0.12, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className={`flex gap-3 ${toneClass[l.tone]}`}
                      >
                        <span className="w-12 shrink-0 text-muted tabular-nums">+{l.t.toFixed(1)}s</span>
                        <span className="min-w-0">{l.text}</span>
                      </motion.p>
                    ))}
                  </>
                </div>
              </div>
              <div className="border-t border-line p-4 sm:p-6 lg:border-l lg:border-t-0">
                <p className="eyebrow mb-4 !text-[0.66rem]">CRM record · sample</p>
                <dl className="flex flex-col divide-y divide-line rounded-xl border border-line text-sm">
                  {record.map((r) => (
                    <div key={r.k} className="flex items-center justify-between gap-4 px-4 py-2.5">
                      <dt className="text-muted">{r.k}</dt>
                      <dd className={`transition-colors duration-500 ${r.show ? "text-ink" : "text-white/20"}`}>
                        {r.show ? r.v : "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {status === "done"
                    ? "Workflow complete. In a live build, each step writes to your actual tools."
                    : status === "escalated"
                      ? "Handed to a person. Nothing was sent automatically."
                      : "Sample data only. Live builds connect to your real CRM, inbox and calendar."}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
