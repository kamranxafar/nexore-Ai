import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { bookingMailto, site } from "@/lib/site";

/** Abstract dark-red ridgelines: layered SVG paths, no photography. */
function Ridges() {
  return (
    <svg aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full">
      <defs>
        <linearGradient id="r1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a1410" />
          <stop offset="1" stopColor="#1a0505" />
        </linearGradient>
        <linearGradient id="r2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8261a" />
          <stop offset="0.5" stopColor="#4a0b09" />
          <stop offset="1" stopColor="#0a0404" />
        </linearGradient>
        <linearGradient id="r3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0707" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <radialGradient id="glow" cx="0.3" cy="0.35" r="0.5">
          <stop offset="0" stopColor="#ff6a3a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff3025" stopOpacity="0" />
        </radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <rect width="1440" height="600" fill="#0a0404" />
      <path d="M0 300 L120 210 L230 260 L380 130 L520 240 L640 170 L790 270 L930 120 L1090 250 L1230 180 L1440 290 V600 H0Z" fill="url(#r1)" filter="url(#soft)" opacity="0.85" />
      <ellipse cx="430" cy="220" rx="380" ry="170" fill="url(#glow)" />
      <path d="M0 380 L90 330 L210 360 L330 290 L470 350 L600 300 L740 380 L880 310 L1010 360 L1160 280 L1300 350 L1440 320 V600 H0Z" fill="url(#r2)" />
      <path d="M0 470 L160 430 L300 460 L460 410 L620 460 L800 420 L980 470 L1150 430 L1300 465 L1440 440 V600 H0Z" fill="url(#r3)" />
    </svg>
  );
}

export function FinalCTA() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-line py-24 sm:py-28 lg:py-36">
      <Ridges />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_45%,rgba(5,5,5,0.55),rgba(5,5,5,0.2)_60%,rgba(5,5,5,0.75))]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-bg to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-bg to-transparent" />

      <div className="container-x">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <Tag>Let&rsquo;s get started</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-6 text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[1.05] text-balance text-ink">
              Ready to Upgrade Your Business Workflow?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
              Tell us how your business works today. We&rsquo;ll help you explore where intelligent automation could make a meaningful difference.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-col items-center gap-4">
            <Button href={bookingMailto} size="lg">
              Start Your Project
            </Button>
            <p className="text-base text-ink/60">Opens your email app, addressed to {site.contactEmail}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
