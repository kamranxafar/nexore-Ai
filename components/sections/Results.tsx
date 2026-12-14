"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const outcomes = [
  {
    key: "response",
    title: "Faster response workflows",
    body: "Inquiries get an immediate, relevant first reply instead of waiting for the next person to check the inbox.",
    axis: "Time to first response",
    trend: "Lower is better",
  },
  {
    key: "tasks",
    title: "Fewer repetitive manual tasks",
    body: "Copying, sorting and chasing move to the system, so your team's week shifts toward judgment and relationships.",
    axis: "Share of weekly tasks done by hand",
    trend: "Manual share shrinks",
  },
  {
    key: "systems",
    title: "More connected business systems",
    body: "Forms, inbox, CRM and calendar share one source of truth, so information moves without being re-entered.",
    axis: "Connections between tools",
    trend: "More tools talk to each other",
  },
];

const W = 560;
const H = 260;

function ResponseChart() {
  const reduce = useReducedMotion();
  const manual = "M30,70 L110,64 L190,76 L270,60 L350,72 L430,66 L530,70";
  const auto = "M30,74 C110,90 170,150 250,176 S420,200 530,206";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Sample chart: response time stays high with manual handling and falls with automation">
      <defs>
        <linearGradient id="rc-a" x1="0" x2="1">
          <stop offset="0" stopColor="#a855f7" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="rc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.2" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[40, 90, 140, 190, 240].map((y) => (
        <line key={y} x1="30" x2="530" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
      ))}
      <path d={manual} fill="none" stroke="#6b7280" strokeWidth="2" strokeDasharray="4 6" />
      <motion.path d={`${auto} L530,240 L30,240 Z`} fill="url(#rc-fill)" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.5 }} />
      <motion.path d={auto} fill="none" stroke="url(#rc-a)" strokeWidth="3" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
      {["Wk 1", "Wk 3", "Wk 5", "Wk 7"].map((t, i) => (
        <text key={t} x={30 + i * 166} y="256" fontSize="11" fill="#9ca3af" fontFamily="var(--font-inter)">{t}</text>
      ))}
      <text x="36" y="32" fontSize="11" fill="#6b7280" fontFamily="var(--font-inter)">Manual handling</text>
      <text x="360" y="196" fontSize="11" fill="#22d3ee" fontFamily="var(--font-inter)">With automation</text>
    </svg>
  );
}

function TasksChart() {
  const reduce = useReducedMotion();
  const weeks = [88, 80, 66, 52, 40, 32, 26, 22]; // manual share, illustrative
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Sample chart: manual share of weekly tasks shrinks week by week">
      {weeks.map((m, i) => {
        const x = 40 + i * 62;
        const total = 190;
        const mh = (m / 100) * total;
        return (
          <g key={i}>
            <rect x={x} y={20} width="38" height={total} rx="8" fill="rgba(255,255,255,0.04)" />
            <motion.rect
              x={x}
              width="38"
              rx="8"
              fill="rgba(34,211,238,0.85)"
              initial={reduce ? false : { height: 0, y: 20 + total }}
              animate={{ height: total - mh, y: 20 + mh }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.rect
              x={x}
              width="38"
              rx="8"
              fill="rgba(168,85,247,0.85)"
              initial={reduce ? false : { height: 0, y: 20 }}
              animate={{ height: mh, y: 20 }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
            <text x={x + 19} y="244" textAnchor="middle" fontSize="11" fill="#9ca3af" fontFamily="var(--font-inter)">W{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

function SystemsChart() {
  const reduce = useReducedMotion();
  const nodes = [
    { l: "Forms", x: 80, y: 60 },
    { l: "Inbox", x: 80, y: 190 },
    { l: "CRM", x: 280, y: 125 },
    { l: "Calendar", x: 480, y: 60 },
    { l: "Chat", x: 480, y: 190 },
    { l: "Billing", x: 280, y: 232 },
  ];
  const edges = [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [3, 4], [2, 5], [1, 5], [4, 5]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Sample diagram: separate tools become one connected network">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#sys)"
          strokeWidth="1.6"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 + i * 0.12 }}
        />
      ))}
      <defs>
        <linearGradient id="sys" x1="0" x2="1">
          <stop offset="0" stopColor="#a855f7" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {nodes.map((n) => (
        <g key={n.l}>
          <rect x={n.x - 38} y={n.y - 17} width="76" height="34" rx="12" fill="#11111b" stroke="rgba(255,255,255,0.18)" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fill="#f8fafc" fontFamily="var(--font-inter)">{n.l}</text>
        </g>
      ))}
    </svg>
  );
}

export function Results() {
  const [i, setI] = useState(0);
  const o = outcomes[i];

  return (
    <section id="results" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Results"
          title={
            <>
              Less friction. <span className="text-grad">More momentum.</span>
            </>
          }
          body="The outcomes we design toward. The charts below are an illustrative demonstration with sample data, not client results."
        />

        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-5">
            <div role="tablist" aria-label="Business outcomes" className="flex flex-col gap-3">
              {outcomes.map((x, idx) => {
                const on = idx === i;
                return (
                  <button
                    key={x.key}
                    role="tab"
                    id={`tab-${x.key}`}
                    aria-selected={on}
                    aria-controls="results-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setI(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") setI((idx + 1) % outcomes.length);
                      if (e.key === "ArrowUp" || e.key === "ArrowLeft") setI((idx + outcomes.length - 1) % outcomes.length);
                    }}
                    className={`group relative rounded-2xl border p-6 text-left transition-colors duration-300 ${
                      on ? "border-line-strong bg-white/[0.05]" : "border-line hover:border-white/20 hover:bg-white/[0.02]"
                    }`}
                  >
                    <span className="flex items-center gap-3 font-mono text-xs text-cyan">
                      0{idx + 1}
                      {on && <motion.span layoutId="res-bar" className="h-px w-8 bg-cyan" />}
                    </span>
                    <span className="display mt-3 block text-xl text-ink sm:text-2xl">{x.title}</span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="mt-3 block max-w-md text-sm leading-relaxed text-muted">{x.body}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div id="results-panel" role="tabpanel" aria-labelledby={`tab-${o.key}`} className="panel relative overflow-hidden p-5 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-ink">{o.axis}</p>
                  <p className="text-xs text-muted">{o.trend}</p>
                </div>
                <span className="rounded-full border border-[#fbbf24]/40 bg-[#fbbf24]/10 px-3 py-1.5 text-[0.7rem] uppercase tracking-wider text-[#fbbf24]">
                  Sample data · demonstration
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={o.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  {o.key === "response" && <ResponseChart />}
                  {o.key === "tasks" && <TasksChart />}
                  {o.key === "systems" && <SystemsChart />}
                </motion.div>
              </AnimatePresence>
              {o.key === "tasks" && (
                <div className="mt-4 flex gap-5 text-xs text-muted">
                  <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-violet" /> Done by hand</span>
                  <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-cyan" /> Automated</span>
                </div>
              )}
              <p className="mt-6 text-xs leading-relaxed text-muted">
                Illustrative only. Real engagements define their own measures during discovery and report on your actual data.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
