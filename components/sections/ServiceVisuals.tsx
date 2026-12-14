import { Check, Loader2, Mic, Phone } from "lucide-react";

/* ---------- 01 AI Agents: tool-calling run console ---------- */
export function AgentVisual() {
  const rows = [
    { tool: "read_inbox", text: "New message from a prospect", state: "done" },
    { tool: "classify", text: "Intent: pricing question · confidence high", state: "done" },
    { tool: "lookup_crm", text: "Existing contact found · owner: Sales", state: "done" },
    { tool: "draft_reply", text: "Reply drafted from approved answers", state: "done" },
    { tool: "request_approval", text: "Waiting for a teammate to approve", state: "wait" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-black/30 p-4 font-mono text-[0.78rem] sm:p-5">
      <div className="mb-4 flex items-center justify-between text-[0.7rem] text-muted">
        <span>agent · inbound-triage</span>
        <span className="flex items-center gap-1.5 text-cyan">
          <span className="size-1.5 rounded-full bg-cyan" aria-hidden /> run active
        </span>
      </div>
      <ol className="flex flex-col gap-1.5">
        {rows.map((r, i) => (
          <li
            key={r.tool}
            className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5"
            style={{ animation: "hl 6s infinite", animationDelay: `${i}s` }}
          >
            <span className="w-5 shrink-0">
              {r.state === "done" ? (
                <Check className="size-4 text-cyan" aria-hidden />
              ) : (
                <Loader2 className="size-4 text-violet-soft motion-safe:animate-spin" aria-hidden />
              )}
            </span>
            <span className="w-[8.5rem] shrink-0 text-violet-soft">{r.tool}</span>
            <span className="min-w-0 flex-1 truncate text-muted">{r.text}</span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center justify-between rounded-xl border border-violet/30 bg-violet/10 px-4 py-3 font-sans">
        <span className="text-[0.8rem] text-ink">Human approval required</span>
        <span className="flex gap-2 text-[0.72rem]">
          <span className="rounded-full bg-ink px-3 py-1 text-bg">Approve</span>
          <span className="rounded-full border border-line-strong px-3 py-1 text-muted">Edit</span>
        </span>
      </div>
    
      <div className="mt-4 font-sans">
        <p className="mb-2 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.14em] text-muted">
          Recent runs <span className="normal-case tracking-normal">sample</span>
        </p>
        <ul className="divide-y divide-line rounded-xl border border-line text-[0.78rem]">
          {[
            ["Support triage", "Resolved, no escalation", "text-cyan"],
            ["Invoice follow-up", "Waiting for approval", "text-violet-soft"],
            ["Lead routing", "Assigned to Sales", "text-cyan"],
          ].map(([a, b, c]) => (
            <li key={a} className="flex items-center justify-between gap-4 px-3 py-2.5">
              <span className="text-ink/90">{a}</span>
              <span className={c}>{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 grid gap-2 font-sans sm:grid-cols-3">
        {[
          ["Approval gates", "Sensitive actions wait for a person"],
          ["Scoped access", "Only the tools each agent needs"],
          ["Full audit log", "Every step recorded and reviewable"],
        ].map(([t, d]) => (
          <div key={t} className="rounded-xl border border-line bg-white/[0.03] p-3">
            <p className="text-[0.8rem] text-ink">{t}</p>
            <p className="mt-1 text-[0.72rem] leading-snug text-muted">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 02 Workflow Automation: labelled branching graph ---------- */
export function WorkflowVisual() {
  return (
    <svg viewBox="0 0 360 176" className="h-auto w-full" role="img" aria-label="A new lead triggers a check. If the AI is confident it replies and updates the CRM; if not, it asks a person to approve first.">
      <defs>
        <linearGradient id="wf" x1="0" x2="1">
          <stop offset="0" stopColor="#a855f7" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {["M96,88 L134,88", "M178,80 C198,70 204,44 224,44", "M178,96 C198,106 204,132 224,132"].map((d) => (
        <g key={d}>
          <path d={d} stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" fill="none" />
          <path d={d} stroke="url(#wf)" strokeWidth="2" fill="none" strokeDasharray="4 12" strokeLinecap="round" className="anim-flow" />
        </g>
      ))}
      <rect x="8" y="62" width="88" height="52" rx="13" fill="rgba(168,85,247,0.12)" stroke="#a855f7" strokeOpacity="0.6" />
      <text x="52" y="84" textAnchor="middle" fontSize="12" fill="#f3e8ff" fontFamily="var(--font-inter)">New lead</text>
      <text x="52" y="100" textAnchor="middle" fontSize="9.5" fill="#c084fc" fontFamily="var(--font-inter)">TRIGGER</text>
      <path d="M156,62 L178,88 L156,114 L134,88 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.35)" />
      <text x="156" y="92" textAnchor="middle" fontSize="11" fill="#f8fafc" fontFamily="var(--font-inter)">Sure?</text>
      <rect x="224" y="18" width="128" height="52" rx="13" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" strokeOpacity="0.55" />
      <text x="288" y="40" textAnchor="middle" fontSize="12" fill="#cffafe" fontFamily="var(--font-inter)">Auto-handle</text>
      <text x="288" y="57" textAnchor="middle" fontSize="9.5" fill="#67e8f9" fontFamily="var(--font-inter)">YES: reply + CRM</text>
      <rect x="224" y="106" width="128" height="52" rx="13" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.3)" />
      <text x="288" y="128" textAnchor="middle" fontSize="12" fill="#f8fafc" fontFamily="var(--font-inter)">Ask a human</text>
      <text x="288" y="145" textAnchor="middle" fontSize="9.5" fill="#9ca3af" fontFamily="var(--font-inter)">NO: approve first</text>
    </svg>
  );
}

/* ---------- 03 AI Chatbots ---------- */
export function ChatVisual() {
  return (
    <div className="flex flex-col gap-2.5 text-[0.82rem]">
      <div className="max-w-[78%] self-start rounded-2xl rounded-bl-md border border-line bg-white/[0.04] px-3.5 py-2.5 text-ink/90">
        Do you have time for a quick call this week?
      </div>
      <div className="max-w-[86%] self-end rounded-2xl rounded-br-md bg-gradient-to-br from-violet to-[#7c3aed] px-3.5 py-2.5 text-white">
        Yes. I can do Thursday 10:30 or Friday 2:00. Which suits you?
      </div>
      <div className="flex gap-2 self-end">
        <span className="rounded-full border border-cyan/40 px-3 py-1 text-xs text-cyan">Thu 10:30</span>
        <span className="rounded-full border border-line-strong px-3 py-1 text-xs text-muted">Fri 2:00</span>
      </div>
      <div className="flex items-center gap-1 self-start rounded-2xl border border-line bg-white/[0.03] px-3.5 py-2.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-muted"
            style={{ animation: "dots 1.4s infinite", animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- 04 CRM Automation: pipeline ---------- */
export function CrmVisual() {
  const cols = ["New", "Qualified", "Meeting"];
  return (
    <div className="grid grid-cols-3 gap-2 text-[0.72rem]">
      {cols.map((c, i) => (
        <div key={c} className="relative rounded-xl border border-line bg-black/25 p-2">
          <p className="mb-2 flex items-center justify-between px-1 text-muted">
            {c}
            <span className="size-1.5 rounded-full bg-white/20" aria-hidden />
          </p>
          <div className="flex min-h-[78px] flex-col gap-1.5">
            {i === 0 && (
              <div className="relative z-10 rounded-lg border border-cyan/40 bg-cyan/10 p-2 text-ink" style={{ animation: "cardmove 7s ease-in-out infinite" }}>
                <p className="font-medium">New inquiry</p>
                <p className="text-muted">Auto-scored</p>
              </div>
            )}
            {i === 1 && <div className="rounded-lg border border-line bg-white/[0.04] p-2 text-muted">Sample lead</div>}
            {i === 2 && <div className="rounded-lg border border-line bg-white/[0.04] p-2 text-muted">Thu 10:30</div>}
            <div className="h-6 rounded-lg border border-dashed border-line" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- 05 AI Voice Assistants ---------- */
export function VoiceVisual() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex h-20 items-center gap-[3px]" aria-hidden>
        {Array.from({ length: 23 }).map((_, i) => {
          const h = 28 + Math.abs(Math.sin(i * 0.9)) * 52;
          return (
            <span
              key={i}
              className="w-[3px] origin-center rounded-full bg-gradient-to-t from-violet to-cyan"
              style={{
                height: `${h}%`,
                animation: "wave 1.6s ease-in-out infinite",
                animationDelay: `${(i % 9) * 0.11}s`,
              }}
            />
          );
        })}
      </div>
      <p className="text-center text-[0.8rem] leading-snug text-ink/90">&ldquo;Thanks for calling. How can I help today?&rdquo;</p>
      <div className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.7rem] text-muted">
        <Phone className="size-3 text-cyan" aria-hidden /> Routes to a person when needed
        <Mic className="hidden" aria-hidden />
      </div>
    </div>
  );
}

/* ---------- 06 Custom AI Integrations: hub ---------- */
export function IntegrationVisual() {
  const nodes = [
    { l: "CRM", x: 50, y: 12 },
    { l: "Email", x: 88, y: 38 },
    { l: "Calendar", x: 78, y: 82 },
    { l: "Chat", x: 22, y: 82 },
    { l: "Docs", x: 12, y: 38 },
  ];
  return (
    <div className="relative mx-auto aspect-[1.15/1] w-full max-w-[300px]">
      <svg viewBox="0 0 100 87" className="absolute inset-0 size-full" aria-hidden>
        {nodes.map((n) => (
          <line key={n.l} x1="50" y1="46" x2={n.x} y2={n.y * 0.87 + 2} stroke="rgba(168,85,247,0.5)" strokeWidth="0.5" strokeDasharray="1.5 2.5" className="anim-flow" style={{ animationDuration: "2.4s" }} />
        ))}
      </svg>
      <div className="absolute left-1/2 top-[52%] grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-violet/50 bg-violet/15 text-[0.62rem] uppercase tracking-widest text-violet-soft">
        Your stack
      </div>
      {nodes.map((n) => (
        <span
          key={n.l}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-surface px-2.5 py-1 text-[0.68rem] text-ink/90"
          style={{ left: `${n.x}%`, top: `${n.y * 0.87 + 2}%` }}
        >
          {n.l}
        </span>
      ))}
    </div>
  );
}
