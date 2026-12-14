import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AgentVisual, ChatVisual, CrmVisual, IntegrationVisual, VoiceVisual, WorkflowVisual } from "./ServiceVisuals";

type Card = {
  n: string;
  title: string;
  body: string;
  span: string;
  visual: ReactNode;
  visualClass?: string;
  glow: string;
  tag: string;
  framed?: boolean;
};

const cards: Card[] = [
  {
    n: "01",
    tag: "Autonomous",
    glow: "rgba(168,85,247,0.22)",
    title: "AI Agents",
    body: "Agents that read, decide and act across your tools, and pause for a human when the stakes call for it.",
    span: "md:col-span-2 lg:col-span-7 lg:row-span-2",
    visual: <AgentVisual />,
    visualClass: "mt-auto",
  },
  {
    n: "02",
    tag: "Logic",
    framed: true,
    glow: "rgba(34,211,238,0.14)",
    title: "Workflow Automation",
    body: "Rules and AI working together: clear triggers, branching logic and handoffs you can actually read.",
    span: "lg:col-span-5",
    visual: <WorkflowVisual />,
  },
  {
    n: "03",
    tag: "Conversational",
    framed: true,
    glow: "rgba(168,85,247,0.16)",
    title: "AI Chatbots",
    body: "On-brand assistants for your site and inbox that answer, qualify and book, then hand off cleanly.",
    span: "lg:col-span-5",
    visual: <ChatVisual />,
  },
  {
    n: "04",
    tag: "Pipeline",
    framed: true,
    glow: "rgba(34,211,238,0.12)",
    title: "CRM Automation",
    body: "Records created, enriched and moved through the pipeline without anyone re-typing a field.",
    span: "lg:col-span-5",
    visual: <CrmVisual />,
  },
  {
    n: "05",
    tag: "Voice",
    framed: true,
    glow: "rgba(168,85,247,0.2)",
    title: "AI Voice Assistants",
    body: "Natural phone agents that handle the routine call and route the rest.",
    span: "lg:col-span-3",
    visual: <VoiceVisual />,
  },
  {
    n: "06",
    tag: "Connectivity",
    framed: true,
    glow: "rgba(34,211,238,0.14)",
    title: "Custom AI Integrations",
    body: "Your tools, finally speaking to each other, through APIs and webhooks.",
    span: "md:col-span-2 lg:col-span-4",
    visual: <IntegrationVisual />,
  },
];

export function Services() {
  return (
    <section id="services" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Services"
          title={
            <>
              Intelligence built into <span className="text-muted">every workflow.</span>
            </>
          }
          body="Six capabilities, one approach: start with the business problem, then pick the simplest system that solves it."
        />

        <div className="mt-10 grid lg:mt-14 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {cards.map((c, i) => (
            <Reveal key={c.n} delay={(i % 3) * 0.07} className={`flex ${c.span}`}>
              <SpotlightCard as="article" className="group flex w-full flex-col p-6 sm:p-7">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(closest-side, ${c.glow}, transparent)`, opacity: 0.8 }}
                />
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs text-cyan">{c.n}</p>
                  <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-muted transition-colors group-hover:border-white/20 group-hover:text-ink">
                    {c.tag}
                  </span>
                </div>
                <h3 className="display mt-6 text-[1.65rem] leading-tight text-ink sm:text-[1.9rem]">{c.title}</h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">{c.body}</p>
                <div className="mt-auto pt-7">
                  <div
                    className={
                      c.framed
                        ? "rounded-2xl border border-line bg-black/30 p-4 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-black/40 sm:p-5"
                        : ""
                    }
                  >
                    {c.visual}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
