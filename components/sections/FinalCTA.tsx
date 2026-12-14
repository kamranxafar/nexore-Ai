import { CalendarClock, ClipboardList, Mail, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CtaOrbits } from "./CtaOrbits";
import { Logo } from "@/components/ui/Logo";
import { bookingMailto, site } from "@/lib/site";

const expect = [
  { icon: ClipboardList, t: "Tell us the bottleneck", d: "Send a few lines about where your team loses time." },
  { icon: CalendarClock, t: "30-minute call", d: "We map one workflow and where AI and humans fit." },
  { icon: Sparkles, t: "A clear next step", d: "You leave with a scoped recommendation, no obligation." },
];

export function FinalCTA() {
  return (
    <section id="contact" className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-32">
      <CtaOrbits />

      <div className="container-x">
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex justify-center">
            <Logo className="w-[240px] sm:w-[320px]" sizes="(max-width: 639px) 288px, 384px" />
          </div>
          <Reveal delay={0.1}>
            <h2 className="display mt-10 text-[clamp(2.5rem,7.6vw,6.8rem)] leading-[0.98] tracking-[-0.05em] text-balance text-ink">
              Your next competitive advantage starts with <span className="text-grad">automation.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
              A 30-minute conversation about where your team loses time, and what an intelligent system could do about it.
            </p>
          </Reveal>
          <Reveal delay={0.26} className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Button href={bookingMailto} size="lg">
                Book Your Free Strategy Call
              </Button>
              <Button href="#demo" variant="ghost" size="lg" arrow={false}>
                Replay the workflow demo
              </Button>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted">
              <Mail className="hidden size-4 shrink-0 sm:block" aria-hidden />
              <span>Opens your email app, addressed to {site.contactEmail}</span>
            </p>
          </Reveal>
        </div>

        <ol className="mx-auto mt-16 lg:mt-20 grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {expect.map((e, i) => (
            <li key={e.t} className="bg-[#0b0b13] p-7 sm:p-8">
              <Reveal delay={i * 0.08}>
                <div className="flex items-center justify-between">
                  <e.icon className="size-5 text-cyan" aria-hidden />
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="display mt-10 text-xl text-ink">{e.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{e.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
