# mecoinnova.com

Marketing site for Meco Innova Ltd (Lusaka). React 19 + Vite + Tailwind v4, TypeScript, prerendered to static HTML per route.

## Commands

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check, client build, SSR build, prerender every route
npm run preview    # serve dist/ (note: vite preview falls back to / for unknown paths; real hosts serve /route/index.html)
npm run assets     # regenerate favicon, OG image, WhatsApp QR and missing placeholders into public/
npm run lint
```

## Environment

Copy `.env.example` to `.env` and set:

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_ENDPOINT` | Optional. Where the contact form posts; defaults to `/api/lead.php` (see below). |

## Editing content

All copy lives in typed files under `src/content/` — edit there, not in components:

- `site.ts` — company details; the three products (`ZED_CRM`, `MSIKA`, `APHUNZI`) with their URLs, trial length, Msika's WhatsApp number, logo files and Aphunzi's features; WhatsApp links; payment methods; recognition line. Open questions are marked `TODO(owner)`.
- `home.ts` — hero, "What we make", "why us", CTA bands (company, services, zed, msika, aphunzi)
- `products.ts` — Zed CRM features and screenshots; Msika and Aphunzi page copy; `/products` intro; one-line product descriptions
- `pricing.ts` — Zed CRM Starter / Growth / Pro. The "from K…" price on the home page, `/products` and meta descriptions is read from the first plan
- `contact.ts` — "What do you need?" options and `?need=` presets. Must match `PIPELINES`/`TITLE_PREFIX` in `public/api/lead.php`; the build fails if they don't (`scripts/check-lead-options.mjs`)
- `faq.ts` (Zed CRM and Msika), `services.ts`, `work.ts`, `team.ts`, `nav.ts`
- `seo.ts` — per-route `<title>` and meta description (also drives `sitemap.xml`)

### Brands

Meco Innova is the company; Zed CRM, Msika and Aphunzi each have their own colour and logo and carry "by Meco Innova". `src/lib/brand.ts` maps each brand (`meco | zed | msika | aphunzi`) to its classes; the product colours are CSS variables in `src/index.css` (`.btn-*`, `.edge-*`, `.*-scope`). A product colour never appears in company sections, and the Meco gradient never appears inside a product section. Logo files live in `public/brand/<product>/`; Msika uses an on-dark copy of its horizontal logo (ink wordmark recoloured to Msika cream). Aphunzi's wordmark uses self-hosted Nunito 800 (`public/fonts/nunito-latin-800.woff2`).

## How it fits together

- **Prerendering** — `scripts/prerender.mjs` renders each route from `src/entry-server.tsx` into `dist/<route>/index.html` (+ `<route>.html`), injects per-route meta, Open Graph/Twitter tags and JSON-LD (Organization, LocalBusiness, SoftwareApplication), inlines the CSS, and writes `sitemap.xml`, `robots.txt` and `404.html`.
- **Hydration** — the app bundle starts after first paint and hydrates in a transition; each page section is its own Suspense boundary so hydration is split into small tasks.
- **3D hero** — `src/components/three/`. A static SVG poster renders first; the React Three Fiber scene is lazy-loaded after the page is idle, only on capable devices (more than 4 cores, no Save-Data, not 2G/3G, no reduced motion, WebGL available), and pauses when off-screen. Add `?3d=1` / `?3d=0` to any URL to force the scene or the poster for testing.
- **Motion** — Framer Motion (`LazyMotion` + `m`) for scroll reveals, `MotionConfig reducedMotion="user"`; Lenis smooth scroll on mouse/trackpad devices only.

## Hosting (cPanel)

The site is static: `dist/` is everything. `public/.htaccess` (copied into `dist/` on build) handles clean URLs, the 404 page, old-URL redirects, HTTPS, caching and compression on Apache.

Deploys use cPanel **Git™ Version Control** with `.cpanel.yml`, which copies `dist/` into `~/public_html`. cPanel can't run the build, so `dist/` is committed:

1. `npm run build`
2. Commit (including `dist/`) and push to the repo cPanel tracks.
3. cPanel → Git Version Control → Manage → **Pull or Deploy** → *Update from Remote*, then *Deploy HEAD Commit*.

## Contact form → Zed CRM leads

The contact form posts to `public/api/lead.php` (copied to `dist/api/` on build), which forwards each enquiry to Meco Innova's own Zed CRM web form at `mecoinnovaltd.zedcrms.com/web-forms/forms/1`. Zed CRM then creates a contact and a lead.

- **Fields:** name, email and phone go on the contact. The lead title reads like `Website: Jane Phiri (Acme Ltd)` and the description holds the message, business, request type, phone and email.
- **Pipelines:** the "What do you need?" choice picks the pipeline (`PIPELINES` in `lead.php`): Zed CRM → Zedcrms Tenants, website/email → Websites, custom software/IT → Information system, anything else → Default Pipeline.
- **Spam:** honeypot field, same-origin check, server-side validation, and at most 5 valid submissions per visitor per 10 minutes.
- **Zed CRM web form:** must keep Name, Emails, Contact Numbers, Pipeline, Title and Description. Zed CRM silently drops any field that isn't on the form.
- **Requirements:** PHP 7.4+ with curl and mbstring (standard on cPanel). `vite dev` can't run PHP, so the form only sends from the built site on the host.
- **CSRF:** Zed CRM (Krayin) refuses a bare POST to the web form with 419, so the script loads the form's public page first (`ZED_FORM_PAGE_URL_DEFAULT` in `lead.php`) and sends its `XSRF-TOKEN` back. If the web form's public link changes, update that constant.
- **Failures** are written to the PHP error log as `[mecoinnova lead] Zed CRM returned …`.
