import { Mail, CalendarDays, Database, Phone, MessageCircle, Table2, FileText, Headset, ClipboardList, Webhook, Inbox, Globe, Sheet } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

type Tile = { name: string } | { icon: typeof Mail };

const brands = ["OpenAI", "Claude", "Gemini", "Zapier", "Make", "n8n", "HubSpot", "Slack", "Notion"];

/** Rows alternate 7 / 8 / 7 tiles so the middle row sits half a tile out of line. */
const rows: Tile[][] = [
  [{ icon: Mail }, { name: "OpenAI" }, { icon: Database }, { name: "Claude" }, { icon: CalendarDays }, { name: "Gemini" }, { icon: Phone }],
  [{ name: "Zapier" }, { icon: MessageCircle }, { name: "Make" }, { icon: Table2 }, { name: "n8n" }, { icon: Webhook }, { name: "HubSpot" }, { icon: Inbox }],
  [{ icon: FileText }, { name: "Slack" }, { icon: Headset }, { name: "Notion" }, { icon: ClipboardList }, { icon: Globe }, { icon: Sheet }],
];

export function Integrations() {
  return (
    <section id="integrations" className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Tag>Integrations</Tag>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] text-balance text-ink">
              Your Tools. Working Together.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              We connect AI capabilities with the platforms your team already uses to create smoother, smarter workflows.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative mt-12 lg:mt-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[15%] -bottom-6 h-40 bg-[radial-gradient(50%_100%_at_50%_100%,rgba(255,48,37,0.7),rgba(169,22,19,0.28)_55%,transparent)] blur-xl"
          />
          <ul className="sr-only">
            {brands.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div
            aria-hidden
            className="relative flex flex-col items-center gap-2.5 [--tile:3.9rem] sm:gap-3.5 sm:[--tile:5.5rem] lg:gap-4 lg:[--tile:6.75rem] [mask-image:linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)]"
          >
            {rows.map((row, r) => (
              <div key={r} className="flex gap-2.5 sm:gap-3.5 lg:gap-4">
                {row.map((t, k) => (
                  <div
                    key={k}
                    style={{ width: "var(--tile)", height: "var(--tile)" }}
                    className="grid shrink-0 place-items-center rounded-2xl border border-line bg-surface/90 text-ink/85 transition-[border-color,color] duration-300 hover:border-violet/50 hover:text-ink"
                  >
                    {"name" in t ? (
                      <span className="px-1 text-[0.62rem] font-semibold tracking-[-0.01em] sm:text-sm">{t.name}</span>
                    ) : (
                      <t.icon className="size-[34%] text-ink/60" strokeWidth={1.5} />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <p className="relative mx-auto mt-10 max-w-xl text-center text-base text-muted">
          Example platforms; integration availability depends on project requirements. Names are shown as text only, with no implied partnership or endorsement.
        </p>
      </div>
    </section>
  );
}
