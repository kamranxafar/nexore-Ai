import { Logo } from "@/components/ui/Logo";
import { bookingMailto, site } from "@/lib/site";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#solutions", label: "Solutions" },
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-surface/50">
      <div className="container-x py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="NEXORA AI, back to top" className="inline-block">
              <Logo className="w-[190px]" sizes="230px" />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              Practical AI workflows that give your team its time back. Less busywork. More breakthroughs.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="flex flex-col gap-3 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-muted transition-colors hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-muted transition-colors hover:text-ink">
                  Book a Strategy Call
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-5">Contact</p>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href={bookingMailto} className="text-muted transition-colors hover:text-ink">{site.contactEmail}</a></li>
            </ul>
          </div>

        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NEXORA AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
