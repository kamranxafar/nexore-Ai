import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { AutomationArt, AgentsArt, RevenueArt, IntegrationArt } from "./BentoArt";

/**
 * Asymmetric 12-column bento. Row 1 is taller than row 2; spans alternate 7/5 then 5/7.
 * Tablet is a balanced two-column grid, mobile stacks.
 */
const services = [
  {
    id: "automation",
    t: "AI Automation",
    d: "Automate repetitive tasks, streamline workflows and improve operational efficiency.",
    tags: ["Workflow Automation", "Process Optimization", "Smart Routing"],
    Art: AutomationArt,
    span: "lg:col-span-7",
    h: "lg:min-h-[43rem]",
    artH: "min-h-64 sm:min-h-72 lg:min-h-0",
    featured: true,
  },
  {
    id: "agents",
    t: "Custom AI Agents",
    d: "Build intelligent AI agents tailored to your business workflows, customer needs and internal operations.",
    tags: ["AI Assistants", "Lead Qualification", "Task Execution"],
    Art: AgentsArt,
    span: "lg:col-span-5",
    h: "lg:min-h-[43rem]",
    artH: "min-h-64 sm:min-h-72 lg:min-h-0",
  },
  {
    id: "sales",
    t: "Sales & Revenue Automation",
    d: "Connect lead capture, follow-ups and CRM workflows to support faster responses and more consistent sales operations.",
    tags: ["CRM Automation", "Lead Management", "Follow-Up Workflows"],
    Art: RevenueArt,
    span: "lg:col-span-5",
    h: "lg:min-h-[38rem]",
    artH: "min-h-64 sm:min-h-72 lg:min-h-0",
  },
  {
    id: "integration",
    t: "AI Integration",
    d: "Connect AI capabilities with the tools and platforms your business already uses.",
    tags: ["API Integrations", "Connected Tools", "Workflow Systems"],
    Art: IntegrationArt,
    span: "lg:col-span-7",
    h: "lg:min-h-[38rem]",
    artH: "min-h-64 sm:min-h-72 lg:min-h-0",
  },
];

export function Services() {
  return (
    <section id="services" className="section-y relative">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Tag>Services</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] text-balance text-ink">
              Intelligent Solutions for Modern Business
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              We design AI-powered systems that reduce repetitive work, connect your operations and help your business scale with less friction.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 [--bento-gap:28px] md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {services.map(({ id, t, d, tags, Art, span, h, artH, featured }) => (
            <li key={id} className={`${span} flex`}>
              <Reveal className="flex w-full">
                <article
                  className={`group relative flex w-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface-2 transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-violet/45 hover:shadow-[0_0_0_1px_rgba(255,48,37,0.18),0_28px_70px_-30px_rgba(255,48,37,0.5)] focus-within:border-violet/45 ${h}`}
                >
                  <div className={`relative flex-1 overflow-hidden border-b border-white/[0.07] ${artH}`}>
                    <div className="absolute inset-0 origin-center transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                      <Art />
                    </div>
                    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  </div>

                  <div className="px-5 pb-5 pt-[var(--bento-gap)] sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
                    <h3 className={`display text-ink ${featured ? "text-[clamp(1.8rem,2.7vw,2.5rem)]" : "text-[clamp(1.5rem,2.1vw,2rem)]"}`}>{t}</h3>
                    <p className="mt-3 max-w-lg text-[calc(0.95rem_+_2px)] leading-relaxed text-muted sm:text-lg">{d}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {tags.map((x) => (
                        <li key={x} className="rounded-md border border-line-strong bg-white/[0.03] px-3 py-1.5 text-xs text-ink/85 sm:text-[0.8rem]">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
