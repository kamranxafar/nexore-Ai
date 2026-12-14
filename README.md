# NEXORA AI — Cinematic Landing Page

Premium single-page landing site for NEXORA AI, an AI automation agency for US startups and founders.
Black / red / white cinematic design. Frontend only: Next.js (App Router), React, TypeScript, Tailwind CSS v4,
Motion for React, Lucide. No backend, database, auth, APIs or environment variables. Vercel-ready.

> **Working on this from a new machine or a new AI session?** Read [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md) first.
> It holds the rules, design system, decisions and open items, so everyone starts on the same page.

## Branches

| Branch | What it is |
| --- | --- |
| `main` | Active **Cinematic** version (black/red/white). This is the site to deploy. |
| `original-version-backup` | Frozen **Original** version (purple/cyan). Preserved as-is; do not modify. |

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm start
```

## Work on both versions side by side (git worktrees)

```bash
git clone https://github.com/kamranxafar/nexore-Ai.git nexora-ai-cinematic
cd nexora-ai-cinematic                      # main = Cinematic
git worktree add ../nexora-ai-original original-version-backup
cd ../nexora-ai-original && npm install && npm run dev -- -p 3000
cd ../nexora-ai-cinematic && npm install && npm run dev -- -p 3001
```

## Before you deploy

Edit `lib/site.ts`: `contactEmail` (placeholder `hello@your-domain.com`), optional `bookingUrl`, optional `socials`, and the
fallback `url`. On Vercel: import the repo, framework preset Next.js, defaults, no env vars.

## Structure

```
app/                  layout (Inter font, SEO), page composition, globals.css (tokens, gutters), icons, robots, sitemap
components/sections/  Nav, Hero, About, HowItWorks, Services (+BentoArt), Integrations, WorkflowDemo, FAQ, FinalCTA, Footer
components/ui/        Button, Reveal, SectionHeading, Tag, Wordmark
lib/                  site config (site.ts), FAQ content (faqs.ts)
public/hero/          hero character cutout (nexora-character-v2.webp)
docs/                 PROJECT_CONTEXT.md — full project context and decision log
```
