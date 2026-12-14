import type { LucideIcon } from "lucide-react";
import { Bot, Calendar, Check, Cloud, Database, Mail, MessageSquare, Phone, Sparkles, TrendingUp, User, Zap } from "lucide-react";

/**
 * Original interface illustrations for the Services bento grid.
 * Everything is drawn with DOM + SVG, sized in container units (cqw) so each
 * composition scales as one piece. All data shown is illustrative.
 */

type Tone = "a" | "b" | "c" | "d";

const glows: Record<Tone, string> = {
  a: "bg-[radial-gradient(70%_80%_at_12%_100%,rgba(255,106,58,0.55),rgba(214,32,16,0.28)_38%,transparent_72%),radial-gradient(60%_60%_at_100%_0%,rgba(169,22,19,0.35),transparent_70%)]",
  b: "bg-[radial-gradient(60%_70%_at_50%_55%,rgba(255,48,37,0.34),rgba(169,22,19,0.16)_45%,transparent_75%)]",
  c: "bg-[radial-gradient(75%_80%_at_100%_100%,rgba(255,120,60,0.5),rgba(214,32,16,0.24)_40%,transparent_75%)]",
  d: "bg-[radial-gradient(70%_75%_at_50%_50%,rgba(255,48,37,0.3),rgba(169,22,19,0.14)_48%,transparent_78%),radial-gradient(50%_60%_at_0%_100%,rgba(255,106,58,0.3),transparent_70%)]",
};

/** Ambient light + dot grid + a centred, fixed-ratio stage the art is drawn into. */
function Stage({ tone, ratio, children }: { tone: Tone; ratio: number; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]" aria-hidden>
      <div className={`absolute inset-0 ${glows[tone]}`} />
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_70%_at_50%_45%,#000,transparent)]" />
      <div className="absolute inset-0 grid place-items-center px-[4%] py-[5%]">
        <div
          className="relative [container-type:inline-size]"
          style={{ width: `min(100cqw, ${ratio * 100}cqh)`, aspectRatio: String(ratio) }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** viewBox x (0-160) to percent of stage width */
const X = (v: number) => (v / 160) * 100;

const fs = "text-[max(9px,2.15cqw)]";

function Chip({ icon: Icon, children, className = "" }: { icon?: LucideIcon; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`absolute flex items-center gap-[1.2cqw] whitespace-nowrap rounded-full border border-white/15 bg-[rgba(12,12,14,0.78)] px-[2cqw] py-[1cqw] ${fs} text-ink/90 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md ${className}`}
    >
      {Icon && <Icon className="size-[2.8cqw] min-h-2.5 min-w-2.5 text-violet" />}
      {children}
    </span>
  );
}

function Node({
  x,
  y,
  icon: Icon,
  label,
  w = 24,
  hot = false,
}: {
  x: number;
  y: number;
  icon: LucideIcon;
  label: string;
  w?: number;
  hot?: boolean;
}) {
  return (
    <div
      className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[1.4cqw] rounded-[1.6cqw] border px-[1.6cqw] py-[1.5cqw] backdrop-blur-md ${
        hot ? "border-violet/50 bg-violet/15" : "border-white/12 bg-[rgba(18,18,20,0.8)]"
      }`}
      style={{ left: `${x}%`, top: `${y}%`, width: `${w}%` }}
    >
      <span className={`grid size-[5.2cqw] min-h-4 min-w-4 shrink-0 place-items-center rounded-[1.1cqw] ${hot ? "bg-violet/25 text-ink" : "bg-white/8 text-white/75"}`}>
        <Icon className="size-[55%]" />
      </span>
      <span className={`truncate ${fs} text-ink/90`}>{label}</span>
    </div>
  );
}

function Core({ x, y, size, label }: { x: number; y: number; size: number; label?: string }) {
  return (
    <div
      className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%] border border-violet/60 bg-[linear-gradient(160deg,rgba(255,48,37,0.45),rgba(60,8,8,0.9))] text-ink shadow-[0_0_5cqw_0.5cqw_rgba(255,48,37,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]"
      style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, aspectRatio: "1" }}
    >
      <span className="text-center font-semibold leading-none tracking-tight" style={{ fontSize: `${size * 0.3}cqw` }}>
        AI
        {label && <span className="mt-[0.6cqw] block text-[max(8px,1.7cqw)] font-medium tracking-wide text-white/70">{label}</span>}
      </span>
    </div>
  );
}

/** Base hairline plus an animated red packet line on top. */
function Wire({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path d={d} stroke="rgba(255,255,255,0.14)" strokeWidth="0.5" fill="none" />
      <path
        d={d}
        className="anim-flow"
        stroke="rgba(255,60,45,0.95)"
        strokeWidth="0.7"
        strokeLinecap="round"
        strokeDasharray="1.6 14"
        fill="none"
        style={{ animationDelay: `${delay}s`, animationDuration: "2.4s" }}
      />
    </>
  );
}

function Illustrative({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute rounded bg-white/10 px-[1.6cqw] py-[0.7cqw] text-[max(8px,1.6cqw)] font-medium uppercase tracking-wider text-white/60 ${className}`}>
      Illustrative
    </span>
  );
}

/* ------------------------------------------------------------------ */

/** 01 · Featured: an intake workflow routed by an AI core. */
export function AutomationArt() {
  return (
    <Stage tone="a" ratio={1.6}>
      <div className="absolute inset-0 rounded-[2.2cqw] border border-white/12 bg-[rgba(10,10,12,0.6)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm">
        <div className="flex items-center gap-[1.2cqw] border-b border-white/10 px-[3cqw] py-[2cqw]">
          {[0, 1, 2].map((k) => (
            <i key={k} className="size-[1.4cqw] min-h-1.5 min-w-1.5 rounded-full bg-white/20" />
          ))}
          <span className={`ml-[2cqw] ${fs} text-white/60`}>Lead intake workflow</span>
          <span className="ml-[3cqw] flex items-center gap-[1cqw] text-[max(8px,1.7cqw)] text-white/50">
            <i className="anim-ring size-[1.4cqw] min-h-1.5 min-w-1.5 rounded-full bg-violet" /> Running
          </span>
          <Illustrative className="!static ml-auto" />
        </div>
      </div>

      <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
        <Wire d="M49 55 H67" />
        <Wire d="M93 55 C101 55 101 31 109 31" delay={0.3} />
        <Wire d="M93 55 H109" delay={0.6} />
        <Wire d="M93 55 C101 55 101 79 109 79" delay={0.9} />
      </svg>

      <Node x={X(28)} y={55} icon={Mail} label="Inquiry" w={26} />
      <Core x={X(80)} y={55} size={16} label="Router" />
      <Node x={X(130)} y={31} icon={Sparkles} label="Qualify" w={26} hot />
      <Node x={X(130)} y={55} icon={Database} label="CRM" w={26} />
      <Node x={X(130)} y={79} icon={MessageSquare} label="Notify" w={26} />

      <Chip icon={Zap} className="left-[6%] top-[24%] anim-float">Intent: Sales</Chip>
      <Chip icon={Check} className="bottom-[9%] left-[9%]">Task created</Chip>
    </Stage>
  );
}

/** 02 · A central intelligence node with business nodes in orbit. */
export function AgentsArt() {
  const sat: [number, number, LucideIcon][] = [
    [50, 15, User],
    [82, 38, Mail],
    [70, 77, Calendar],
    [30, 77, Database],
    [18, 38, MessageSquare],
  ];
  return (
    <Stage tone="b" ratio={1.15}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none">
        <circle cx="50" cy="50" r="35" stroke="rgba(255,255,255,0.1)" strokeWidth="0.4" strokeDasharray="1 2.4" />
        <circle cx="50" cy="50" r="22" stroke="rgba(255,48,37,0.18)" strokeWidth="0.4" />
        {sat.map(([x, y], k) => (
          <Wire key={k} d={`M50 50 L${x} ${y}`} delay={k * 0.35} />
        ))}
      </svg>
      {sat.map(([x, y, I], k) => (
        <span
          key={k}
          className="absolute grid size-[13cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/18 bg-[rgba(18,18,20,0.85)] text-white/80 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <I className="size-[45%]" />
          {k % 2 === 0 && <i className="anim-ring absolute right-[8%] top-[8%] size-[2.4cqw] rounded-full bg-violet" />}
        </span>
      ))}
      <Core x={50} y={50} size={24} label="Agent" />
    </Stage>
  );
}

/** 03 · An upward pipeline trend with an automated follow-up marker. Illustrative only. */
export function RevenueArt() {
  const pts = "0,62 14,56 28,60 42,44 56,48 70,30 84,26 100,10";
  return (
    <Stage tone="c" ratio={1.45}>
      <div className="absolute inset-0 rounded-[2.4cqw] border border-white/12 bg-[rgba(10,10,12,0.66)] p-[4cqw] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm">
        <div className={`flex items-center gap-[3cqw] ${fs} text-white/75`}>
          <span className="flex items-center gap-[1.2cqw]"><i className="size-[1.8cqw] min-h-1.5 min-w-1.5 rounded-full bg-white" />Pipeline</span>
          <span className="flex items-center gap-[1.2cqw]"><i className="size-[1.8cqw] min-h-1.5 min-w-1.5 rounded-full bg-violet" />Follow-ups</span>
          <Illustrative className="!static ml-auto" />
        </div>

        <div className="relative mt-[3cqw] h-[44%]">
          <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <linearGradient id="rev-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff3025" stopOpacity="0.38" />
                <stop offset="1" stopColor="#ff3025" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[15, 35, 55].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
            ))}
            <polygon points={`0,70 ${pts} 100,70`} fill="url(#rev-fill)" />
            <polyline points={pts} fill="none" stroke="#ff4a3a" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <polyline points="0,68 14,64 28,62 42,56 56,52 70,46 84,40 100,34" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" strokeDasharray="3 3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <i className="absolute right-0 top-[14%] size-[2.4cqw] min-h-2 min-w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-white shadow-[0_0_0_0.8cqw_rgba(255,48,37,0.4)]" />
          <Chip icon={Check} className="right-[14%] top-[-6%] anim-float">Follow-up sent</Chip>
          <TrendingUp className="absolute bottom-[8%] left-[2%] size-[4cqw] min-h-3.5 min-w-3.5 text-white/35" />
        </div>

        <div className="mt-[3.5cqw] grid grid-cols-3 gap-[1.6cqw]">
          {["New", "Contacted", "Booked"].map((s, k) => (
            <div key={s} className="rounded-[1.2cqw] border border-white/10 bg-white/[0.04] px-[2cqw] py-[1.4cqw]">
              <span className={`block ${fs} text-white/60`}>{s}</span>
              <span className="mt-[1cqw] block h-[0.8cqw] min-h-1 rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-violet" style={{ width: `${[85, 60, 35][k]}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/** 04 · A hub joining several tool categories. Category names only, no brand logos. */
export function IntegrationArt() {
  const top: [number, LucideIcon, string][] = [
    [30, Mail, "Email"],
    [80, Database, "CRM"],
    [130, Calendar, "Calendar"],
  ];
  const bottom: [number, LucideIcon, string][] = [
    [30, MessageSquare, "Chat"],
    [80, Phone, "Voice"],
    [130, Cloud, "Storage"],
  ];
  return (
    <Stage tone="d" ratio={1.6}>
      <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
        <ellipse cx="80" cy="50" rx="62" ry="34" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" strokeDasharray="1 2.4" />
        {top.map(([x], k) => (
          <Wire key={`t${k}`} d={`M80 50 C80 38 ${x} 40 ${x} 25`} delay={k * 0.4} />
        ))}
        {bottom.map(([x], k) => (
          <Wire key={`b${k}`} d={`M80 50 C80 62 ${x} 60 ${x} 75`} delay={0.2 + k * 0.4} />
        ))}
      </svg>
      {top.map(([x, I, l]) => (
        <Node key={l} x={X(x)} y={20} icon={I} label={l} w={25} />
      ))}
      {bottom.map(([x, I, l]) => (
        <Node key={l} x={X(x)} y={80} icon={I} label={l} w={25} />
      ))}
      <Core x={X(80)} y={50} size={17} label="Hub" />
      <Illustrative className="right-[2%] top-[42%]" />
      <Chip icon={Bot} className="left-[2%] top-[42%]">API</Chip>
    </Stage>
  );
}
