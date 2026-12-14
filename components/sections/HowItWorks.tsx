import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { bookingHref } from "@/lib/site";

const steps = [
  {
    n: "01",
    t: "Discover & Analyze",
    d: "We study your existing workflows, identify repetitive tasks and uncover the highest-impact automation opportunities.",
  },
  {
    n: "02",
    t: "Design & Architect",
    d: "We map the ideal workflow, select suitable AI tools and design a system that fits your business.",
  },
  {
    n: "03",
    t: "Build & Integrate",
    d: "We develop and connect your AI agents, automations and business applications into a working system.",
  },
  {
    n: "04",
    t: "Launch & Optimize",
    d: "We test, refine and improve the automation to support reliable long-term performance.",
  },
];

/** Four-segment progress indicator: segments up to the current step are lit. */
function Progress({ at }: { at: number }) {
  return (
    <div aria-hidden className="flex gap-1.5">
      {[1, 2, 3, 4].map((s) => (
        <span key={s} className={`h-1 w-7 rounded-full ${s <= at ? "bg-violet" : "bg-white/12"}`} />
      ))}
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-y relative">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <Reveal>
                <Tag>How it works</Tag>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] text-balance text-ink">
                  Simple Steps to Smart Automation
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted sm:text-xl">
                  From understanding your workflows to building and optimizing intelligent systems, we make AI automation
                  practical, structured, and scalable.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <Button href={bookingHref} variant="secondary" size="lg" arrow={false} className="rounded-xl border-violet/40 !px-8">
                Start Project <span aria-hidden className="text-violet">↗</span>
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ol className="grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 sm:gap-px">
              {steps.map((s, i) => (
                <li
                  key={s.n}
                  className="group relative flex min-h-64 flex-col justify-between gap-12 bg-surface-2 p-6 transition-colors duration-300 hover:bg-[#19191c] sm:min-h-72 sm:p-7 max-sm:mb-px"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex items-center border-l-2 border-violet bg-gradient-to-r from-deep/80 via-deep/25 to-transparent py-1.5 pl-3 pr-8 text-[0.8rem] font-medium uppercase tracking-[0.04em] text-ink">
                      {s.n} Step
                    </span>
                    <Progress at={i + 1} />
                  </div>
                  <div>
                    <h3 className="display text-2xl text-ink sm:text-[1.75rem]">{s.t}</h3>
                    <p className="mt-3 max-w-sm text-[calc(0.95rem_+_2px)] leading-relaxed text-muted">{s.d}</p>
                  </div>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-violet transition-transform duration-500 group-hover:scale-x-100"
                  />
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
