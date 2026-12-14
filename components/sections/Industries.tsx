"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Building2, Briefcase, Cloud, ShoppingBag, ArrowRight, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type Industry = {
  name: string;
  icon: LucideIcon;
  problem: string;
  automation: string[];
  outcome: string;
  visual: ReactNode;
};

const chip = "rounded-full border border-line-strong bg-white/[0.04] px-3 py-1.5 text-xs text-ink/90";

const industries: Industry[] = [
  {
    name: "Real Estate",
    icon: Building2,
    problem: "Inquiries arrive from portals, social and phone, and get answered whenever an agent has a minute.",
    automation: ["Reply to every inquiry right away", "Ask budget, timeline and area", "Offer showing times", "Sync everything to the CRM"],
    outcome: "Agents spend their day at showings, not in inboxes.",
    visual: (
      <div className="flex flex-wrap items-center gap-2">
        <span className={chip}>Inquiry</span>
        <ArrowRight className="size-3.5 text-muted" aria-hidden />
        <span className={chip}>Pre-qualified</span>
        <ArrowRight className="size-3.5 text-muted" aria-hidden />
        <span className={`${chip} !border-cyan/50 !text-cyan`}>Showing · Sat 11:00</span>
      </div>
    ),
  },
  {
    name: "E-commerce",
    icon: ShoppingBag,
    problem: "Order questions flood support while abandoned carts and returns quietly drain revenue.",
    automation: ["Answer order and return questions", "Triage and tag support tickets", "Timed, personal cart recovery", "Escalate VIP issues to a person"],
    outcome: "Customers get answers fast; your team handles the cases that need judgment.",
    visual: (
      <div className="flex items-center gap-2" aria-hidden>
        {["Ordered", "Packed", "Shipped", "Delivered"].map((s, i) => (
          <div key={s} className="flex flex-1 flex-col gap-2">
            <span className={`h-1 rounded-full ${i < 3 ? "bg-gradient-to-r from-violet to-cyan" : "bg-white/10"}`} />
            <span className="text-[0.68rem] text-muted">{s}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Professional Services",
    icon: Briefcase,
    problem: "Intake forms, conflict checks and proposals eat hours before billable work begins.",
    automation: ["Structure every intake", "Summarize the matter for your team", "Draft a proposal for review", "Chase unsigned documents"],
    outcome: "Cleaner starts, with a person approving everything client-facing.",
    visual: (
      <div className="flex items-center gap-3 rounded-xl border border-line bg-black/25 p-3" aria-hidden>
        <div className="grid size-10 place-items-center rounded-lg bg-white/5 text-muted">
          <Briefcase className="size-5" />
        </div>
        <div className="flex-1">
          <div className="h-2 w-2/3 rounded-full bg-white/15" />
          <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
        </div>
        <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[0.68rem] text-violet-soft">Draft · pending approval</span>
      </div>
    ),
  },
  {
    name: "SaaS",
    icon: Cloud,
    problem: "Trial sign-ups and product signals sit in different tools, so sales hears about hot accounts late.",
    automation: ["Enrich every sign-up", "Score from product usage", "Route ready accounts with context", "Nudge onboarding automatically"],
    outcome: "Sales talks to the right accounts at the right moment.",
    visual: (
      <div className="flex items-end gap-1.5" aria-hidden>
        {[30, 45, 38, 62, 55, 80, 92].map((h, i) => (
          <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-violet/30 to-cyan/70" style={{ height: `${h * 0.7}px` }} />
        ))}
        <span className="mb-1 ml-2 rounded-full border border-cyan/40 px-2.5 py-1 text-[0.66rem] text-cyan">Product-qualified</span>
      </div>
    ),
  },
];

export function Industries() {
  // `selected` is the card the visitor clicked (Real Estate by default).
  // `preview` is the card under a mouse pointer on desktop; it wins while present
  // and clears when the pointer leaves the group, restoring `selected`.
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = preview ?? selected;

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const canHover = (e: { pointerType: string }) =>
    e.pointerType === "mouse" && typeof window !== "undefined" && window.matchMedia("(min-width:1024px)").matches;

  const previewCard = (i: number) => {
    if (timer.current) clearTimeout(timer.current);
    // a short intent delay stops the group flickering while the pointer sweeps across cards
    timer.current = setTimeout(() => setPreview(i), 70);
  };
  const clearPreview = () => {
    if (timer.current) clearTimeout(timer.current);
    setPreview(null);
  };

  return (
    <section id="solutions" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Solutions"
          title={
            <>
              Built around the <span className="text-muted">way you work.</span>
            </>
          }
          body="Automation lands best when it speaks your industry's language. Here is how the same toolkit adapts to four kinds of business."
        />

        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <div
            className="grid gap-3 lg:h-[36rem] lg:gap-4 lg:transition-[grid-template-columns] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)]"
            data-open={open}
            onPointerLeave={(e) => canHover(e) && clearPreview()}
          >
            <style>{`@media (min-width:1024px){[data-open="${open}"]{grid-template-columns:${industries
              .map((_, i) => (i === open ? "3.2fr" : "1fr"))
              .join(" ")}}}`}</style>
            {industries.map((it, i) => {
              const isOpen = open === i;
              const Icon = it.icon;
              return (
                <article
                  key={it.name}
                  onPointerEnter={(e) => canHover(e) && previewCard(i)}
                  onClick={() => {
                    if (timer.current) clearTimeout(timer.current);
                    setSelected(i);
                    setPreview(null);
                  }}
                  className={`relative overflow-hidden rounded-3xl border transition-colors duration-500 ${
                    isOpen ? "border-line-strong bg-[#12121d]" : "border-line bg-[#0d0d16] hover:border-white/20"
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`ind-panel-${i}`}
                      onFocus={() => setPreview(i)}
                      onBlur={() => setPreview(null)}
                      className="flex w-full items-center gap-4 p-5 text-left lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:p-6"
                    >
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors ${
                          isOpen ? "bg-violet/20 text-violet-soft" : "bg-white/5 text-muted"
                        }`}
                      >
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="display text-xl text-ink lg:hidden">{it.name}</span>
                      <span
                        className={`display hidden text-2xl text-ink transition-opacity duration-300 lg:block ${
                          isOpen ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {it.name}
                      </span>
                      <span className={`ml-auto font-mono text-xs text-muted ${isOpen ? "" : "lg:hidden"}`}>0{i + 1}</span>
                    </button>
                  </h3>

                  {/* collapsed label (desktop): horizontal, wraps to two lines */}
                  <span
                    aria-hidden
                    className={`display pointer-events-none absolute inset-x-5 bottom-5 hidden text-left text-[1.05rem] leading-tight text-ink/80 transition-opacity duration-300 lg:block ${
                      isOpen ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {it.name}
                  </span>

                  <div
                    id={`ind-panel-${i}`}
                    role="region"
                    aria-labelledby={undefined}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out lg:block ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:opacity-0 lg:pointer-events-none"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="flex flex-col gap-6 px-5 pb-6 pt-1 lg:absolute lg:inset-0 lg:w-[26rem] lg:px-6 lg:pb-7 lg:pt-[5.5rem] xl:w-[33rem]">
                        <div>
                          <p className="eyebrow mb-2 !text-[0.64rem]">The challenge</p>
                          <p className="text-pretty text-[1.02rem] leading-relaxed text-ink/90">{it.problem}</p>
                        </div>
                        <div>
                          <p className="eyebrow mb-3 !text-[0.64rem]">The AI solution</p>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {it.automation.map((a) => (
                              <li key={a} className="flex items-start gap-2.5 text-sm text-muted">
                                <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-cyan" />
                                {a}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="eyebrow mb-3 !text-[0.64rem]">Example workflow</p>
                          <div className="rounded-2xl border border-line bg-black/20 p-4">{it.visual}</div>
                        </div>
                        <div className="mt-auto border-t border-line pt-4">
                          <p className="eyebrow mb-1.5 !text-[0.64rem]">Key benefit</p>
                          <p className="text-sm text-violet-soft">{it.outcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
