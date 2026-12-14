import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { bookingHref, bookingMailto, site } from "@/lib/site";

const explore = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#demo", label: "Workflow Lab" },
];
const company = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#integrations", label: "Integrations" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const link = "inline-block py-1 text-[calc(1.05rem_+_4px)] text-ink/85 transition-colors duration-200 hover:text-violet focus-visible:text-violet sm:text-[22px]";

function LinkColumn({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="text-lg text-muted">{title}</p>
      <ul className="mt-4 flex flex-col gap-1.5">
        {items.map((n) => (
          <li key={n.href}>
            <a href={n.href} className={link}>
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const wmText = {
  fill: "url(#ft-fade)",
  textLength: 1000,
  lengthAdjust: "spacingAndGlyphs" as const,
  style: { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 212, letterSpacing: "-0.04em" },
};

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-bg">
      {/* ambient red/orange light behind the wordmark; transform-only drift */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="anim-drift absolute -bottom-[22%] left-[-10%] h-[85%] w-[75%] rounded-full bg-[radial-gradient(closest-side,rgba(255,86,34,0.6),rgba(214,32,16,0.28)_55%,transparent)] blur-3xl" />
        <div className="absolute -bottom-[26%] right-[-12%] h-[80%] w-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(214,32,16,0.5),rgba(120,12,10,0.2)_55%,transparent)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-bg via-bg/90 to-transparent" />
      </div>

      <div className="container-x pt-16 lg:pt-24">
        {/* top: statement + CTA */}
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-16">
          <h2 className="display text-[clamp(calc(2.6rem_+_4px),calc(4.6vw_+_4px),calc(5rem_+_4px))] font-semibold leading-[1] tracking-[-0.045em] text-ink">
            Clear. Precise.
            <br />
            Automated.
          </h2>

          <div className="lg:ml-auto lg:max-w-md">
            <p className="display text-[clamp(calc(1.35rem_+_4px),calc(1.9vw_+_4px),calc(1.75rem_+_4px))] text-ink">Let&apos;s Build Something Intelligent.</p>
            <p className="mt-3 text-xl leading-relaxed text-muted">
              Tell us what you want to automate. We&apos;ll help you explore the possibilities.
            </p>
            <Button href={bookingHref} size="md" className="mt-6 !text-[calc(0.95rem_+_4px)]">
              Start Your Project
            </Button>
          </div>
        </div>

        {/* middle: three columns */}
        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 lg:mt-24 lg:grid-cols-3 lg:gap-x-16">
          <LinkColumn title="Explore" items={explore} />
          <LinkColumn title="Company" items={company} />
          <div className="col-span-2 lg:col-span-1">
            <p className="text-lg text-muted">Connect</p>
            <ul className="mt-4 flex flex-col gap-1.5">
              <li>
                <a href={bookingMailto} className={`${link} break-all`}>
                  {site.contactEmail}
                </a>
              </li>
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
                    {s.label}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* bottom: oversized wordmark, full-bleed (outside the 180px container) */}
      <div className="mt-14 px-[clamp(0.75rem,2vw,2rem)] lg:mt-20" aria-hidden>
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="ft-fade" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#f3eeee" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.32" />
            </linearGradient>
          </defs>
        </svg>
        {/* wide screens: one line */}
        <svg viewBox="0 -12 1000 170" className="hidden h-auto w-full sm:block" focusable="false">
          <text x="0" y="148" {...wmText}>
            NEXORA AI
          </text>
        </svg>
        {/* phones: two stacked lines so the name stays large */}
        <svg viewBox="0 -12 1000 340" className="block h-auto w-full sm:hidden" focusable="false">
          <text x="0" y="148" {...wmText}>
            NEXORA
          </text>
          <text x="0" y="318" fill="url(#ft-fade)" style={wmText.style}>
            AI
          </text>
        </svg>
      </div>

      <div className="container-x pb-8 pt-6">
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-lg text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NEXORA AI. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
            Back to top
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
