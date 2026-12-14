import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  { t: "Systems, not scripts", d: "We design workflows with clear logic, logs and owners, so they keep working after the launch call." },
  { t: "Humans stay in control", d: "AI drafts and decides within limits you set. Anything uncertain or sensitive goes to a person." },
  { t: "Built to be maintained", d: "Documented, observable and handed over properly, with ongoing support if you want it." },
];

function Orbits() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
      <div className="absolute inset-[8%] rounded-full border border-line" />
      <div className="absolute inset-[22%] rounded-full border border-line" />
      <div className="absolute inset-[36%] rounded-full border border-line-strong" />

      {/* rotating rings with nodes */}
      <div className="absolute inset-[8%] motion-safe:animate-[spin-slow_60s_linear_infinite]">
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_20px_4px_rgba(34,211,238,0.5)]" />
        <span className="absolute bottom-[14%] left-[7%] size-2 rounded-full bg-white/50" />
      </div>
      <div className="absolute inset-[22%] motion-safe:animate-[spin-rev_42s_linear_infinite]">
        <span className="absolute right-0 top-1/2 size-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-violet shadow-[0_0_18px_3px_rgba(168,85,247,0.55)]" />
        <span className="absolute left-[10%] top-[18%] size-1.5 rounded-full bg-white/40" />
      </div>
      <div className="absolute inset-[36%] motion-safe:animate-[spin-slow_28s_linear_infinite]">
        <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-soft" />
      </div>

      {/* core */}
      <div className="absolute inset-[43%] rounded-full bg-gradient-to-br from-violet/40 to-cyan/30 blur-[2px]" />
      <div className="absolute inset-[46.5%] rounded-full bg-ink" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(closest-side,rgba(168,85,247,0.18),transparent)]" />
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHeading
              index="07"
              label="About"
              title={
                <>
                  We don&rsquo;t just automate tasks. <span className="text-muted">We rethink how work gets done.</span>
                </>
              }
              body="NEXORA AI is an automation studio for service-led businesses and growing teams. We start with how your people actually work, then build the smallest intelligent system that gives them time back."
            />
            <ul className="mt-12 flex flex-col divide-y divide-line border-y border-line">
              {principles.map((p, i) => (
                <Reveal key={p.t} delay={i * 0.08}>
                  <li className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <h3 className="display text-lg text-ink">{p.t}</h3>
                    <p className="text-sm leading-relaxed text-muted">{p.d}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <Orbits />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
