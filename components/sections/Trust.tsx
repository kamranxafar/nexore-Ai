import { Reveal } from "@/components/ui/Reveal";

/** Neutral, deliberately generic geometric marks. NOT real companies. */
const shapes = [
  <circle key="1" cx="12" cy="12" r="8" />,
  <path key="2" d="M4 18 12 5l8 13z" />,
  <rect key="3" x="5" y="5" width="14" height="14" rx="3" />,
  <path key="4" d="M4 8c4-4 12-4 16 0M4 16c4 4 12 4 16 0" />,
  <path key="5" d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  <path key="6" d="M5 19V9l7-4 7 4v10z" />,
  <path key="7" d="M4 12h4l3-7 3 14 3-7h3" />,
];

function Row() {
  return (
    <ul className="flex shrink-0 items-center gap-16 pr-16" aria-hidden>
      {shapes.map((s, i) => (
        <li key={i} className="flex items-center gap-3 text-white/35">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
            {s}
          </svg>
          <span className="font-display text-lg tracking-tight">Example mark</span>
        </li>
      ))}
    </ul>
  );
}

export function Trust() {
  return (
    <section aria-label="Client logos placeholder" className="relative border-y border-line bg-surface/30 py-10 lg:py-12">
      <Reveal>
        <p className="container-x mb-8 text-center text-xs text-muted">
          <span className="eyebrow mr-3">Placeholder</span>
          Client logos will appear here. These example marks imply no clients or partnerships.
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <div className="marquee">
            <Row />
            <Row />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
