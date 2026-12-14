"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/faqs";

function Item({ q, a, i, open, onToggle }: { q: string; a: string; i: number; open: boolean; onToggle: () => void }) {
  const reduce = useReducedMotion();
  return (
    <div
      className={`rounded-2xl border bg-surface-2 transition-colors duration-300 ${
        open ? "border-violet/45" : "border-line hover:border-line-strong"
      }`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`faq-a-${i}`}
          id={`faq-q-${i}`}
          onClick={onToggle}
          className="group flex min-h-16 w-full items-center justify-between gap-5 rounded-2xl px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet sm:px-7 sm:py-5"
        >
          <span className="display text-[1.05rem] leading-snug text-ink sm:text-xl">{q}</span>
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
              open ? "rotate-45 border-violet/60 bg-violet/15 text-violet" : "border-line-strong text-muted group-hover:border-violet/50 group-hover:text-violet"
            }`}
          >
            <Plus className="size-4" aria-hidden />
          </span>
        </button>
      </h3>
      <motion.div
        id={`faq-a-${i}`}
        role="region"
        aria-labelledby={`faq-q-${i}`}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
        inert={open ? undefined : true}
      >
        <p className="px-5 pb-6 pr-14 text-lg leading-relaxed text-muted sm:px-7 sm:pr-20">{a}</p>
      </motion.div>
    </div>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          align="center"
          label="FAQ"
          title="Frequently Asked Questions"
          body="Everything you need to know about working with NEXORA AI."
        />
        <Reveal delay={0.1} className="mx-auto mt-12 w-full max-w-[900px] lg:mt-16">
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <Item key={f.q} i={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
