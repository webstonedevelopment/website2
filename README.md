# Webstrakt

The marketing site for **Webstrakt**, an all-in-one marketing studio. Web
development, SEO and AI search, logo and brand design, and social media
management, all run by one small team. The promise: clients never touch a
dashboard.

Built with Next.js (App Router), TypeScript, Tailwind v4, Motion and GSAP.
Dark "Midnight Studio" theme with a single amber-gold accent.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## Pages

| Route       | What it is                                             |
| ----------- | ------------------------------------------------------ |
| `/`         | Home: hero, services, process, the studio, work, pricing, CTA |
| `/work`     | Filterable grid of projects                            |
| `/pricing`  | Three plans plus an FAQ                                |
| `/start`    | Multi-step "start a project" intake form              |

## Where to edit content

All copy and data live in `src/lib/`. You do not need to touch the components
to update the site.

| File                     | Edit this for...                                            |
| ------------------------ | ---------------------------------------------------------- |
| `src/lib/site.ts`        | Studio name, tagline, **contact email**, **social links**, nav |
| `src/lib/services.ts`    | The four service lines and what each includes              |
| `src/lib/process.ts`     | The "how we work" steps                                    |
| `src/lib/studio.ts`      | The "small focused team" stats and copy                   |
| `src/lib/projects.ts`    | **Sample work** (replace with real projects)              |
| `src/lib/pricing.ts`     | **Placeholder pricing**, currency, and the FAQ           |
| `src/lib/testimonials.ts`| **Sample testimonials** (replace with real client words) |

### Placeholders to fill before launch

These are clearly flagged with `TODO` or a `SAMPLE` / `PLACEHOLDER` comment:

- `site.url` (production domain), `site.email`, and `site.socials`
- Real numbers in `pricing.ts` (`currency`, setup and monthly amounts) and
  the studio stats in `studio.ts`
- Real projects in `projects.ts` and real testimonials in `testimonials.ts`

### Images

Project and section imagery currently uses [picsum.photos](https://picsum.photos)
seeded placeholders, treated to look art-directed. To use a real photo, set the
`image` field on a project to an absolute URL or a path in `/public`. New remote
image hosts must be added to `images.remotePatterns` in `next.config.ts`.

## The "Start a project" form

`POST /api/start` validates the submission (Zod), logs it, and best-effort
appends it to `.submissions/start.jsonl` (gitignored). To get email
notifications:

```bash
npm i resend
# set RESEND_API_KEY and START_NOTIFY_EMAIL in your environment
```

Then uncomment the Resend block in `src/app/api/start/route.ts`.

## Design system

Tokens live in `src/app/globals.css` under `@theme`:

- Surfaces: near-black `--color-bg` / `--color-surface` / `--color-card`
- Accent (locked, used everywhere): `--color-accent` amber-gold `#f5b544`
- Fonts: Bricolage Grotesque (display), Geist (body), Geist Mono (labels)
- Easing curves: `--ease-fluid`, `--ease-snap`, `--ease-drawer`

The site is a single dark theme by design. All motion respects
`prefers-reduced-motion`.

## Deploy

Deploys cleanly to [Vercel](https://vercel.com). Push the repo, import it, and
set any environment variables (production URL, optional Resend keys).
