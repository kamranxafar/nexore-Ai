# NEXORA AI — Project Context

Single source of truth for anyone (human or AI) continuing this project. Last updated: 2026-12-14.
If this file and the code disagree, trust the code, then fix this file.

## 1. What this is

A premium single-page landing site for **NEXORA AI**, an AI automation agency serving US startups and founders.
Goal: look like an award-worthy AI agency site and drive "Book a call / Start a project" actions.

- Frontend only. No backend, database, auth, APIs, env vars or fake contact form.
- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, `motion/react`, `lucide-react`, Inter only (`next/font`).
- Static, Vercel-compatible. **Not deployed yet. Do not deploy unless the owner asks.**

## 2. Two versions, two branches

| Branch | Version | Palette | Status |
| --- | --- | --- | --- |
| `main` | **Cinematic** | black / red / white | Active site. All new work goes here. |
| `original-version-backup` | **Original** | purple / cyan | Approved earlier design, frozen. Never edit, never delete. |

`main`'s history starts from the Original snapshot, then the Cinematic version replaces it, so both are recoverable.
The Original folder name in the old workspace was `nexora-versions/nexora-original` (ran on port 3000); Cinematic ran on 3001.

## 3. Hard rules (from the owner)

1. Modify only the version being worked on; never touch `original-version-backup`.
2. Never force-push, rewrite history or delete branches.
3. Do not deploy to Vercel until told.
4. **No fabricated content**: no invented clients, logos, stats, testimonials, blog dates, emails or social profiles.
   Illustrative UI data must be labelled ("Illustrative", "sample").
5. The official logo file (`1.webp`, purple/cyan) is only in the Original (`public/brand/nexora-logo.webp`). It must never be
   redrawn or recoloured. Cinematic uses a temporary text wordmark (`components/ui/Wordmark.tsx`) until a red/white logo is supplied.
6. Do not claim tests that were not run. Report real results.
7. Keep changes scoped to what was asked; do not redesign other sections.
8. Desktop horizontal gutter is exactly **180px at >=1440px** (see tokens below). Do not change it.

## 4. Run, build, verify

```bash
npm install
npm run dev -- -p 3001
npm run lint && npx tsc --noEmit && npm run build
```

Always run lint, type-check and the production build before reporting a change as done.
Check layouts at 320, 375, 430, 768, 1024, 1440, 1920 px for no horizontal overflow.

## 5. Page structure (Cinematic, exact order)

1. Hero (`#top`) — 2. About (`#about`) — 3. How It Works (`#how-it-works`) — 4. Services bento (`#services`) —
5. Integrations (`#integrations`) — 6. Workflow Lab (`#demo`) — 7. FAQ (`#faq`) — 8. Let's Get Started (`#contact`) — 9. Footer.

Removed on purpose, do not reintroduce: Results, Blog, Process, Problem/Solution, Industries, Trust.

Nav: About, How It Works, Services, Integrations, Workflow Lab, FAQ + "Get Started" (-> `#contact`). Hamburger below `xl`.

## 6. Design system

- Colours: bg `#050505`, surface `#0D0D0D`, card `#141416`, red `#FF3025` (token name `violet` is a legacy name), deep red `#A91613`,
  text `#FFFFFF`, secondary `#A3A3A3`, borders `#27272A` / `#3A3A40`. Tokens in `app/globals.css` (`@theme inline`).
- Typography: Inter only. Display headings weight 600, hero wordmark/headline 700.
- Gutters (`--gutter` in `app/globals.css`): 24px (<768), 40px (>=768), 80px (>=1024), **180px (>=1440)**.
  `.container-x` = full width + `padding-inline: var(--gutter)`, no max-width. Full-bleed art (hero wordmark, footer wordmark,
  backgrounds) sits outside the container.
- Text sizes: supporting/paragraph text was raised +2px and all footer text +4px (2026-12-14). Headings, buttons, nav, tags and
  small uppercase labels were left unchanged. Do not apply those increases twice.
- Motion: subtle; `useReducedMotion` and a global `prefers-reduced-motion` rule disable it. Avoid heavy continuous animation.
- No gradient text (headings use solid colour).

## 7. Section notes

**Hero** (`components/sections/Hero.tsx`, `.hero-comp` in globals.css)
- Layer order: red atmosphere -> oversized white "NEXORA AI" SVG wordmark -> character -> headline / service labels / CTA card.
- Character: `public/hero/nexora-character-v2.webp`, a real transparent cutout made from the supplied black-background render
  (flood-fill from the border through pure black, stricter threshold on the shirt, 1px soft edge). No shadows, blur or overlays.
  If the character is replaced again, produce a clean alpha cutout; never place an opaque rectangle over the wordmark.
- Layout (desktop >=1024): `--wm-top: 11rem`, wordmark inset `gutter*0.55`, hero height `clamp(820px, 100svh + 100px, 1100px)`;
  service labels sit below the wordmark, right-aligned to the gutter. Nav is 80px tall.

**Services** (`Services.tsx`, `BentoArt.tsx`): 12-col bento, row 1 = AI Automation (7) + Custom AI Agents (5),
row 2 = Sales & Revenue (5) + AI Integration (7). Tablet 2 columns, mobile 1. Illustrations are original DOM/SVG (container-unit sized),
no brand logos (category names only), labelled "Illustrative". Exact 28px gap (`--bento-gap`) between visual and heading,
12px heading->description, 20px description->tags.

**FAQ** (`FAQ.tsx`): centred heading, accordion max width 900px, content in `lib/faqs.ts`.

**Footer** (`Footer.tsx`): statement + CTA, Explore / Company / Connect columns, full-bleed gradient wordmark, copyright.
No newsletter form, no Privacy/Terms links (pages do not exist), no social links until approved ones are added to `lib/site.ts`.

**Integrations**: tiles show example platform names as plain text with a disclaimer; no logos, no implied partnership.

## 8. Open items / placeholders (owner to supply)

- `lib/site.ts`: `contactEmail` is the placeholder `hello@your-domain.com`; `bookingUrl` empty (CTAs fall back to `#contact`);
  `socials` empty; fallback `url`.
- Approved red/white logo file to replace the text wordmark.
- Real imagery for Final CTA / any future sections.
- Production domain, then Vercel deployment (not done).
- Optional: re-enlarge Services feature tags (12-13px) and Workflow Lab step buttons if wanted; they were left unchanged in the +2px pass.

## 9. Decision log (chronological)

1. Built a 13-section purple/cyan landing page from the brand brief; polished, spacing/container work, Vercel readiness (Original).
2. Split into two versions: Original (kept exactly) and Cinematic (black/red, VR hero with giant wordmark).
3. Cinematic V2: new section order, Inter-only, honest content, four service cards, Integrations disclaimer, no fake blog dates.
4. Gutters moved 100 -> 140 -> 160 -> **180px** at >=1440.
5. Hero refinement: wordmark ~100px below nav, character centred in front, clamp-based scaling, no clipping.
6. Services -> asymmetric bento; hero layering fix; footer redesign with oversized wordmark and "Clear. Precise. Automated."
7. Removed Results and Blog; FAQ redesigned (centred); hero extended ~100px; nav height 72 -> 80px; halo around hair removed
   (asset-level cleanup, later replaced entirely by the v2 cutout).
8. Services spacing fix (28px visual->heading gap, taller cards).
9. New hero character (v2 cutout).
10. Typography pass: +2px supporting text, +4px footer text.
11. Repository created from the local folders; `main` = Cinematic, `original-version-backup` = Original.

## 10. Working gotchas

- Windows: `NEXORA-AI` and `nexora-ai` collide (case-insensitive); keep repo/worktree folder names distinct.
- Windows long paths: `git config core.longpaths true`.
- Do not write `package.json` with a BOM (PowerShell `Set-Content -Encoding utf8` does) — Next fails to parse it.
- Dev mode: first cold load starts entrance animations late; wait ~8s before measuring. `html{scroll-behavior:smooth}` can
  interfere with scripted scrolling in tests (set it to `auto`), and `Reveal` needs progressive scrolling to trigger.
- Tailwind v4 utilities are layered, so unlayered CSS beats them; `.display` lives in `@layer components`.
- Only stop dev servers you started, by PID/port; never kill all `node` processes.
- Stale `.next` can break dev after a build; delete it and restart.

## 11. How the owner likes to work

- Precise, scoped briefs; expects exactly what was asked, no redesign beyond it.
- Wants honest verification (rendered pages actually inspected, real build output) and a concise final report listing
  files changed, tests run and anything not verified.
- Premium cinematic look, strong typography, no clutter, no fake claims.

## 12. Continue from anywhere

```bash
git clone https://github.com/kamranxafar/nexore-Ai.git nexora-ai-cinematic
cd nexora-ai-cinematic && npm install && npm run dev -- -p 3001
git worktree add ../nexora-ai-original original-version-backup   # optional: run the Original too
```

After finishing work: update this file's decision log and open items, then commit and push to `main`.
