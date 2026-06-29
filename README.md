# Webstrakt

Marketing-site for **Webstrakt**, an all-in-one marketing studio (web development, SEO and AI SEO, brand and logo design, social media management).

It is a **zero-build static site**: plain HTML, CSS and JavaScript. No framework, no build step, no `npm install`. Open the files in a browser or drop them on any static host.

---

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home (hub). Hero, services teaser, the "no dashboard" approach, scroll-driven process, stats, work teaser, pricing teaser, CTA. |
| `services.html` | Full services: web development (the core craft), what every build includes, plus SEO, brand and social. |
| `work.html` | Project grid. Currently **sample placeholders**. |
| `pricing.html` | Three plans plus an FAQ. Prices are **placeholders**. |
| `start.html` | Multi-step "tell us about your business" brief form. |
| `styles.css` | Whole design system. |
| `app.js` | All interactions (reveals, counters, tilt/spotlight, magnetic buttons, scroll-driven process, project covers, the form). |

Navigation is **hub + dedicated pages**: the home page teases each area and links to its own full page, so there is no awkward mid-page jump.

---

## Design decisions

- **Brief read:** all-in-one studio, white-glove ("you never see a dashboard"), confident but premium.
- **Theme:** one locked warm-dark theme (no second theme, no per-section inversion).
- **Accent:** one colour, terracotta `#e2613b`, plus tints/shades of itself. It is a single CSS variable (`--accent` in `styles.css`). Change that one line to re-skin the whole site.
- **Type:** Cabinet Grotesk (display) + Satoshi (body), via Fontshare. Deliberately not Inter.
- **Imagery:** custom, on-brand SVG graphics (no stock photos). Project covers are generated uniquely per project by `app.js`.
- **Motion:** showcase level, but every animation only touches `transform`/`opacity`, stays under ~300ms for UI, uses `ease-out`, and fully respects `prefers-reduced-motion`.

These follow the design-skill rules the build was checked against (see "Design linter" below).

---

## What to customise (placeholders)

Search the code for these. They are also marked with `PLACEHOLDER` comments.

1. **Pricing** (`pricing.html` and the teaser in `index.html`): amounts and the `€` currency are placeholders. Confirm them.
2. **Stats** (`index.html`, the `#stats` section): the numbers (`12`, `60+`) are placeholders. Update both the visible text and the `data-count` attribute.
3. **Projects** (`work.html`, teaser in `index.html`): the six projects are samples (tagged "Sample"). Replace the copy, and to use a real screenshot drop an `<img>` into the `.work-cover` div (it sits on top of the generated art) and remove `data-sample="true"`.
4. **Contact email:** `hello@webstrakt.com` appears in the footer and the form fallback. Replace with the real address.
5. **Social links:** footer social icons currently point to `#`. Add real URLs.
6. **Logo:** the mark is an inline SVG (a terracotta "W"). Swap it for a real logo file when you have one.
7. **Form delivery:** see below.

### The brief form

With no backend, submitting the form opens the visitor's email app with the brief pre-filled to `hello@webstrakt.com`. To collect briefs on a server instead (recommended for production), set `FORM_ENDPOINT` near the bottom of `app.js` to a [Formspree](https://formspree.io) (or similar) URL. The form will then POST the data as JSON and show a success message without opening an email client.

---

## Run it locally

Just open `index.html` in a browser. Internal links and the form work from `file://`.

For a closer-to-production check (clean URLs, correct MIME types), serve it:

```bash
npx serve .
# or use the bundled tiny server from the parent folder:
node ../.claude/static-server.js website2 4321   # then open http://localhost:4321
```

## Design linter

The site was checked with [`impeccable`](https://impeccable.style), an anti-pattern / "design-slop" detector:

```bash
npx impeccable detect .
```

All real findings were fixed (contrast now meets WCAG AA, no skipped heading levels, no layout-thrashing transitions). A handful of `cramped-padding` warnings remain: they are heuristic false-positives on full-bleed sections that inset their content through an inner max-width container, and on the editorial trio grid. The rendered spacing is generous. The single `numbered-section-markers` warning is the numbered "how it works" process, kept intentionally.

## Deploy (GitHub Pages)

Push to the repo, then in GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site is live at the Pages URL in a minute or two. Any other static host (Netlify, Cloudflare Pages, Vercel) works too: point it at this folder, no build command.

## Notes

- External resources loaded over CDN: Fontshare (fonts), Phosphor (icons), Simple Icons (the managed-stack logo strip). All free and public.
- No tracking or analytics is included. Add your own if you want it.
