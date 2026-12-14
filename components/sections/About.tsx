import { Bot, Workflow, Database, AudioLines, Route, Cpu, Plug, ChartNoAxesCombined } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

const capabilities = [
  { icon: Bot, label: "AI Agents" },
  { icon: Workflow, label: "Workflow Automation" },
  { icon: Database, label: "CRM Systems" },
  { icon: AudioLines, label: "Voice AI" },
  { icon: Route, label: "Intelligent Routing" },
  { icon: Cpu, label: "Data Processing" },
  { icon: Plug, label: "AI Integrations" },
  { icon: ChartNoAxesCombined, label: "Business Intelligence" },
];

export function About() {
  return (
    <section id="about" className="section-y relative">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Tag>About</Tag>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-pretty text-[clamp(calc(1.35rem_+_2px),calc(2.1vw_+_2px),calc(1.95rem_+_2px))] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
              NEXORA AI is an AI automation and digital solutions studio focused on helping modern businesses work smarter,
              faster, and more efficiently.{" "}
              <span className="text-muted">
                We design and build intelligent systems that automate workflows, connect advanced AI tools, and streamline
                complex business operations.
              </span>
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14 lg:mt-20">
          {/* controlled red light behind the right half of the grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-10 right-[12%] -z-10 h-[75%] w-[44%] bg-[radial-gradient(closest-side,rgba(255,48,37,0.62),rgba(169,22,19,0.24)_60%,transparent)] blur-2xl"
          />
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {capabilities.map((c, i) => (
              <li key={c.label}>
                <Reveal delay={(i % 4) * 0.06} className="h-full">
                  <div className="group flex h-full min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-surface-2/55 backdrop-blur-[2px] px-4 py-8 text-center transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-violet/45 sm:min-h-44 lg:min-h-48">
                    <c.icon className="size-9 text-ink transition-colors duration-300 group-hover:text-violet sm:size-10" strokeWidth={1.5} aria-hidden />
                    <span className="text-[0.95rem] font-semibold tracking-[-0.01em] text-ink sm:text-lg">{c.label}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
