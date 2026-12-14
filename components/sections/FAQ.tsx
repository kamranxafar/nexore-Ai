"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/faqs";



function Item({ q, a, i, open, onToggle }: { q: string; a: string; i: number; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`faq-a-${i}`}
          id={`faq-q-${i}`}
          onClick={onToggle}
          className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
        >
          <span className="display text-lg text-ink transition-colors group-hover:text-white sm:text-xl">{q}</span>
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
              open ? "rotate-45 border-cyan/50 bg-cyan/10 text-cyan" : "border-line-strong text-muted group-hover:text-ink"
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
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
        inert={open ? undefined : true}
      >
        <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-muted">{a}</p>
      </motion.div>
    </div>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-y relative">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="08"
            label="FAQ"
            title="Questions, answered plainly."
            body="Can't find yours? Ask on a strategy call and we'll give you an honest answer, including when automation isn't the right fit."
          />
          <Reveal delay={0.1}>
            <div className="border-t border-line">
              {faqs.map((f, i) => (
                <Item key={f.q} i={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
