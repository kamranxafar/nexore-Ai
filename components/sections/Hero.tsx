"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { bookingHref } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const capabilities = ["AI Automation", "AI Integration", "AI Consulting", "AI Agent Development"];

export function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number, y = 32) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay, ease },
        };

  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* ambient lighting: one soft red wash, slow and transform/opacity only */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -left-[22%] top-[6%] h-[75%] w-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(255,48,37,0.42),rgba(181,18,24,0.16)_55%,transparent)] blur-3xl"
          style={reduce ? undefined : { animation: "drift 16s ease-in-out infinite" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="container-x relative flex flex-col pt-[7.75rem] hero-comp lg:block lg:pt-0">
        {/* oversized wordmark, behind the character */}
        <motion.div
          {...enter(0.15, 48)}
          className="relative z-0 lg:absolute lg:inset-x-[var(--wm-inset)] lg:top-[var(--wm-top)]"
        >
          <svg viewBox="0 -12 1000 170" className="block h-auto w-full" aria-hidden focusable="false">
            <text
              x="0"
              y="148"
              fill="#fff"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 212, letterSpacing: "-0.04em" }}
            >
              NEXORA AI
            </text>
          </svg>
        </motion.div>

        {/* character */}
        <div className="relative z-10 -mt-[3vw] w-[128vw] max-w-none self-center lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[calc(100%-var(--char-top))] lg:w-auto lg:-translate-x-1/2 lg:aspect-[1447/1087] lg:self-auto">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.35, ease }}
            className="relative h-full w-full [mask-image:linear-gradient(to_bottom,#000_90%,transparent)]"
          >
            <Image
              src="/hero/nexora-character-v2.webp"
              alt="A person wearing a glowing red VR headset, lit in red against a black background"
              width={1447}
              height={1087}
              priority
              sizes="(max-width: 1023px) 128vw, 1100px"
              className="relative h-auto w-full select-none lg:h-full lg:w-auto"
            />
          </motion.div>
        </div>

        {/* headline */}
        <div className="relative z-20 -mt-[18vw] sm:-mt-[14vw] lg:absolute lg:bottom-[clamp(3.5rem,9vh,6rem)] lg:left-[var(--gutter)] lg:mt-0">
          <motion.p {...enter(0.7, 12)} className="flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ink/85">
            <span aria-hidden className="h-0.5 w-12 bg-violet" />
            AI Automation Studio
          </motion.p>
          <h1 className="display mt-5 text-[clamp(2.7rem,4.9vw,4.7rem)] font-bold leading-[0.98] tracking-[-0.045em] text-ink">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.55, ease }}
              >
                Your Business.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.68, ease }}
              >
                On <span className="text-violet">Autopilot.</span>
              </motion.span>
            </span>
          </h1>
          <motion.p {...enter(0.95, 16)} className="mt-6 max-w-md text-lg leading-relaxed text-muted lg:hidden">
            We build intelligent AI systems that eliminate repetitive work, connect your tools, and keep your people in control.
          </motion.p>
        </div>

        {/* capabilities */}
        <motion.ul
          {...enter(1, 16)}
          className="relative z-20 mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-[calc(0.95rem_+_2px)] text-ink/75 lg:absolute lg:right-[var(--gutter)] lg:top-[calc(var(--wm-top)_+_var(--wm-h)_+_3.25rem)] lg:mt-0 lg:block lg:space-y-3.5 lg:text-right"
        >
          {capabilities.map((c) => (
            <li key={c}>
              <span aria-hidden className="mr-1.5 text-violet/90">/</span>{c}
            </li>
          ))}
        </motion.ul>

        {/* consultation */}
        <motion.div
          {...enter(1.15, 20)}
          className="relative z-20 mb-14 mt-9 rounded-2xl border border-white/15 bg-[rgba(10,10,10,0.72)] p-5 backdrop-blur-md lg:absolute lg:bottom-[clamp(3.5rem,9vh,6rem)] lg:right-[var(--gutter)] lg:mb-0 lg:mt-0 lg:w-[22.5rem]"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-violet/15 text-violet">
              <CalendarClock className="size-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="display text-xl font-semibold text-ink">Book a Free Call</p>
              <p className="mt-1 text-base text-muted">Talk with our automation experts.</p>
            </div>
          </div>
          <Button href={bookingHref} size="md" className="mt-5 w-full justify-between">
            Book 15-min Call
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
