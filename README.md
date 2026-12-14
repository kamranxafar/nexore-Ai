# NEXORA AI — Landing Page

Frontend-only, statically rendered single-page site. Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion for React · Lucide.
No backend, database, API keys or environment variables.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm start
```

## Before you deploy — edit `lib/site.ts`

- `contactEmail`: every "Book a Strategy Call" email CTA opens a `mailto:` to this address (placeholder: `hello@your-domain.com`).
- `url`: your public domain, used for metadata only (canonical, Open Graph, sitemap, robots). On Vercel it resolves to the production domain automatically; set the fallback to your custom domain once you have one.

Also replace the example client marks in `components/sections/Trust.tsx` with real clients (or remove that strip), and add real phone, address and social links to `components/sections/Footer.tsx` if you want them shown.

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel choose **Add New → Project**, import the repository.
3. Framework preset is detected as **Next.js**; leave the defaults (build `npm run build`). No environment variables needed.
4. Click **Deploy**. Add your custom domain under Project → Settings → Domains.

(CLI alternative: `npx vercel` then `npx vercel --prod`.)

## Structure

```
app/            layout (fonts, SEO metadata), page composition, globals.css (design tokens),
                icon.png, opengraph-image.png, twitter-image.png, robots.ts, sitemap.ts
components/ui/  Logo, Button, Reveal, SectionHeading, SpotlightCard
components/sections/  Nav, Hero, Trust, ProblemSolution, Services, WorkflowDemo,
                      Industries, Process, Results, About, FAQ, FinalCTA, Footer
lib/            site config, FAQ content
public/brand/   official logo (unmodified)
```

## Content notes

- The official logo file is used as supplied (cropped with CSS only).
- Trust marks, demo leads, charts and results are clearly labelled illustrative/sample data.
- The workflow demo is a front-end simulation; nothing is sent anywhere.
