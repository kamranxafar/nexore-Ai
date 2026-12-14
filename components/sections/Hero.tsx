"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";
import { HeroOrbits } from "./HeroOrbits";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "108%", rotate: 2.5, filter: "blur(10px)" }}
        animate={{ y: 0, rotate: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.4, delay, ease }}
        style={{ transformOrigin: "0 100%" }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140]);
  const yOrbit = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -90]);
  const yHead = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], reduce ? [1, 1] : [1, 0]);
  const tilt = useTransform(scrollYProgress, [0, 0.5], reduce ? [0, 0] : [9, 0]);

  const fadeUp = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      {/* Cinematic background */}
      <motion.div aria-hidden style={{ y: yBg }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0" />
        <div
          className="anim-drift absolute -right-[8%] -top-[20%] h-[85%] w-[75%]"
          style={{ background: "radial-gradient(closest-side, rgba(168,85,247,0.3), transparent)" }}
        />
        <div
          className="absolute -left-[15%] bottom-[5%] h-[50%] w-[50%]"
          style={{ background: "radial-gradient(closest-side, rgba(34,211,238,0.07), transparent)" }}
        />
      </motion.div>
      <motion.div aria-hidden style={{ y: yOrbit }} className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
        <HeroOrbits />
      </motion.div>

      <div className="container-x">
        <motion.p {...fadeUp(0.1)} className="eyebrow flex items-center gap-3">
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-cyan opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          Intelligent operations, built for real teams
        </motion.p>

        <motion.h1
          style={{ y: yHead, opacity: fade }}
          className="display mt-7 text-[clamp(2.7rem,13.2vw,5rem)] leading-[0.96] tracking-[-0.055em] text-ink sm:text-[clamp(4rem,12.4vw,8.5rem)] lg:text-[clamp(6rem,9.9vw,9.6rem)]"
        >
          <Line delay={0.2}>Your business.</Line>
          <Line delay={0.38}>
            On <span className="text-grad">autopilot.</span>
          </Line>
        </motion.h1>

        <div className="mt-9 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          <motion.div style={{ opacity: fade }} className="lg:col-span-4">
            <motion.p {...fadeUp(0.8)} className="max-w-md text-pretty text-lg leading-relaxed text-muted sm:text-xl">
              We build intelligent AI systems that eliminate repetitive work, connect your tools, and give your team more
              time to grow.
            </motion.p>
            <motion.div {...fadeUp(0.95)} className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              <Button href="#contact" size="lg">
                Automate Your Business
              </Button>
              <Button href="#services" variant="secondary" size="lg" arrow={false} className="px-7">
                Explore Our Solutions
              </Button>
            </motion.div>
            <motion.p {...fadeUp(1.1)} className="mt-8 flex items-start gap-3 text-sm text-muted">
              <span aria-hidden className="mt-2.5 h-px w-8 shrink-0 bg-line-strong" />
              Designed around your tools. Human oversight where it matters.
            </motion.p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.7, ease }}
            className="relative lg:col-span-8"
          >
            {/* the console rises out of the bottom edge on desktop */}
            <motion.div
              style={{ rotateX: tilt, transformPerspective: 1600, transformOrigin: "50% 100%" }}
              className="relative lg:max-h-[480px] lg:overflow-hidden lg:[mask-image:linear-gradient(to_bottom,#000_62%,transparent_100%)]"
            >
              <HeroVisual />
            </motion.div>
          </motion.div>
        </div>
      </div>
      <div aria-hidden className="h-16 lg:h-0" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-bg" />
    </section>
  );
}
