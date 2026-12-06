# Webnext website

Corporate website for Webnext, a three-founder software development and digital solutions studio.

**Stack:** React 19, TypeScript (strict), Vite, Tailwind CSS v4, Framer Motion (lazy `m` components), React Router, Lucide icons, Geist variable font (self-hosted).

## Quick start

```bash
npm install
cp .env.example .env     # then edit values
npm run dev              # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run typecheck` | TypeScript check, no output files |
| `npm run build` | Generates `sitemap.xml` and `robots.txt`, type-checks, builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run seo` | Regenerates only `sitemap.xml` and `robots.txt` |

Requires Node 20 or newer.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | **Yes, before deploying** | Your real origin, no trailing slash. Used for canonical URLs, Open Graph, sitemap and robots. Defaults to `https://www.example.com`, and the build prints a warning when unset. |
| `VITE_INQUIRY_ENDPOINT` | For live inquiries | URL that accepts the inquiry `POST`. See [docs/BACKEND.md](docs/BACKEND.md). Empty = form validates but honestly reports that nothing was sent. |
| `VITE_TURNSTILE_SITE_KEY` | Optional | Public key for bot protection. The widget hook is in `src/lib/captcha.ts`. |

`VITE_*` values are compiled into public JavaScript. Never put secrets in them.

## What you must fill in before launch

The site deliberately shows **no unverified claims**. Anything missing is hidden or shown as "to be added".
All of it lives in `src/data/`:

| File | Add | Effect |
| --- | --- | --- |
| `site.ts` | `email`, `phone`, `location`, `socials` | Appear in footer, contact page, structured data. Empty = hidden. |
| `founders.ts` | Name, role, bio, skills, responsibilities, photo, LinkedIn, GitHub for each founder | Replaces "Founder 1/2/3" placeholders on home and About. |
| `projects.ts` | `engagement` (`client` or `internal`), `problem`, `approach`, `solution`, `outcome`, `technologies`, `features`, `screenshots`, `links`, `year` | Case-study sections and labels appear automatically for each field that has content. |
| `testimonials.ts` | Approved quotes (with `approvedOn` date) | The whole section stays hidden until one exists. |

Photos and screenshots go in `public/` (for example `public/founders/name.webp`,
`public/projects/beautisalon/dashboard.webp`). Use WebP or AVIF, supply `width` and `height`, and write meaningful `alt` text.

Also replace the draft **Privacy policy** and **Terms** text with lawyer-reviewed versions, and update `legalUpdated` in `site.ts`.

## Project structure

```
src/
  components/
    layout/      Header (mobile menu, focus trap), Footer, Layout (skip link, route focus)
    sections/    Homepage sections: Hero, Intro, Services, FeaturedWork, Why, Process, Founders, Testimonials, FinalCTA
    founders/    Portrait, links, text blocks shared by home and About
    contact/     InquiryForm
    legal/       LegalPage template
    ui/          Button, Container/Section, Wordmark, SectionHeading, PageHero, SocialIcon
    visuals/     Original SVG/markup artwork: hero, 5 service illustrations, 4 project schematics
  data/          Typed content (the only place facts live)
  lib/           seo.ts, inquiry.ts (validation + submit), captcha.ts, cn.ts
  pages/         Route components
  styles/        index.css: design tokens, type scale, base styles
scripts/         generate-seo.mjs
docs/            BACKEND.md, QA-REPORT.md
```

## Design system

Defined in `src/styles/index.css` under `@theme`.

- **Surfaces:** `ink-950` `#080B14` page, `ink-900` `#101625` raised, `ink-800`, `ink-700`
- **Accents:** violet `#8B5CF6`, sky `#38BDF8` (used sparingly)
- **Text:** white, `muted` `#A3ACC2`, `subtle` `#7F89A3`
- **Type:** Geist Variable. Scale classes `display-1/2/3`, `lead`, `prose-body`
- **Layout:** 1240px container, 12-column grid, asymmetric splits, generous vertical rhythm
- **Motion:** one orchestrated hero entrance and a scroll-linked process rail; everything else responds to user input. Fully disabled under `prefers-reduced-motion`.

## Routes

`/`, `/about`, `/services`, `/services/:slug`, `/projects`, `/projects/:slug`, `/contact`, `/privacy-policy`, `/terms`, plus a 404 for anything else.
Service and project slugs come from `src/data/`. Add an entry there and the page, sitemap URL and navigation all follow.

## Deployment

The build is static (`dist/`). Any static host works, but it **must serve `index.html` for unknown paths**
(single-page-app fallback) or direct links like `/about` will 404.

- **Netlify:** `public/_redirects` is already included. Build command `npm run build`, publish directory `dist`.
- **Vercel:** `vercel.json` is included (rewrites, cache headers, security headers). Framework preset: Vite.
- **Cloudflare Pages:** build `npm run build`, output `dist`. SPA fallback is automatic when no `404.html` exists.
- **Nginx:** `try_files $uri /index.html;`

Checklist:

1. Set `VITE_SITE_URL` (and `VITE_INQUIRY_ENDPOINT` once the backend exists) in the host's environment settings.
2. Fill in `src/data/` as described above.
3. Replace `public/og-image.png` if you want different share artwork (1200 × 630).
4. Deploy, then submit `https://your-domain/sitemap.xml` in Google Search Console.
5. Run a real test inquiry end to end once the backend is connected.

## Known limitations

- This is a client-rendered SPA. Per-page titles, descriptions and Open Graph tags are set by JavaScript. Google renders this, but **social-media link previews and some crawlers read only the static `index.html`**, so shared deep links show the homepage preview. For per-page previews and true HTTP 404 codes, move to pre-rendering (for example `vite-plugin-ssg` or a framework such as Next.js or Astro). Components are portable.
- The inquiry form cannot send anything until a backend exists. See [docs/BACKEND.md](docs/BACKEND.md).
- Project and service artwork is original schematic illustration, not client screenshots. Real screenshots replace it automatically when added to `projects.ts`.

See [docs/QA-REPORT.md](docs/QA-REPORT.md) for test results.
