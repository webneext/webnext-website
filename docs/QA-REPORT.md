# Quality assurance report

Tested on the production build (`npm run build` → `vite preview`) with Chromium via Playwright, plus Lighthouse. Date of last run: 3 December 2026.

## Summary

| Area | Result |
| --- | --- |
| TypeScript (`strict`, `noUncheckedIndexedAccess`) | 0 errors; 0 uses of `any` |
| Production build | Passes |
| Routes tested | 18 (all pages, 5 service pages, 4 project pages, 404, 2 invalid slugs) |
| Interaction checks | 30+ automated checks, 0 failures |
| Console errors and warnings | 0 across every page and viewport |
| Failed network requests | 0 |
| Horizontal overflow | None at 320, 390, 768, 1024, 1440 px |
| Dependency audit (`npm audit --omit=dev`) | 0 vulnerabilities |
| Runtime dependencies | 6 (react, react-dom, react-router-dom, framer-motion, lucide-react, Geist font) |

## Lighthouse (home page, production build, desktop profile, two runs)

| Category | Run 1 | Run 2 |
| --- | --- | --- |
| Performance | 95 | 96 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

LCP 1.9–2.0 s, CLS 0, TBT 210–230 ms. Performance varies between runs and between machines.
Main JavaScript is 428 kB (140 kB gzip); other routes load on demand. The biggest remaining cost is React plus
Framer Motion. Further gains would come from pre-rendering.

## What was verified

**Navigation and routing**
- All 21 internal links on the home page resolve to real pages.
- Each page has exactly one `h1` and a unique `<title>`.
- Unknown paths, unknown service slugs and unknown project slugs show the 404 page.
- Mobile menu: opens, closes with Escape, closes after navigating, locks body scroll, traps Tab focus, returns focus to its button.

**Services tabs**
- Five tabs with correct ARIA roles. Arrow keys, Home and End move selection. Click selects. Panel content updates.

**Contact form**
- Empty submit shows an error summary, which receives focus; each message links to its field.
- Invalid email, short description and missing selections show specific inline errors with `aria-invalid` and `aria-describedby`.
- `?service=ai-automation` pre-selects the service; unknown values are ignored.
- With no backend configured the form shows **"Your inquiry has not been sent"** and never a success message. The visitor's input is kept, and they can copy it.
- Success state only appears on an HTTP 2xx from a configured endpoint.
- Loading state disables the button and sets `aria-busy`.
- Honeypot and time-to-submit signals are in place. CAPTCHA is planned (hook documented).

**Accessibility**
- Skip link, landmarks, visible focus outline on all 14 tab stops sampled, labelled form controls, new-tab links announced, `aria-current` in breadcrumbs.
- `prefers-reduced-motion` disables entrance and scroll-linked motion; hero artwork is fully visible immediately.
- Colour contrast: Lighthouse reports no failures.

**Content integrity (the brief's "no fabrication" rules)**
- No client logos, statistics, project counts, years of experience, revenue or testimonials anywhere.
- Founders show "Founder 1/2/3", "Role to be confirmed" and a labelled photo placeholder.
- Projects show only the facts supplied (name, type, one-line description). "Case study in preparation" is stated openly, with no invented problem, approach or results.
- Project artwork is labelled as an illustration, not a screenshot.
- Contact details, socials and testimonials are hidden until verified data is added.

## Issues found and fixed during testing

1. Hero artwork: on narrow screens the "brief" card covered the schedule heading. Layout adjusted.
2. Booking illustration: weekday labels misaligned with columns. Corrected.
3. Final CTA headline wrapped to three lines on desktop. Widened.
4. Two internal links used plain anchors (full page reload). Converted to router links.
5. Bundle size: switched to lazy Framer Motion components, 478 kB → 428 kB, performance 90 → 95+.
6. TypeScript 6 rejected `baseUrl`. Config updated.

## Known limitations (please read)

1. **Inquiry form has no backend.** It cannot deliver messages until `VITE_INQUIRY_ENDPOINT` points to a real service. Contract and security checklist: `docs/BACKEND.md`.
2. **Client-side rendering.** Per-page meta tags are set by JavaScript. Search engines that render JS read them; **social link-preview bots generally do not**, so shared deep links will preview the homepage. Unknown URLs return HTTP 200 with the 404 page, not a real 404 status. Fix: pre-render or move to an SSG/SSR framework.
3. **Content gaps** the team must supply: founder details and photos, project facts and real screenshots, verified contact details and social links, approved testimonials.
4. **Legal pages are drafts** written to describe the site's current behaviour. They need review by a qualified lawyer before launch.
5. **Fonts:** Geist is self-hosted (all weights in one variable file per script). Non-Latin subsets load only when needed.
6. **Not tested:** real devices (iOS Safari, Android browsers), screen readers (NVDA, VoiceOver) and browsers other than Chromium. Run these before launch.
7. **Budget bands** in the form are suggested INR/USD ranges. Adjust `src/data/inquiryOptions.ts` to match your pricing.
8. Open Graph image (`public/og-image.png`) is a simple generated wordmark card. Replace with designed artwork if desired.
