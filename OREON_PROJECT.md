# OREON 2.0 — Project Memory

> Compact context for every future session. Deep documentation lives in the Obsidian vault: `D:\obsidian projects\obsidian projects\OREON 2.0`.

## 1. Goal

Build a commercially convincing, visually exceptional website for **OREON** — a premium energy drink house with five flavors. The site must work as a portfolio case at Awwwards level and as a real sales channel.

## 2. Concept

**The Ore Index.** The site is an archive of five specimens, not a product grid. Each flavor has an index I–V, a formula, a chromatic signature and an editorial chapter.

**A house of current.** Positioning: an energy house, not an energy drink. Character: nocturnal, precise, sensual, quietly rebellious, literary. No neon, no gym aesthetics, no exclamation marks.

**Two states.** `Archive` — bone paper, ink, hairlines, editorial reading. `Stage` — obsidian, metal, macro photography, one flavor accent. The site alternates between them.

**Reference policy.** The client's full-page reference is the current visual benchmark for the public homepage: bold italic display typography, lime/accent pill CTAs with arrows, dark product stages and a five-can flavor band. Its composition is adopted; its assets and copy are not copied wholesale. The OREON Archive/Stage system, silver base and flavor data remain the source of truth.

**Locked public UI rules (2026-11-26).**
- Display typography on public pages: **Inter Variable, 800–900 italic**, tight tracking. Do not reintroduce the serif display for public headings.
- All public CTAs: **pill buttons** — 999px radius, UI 700 uppercase, accent fill or accent outline, arrow, soft accent glow on hover. Use `Button` / `ButtonLink`; no square or mono CTA buttons.
- Keep the reference's hero composition and the five-can **FLAVORS** stage; extend the page without rewriting approved sections.

## 3. Stack

**Installed**

- React 19 + React DOM 19
- Vite 7
- TypeScript 5.9 (strict)
- React Router 7 — framework mode, SSR + prerender of `/`, `/en`, `/foundation`, `/en/foundation`
- CSS: Cascade Layers, custom properties, CSS Modules
- Fonts via Fontsource: Instrument Serif, Inter Variable, JetBrains Mono Variable
- GSAP 3 + ScrollTrigger, Lenis — motion layer
- No CSS framework, no state library, no Three.js
- GitHub Pages static deployment via `.github/workflows/deploy.yml`

**Planned, not installed**

- Shopify Storefront API — commerce
- Sanity or equivalent — content adapter
- Vitest, Playwright, axe, Lighthouse CI

## 4. Architecture

Layers, top to bottom:

```
routes → pages → sections → patterns → primitives
                         ↑
features (flavor, commerce, motion, sound, cursor)
                         ↑
content (pure data) + lib (adapters)
```

Rules:

- Routes are thin: loader, meta, error boundary only.
- Pages compose sections; no fetching, no animation logic.
- Sections receive data via props; they never import a flavor file or a media path.
- Features own state and integrations; components stay presentational.
- Content is pure TypeScript data; no React imports.
- One template for all five flavors. Adding a sixth flavor must require data + CSS theme + assets only.
- UI copy goes through `app/i18n`; no hardcoded English in sections.

**Motion system**

- `features/motion/MotionProvider` — Lenis on desktop, GSAP defaults, ScrollTrigger refresh.
- `useSectionMotion` — scoped `gsap.context`, cleanup on unmount.
- `useFlavorMotion` — backdrop crossfade, panel and note stagger.
- `useScrollReveal` — ScrollTrigger reveals, used on Foundation sections.
- `useMagnetic` — desktop-only magnetic CTA.
- `usePointerParallax` — subtle product drift, fine pointer only.
- `PageTransition` — overlay wipe on route change.
- Hero CSS keyframes removed; GSAP owns entrance/flavor motion, CSS owns hover/color.
- All hooks honour `prefers-reduced-motion`.

**Language system**

- RU at `/` (default), EN at `/en`; `/ru` and `/ru/*` redirect to the Russian paths (`/`), so Russian is also addressable explicitly. Foundation at `/foundation` and `/en/foundation`.
- `LocaleProvider` derives locale from the URL and defaults to Russian; `<html lang>` follows it.
- `useDictionary()` returns the active dictionary; `LanguageSwitch` preserves the path.
- Flavor names stay English brand names; notes, character, tagline and story are localized in `content/flavors/localized.ts`.
- Route `meta` is localized and SEO-complete: title/description, canonical, Open Graph/Twitter, hreflang (RU/EN/x-default), JSON-LD and robots. `/`, `/foundation`, `/en`, `/en/foundation` are prerendered; `/sitemap.xml` and `/robots.txt` are server routes plus static files generated at build. Set `VITE_SITE_URL` in production so canonical, hreflang, OG and sitemap URLs are absolute.
- Deploy base: `VITE_BASE_PATH` feeds Vite `base` and React Router `basename`. `assetUrl()` prefixes app-authored assets, so `/` and `/OREON-2.0/` both work. GitHub Pages project-page prerender output is flattened in `postbuild`.

**Flavor system**

- `app/content/flavors/types.ts` — one `Flavor` contract.
- `app/content/flavors/*.ts` — five records.
- `app/content/flavors/index.ts` — ordered registry, `getFlavor`, `getNextFlavor`.
- `app/content/flavors/localized.ts` — RU notes, character, tagline, story.
- `app/content/media/flavors.ts` — responsive backdrop map; replace images here or by file name.
- `app/styles/themes.css` — `[data-flavor]` accent tokens.
- `HeroSection` is the single presentation component; no per-flavor variants.

**Current entry points**

- `app/root.tsx` — HTML shell, request origin loader, locale provider, icons/manifest, global CSS.
- `app/entry.client.tsx` / `app/entry.server.tsx` — hydration and SSR.
- `app/routes.ts` — RU default tree, EN `/en` tree and shared route wrappers.
- `react-router.config.ts` — `ssr: true`, prerender `/`, `/foundation`, `/en`, `/en/foundation`.

## 5. Files

```
oreon/
├── app/
│   ├── root.tsx
│   ├── entry.client.tsx
│   ├── entry.server.tsx
│   ├── routes.ts
│   ├── routes/
│   │   ├── home.tsx
│   │   ├── foundation.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap[.]xml.ts
│   │   ├── robots[.]txt.ts
│   │   ├── en-layout.tsx
│   │   └── en-home.tsx / en-foundation.tsx / en-not-found.tsx
│   ├── pages/
│   │   ├── HomePage/
│   │   ├── FoundationPage/
│   │   └── NotFoundPage/
│   ├── components/
│   │   ├── layout/RootLayout/
│   │   ├── primitives/
│   │   │   ├── Button/           Button + ButtonLink
│   │   │   ├── Container/
│   │   │   ├── Divider/
│   │   │   ├── Grid/             Grid + GridItem
│   │   │   ├── Rule/
│   │   │   ├── Text/
│   │   │   ├── VisuallyHidden/
│   │   │   └── Wordmark/
│   │   └── patterns/LanguageSwitch/
│   ├── content/
│   │   ├── flavors/           five records + registry + RU copy
│   │   ├── media/             (empty — media manifest next)
│   │   └── site.ts
│   ├── features/              (empty — motion/commerce next)
│   ├── i18n/                  dictionaries, provider, path helpers
│   ├── lib/cn.ts
│   ├── lib/assetUrl.ts        base-path-aware asset helper
│   ├── lib/seo.ts             meta, canonical/hreflang, JSON-LD
│   ├── sections/hero/        HeroSection + responsive composition
│   ├── sections/flavors/     five-can stage + selected detail
│   ├── sections/effect/      full-bleed athlete + interactive benefits
│   ├── sections/newsletter/  newsletter panel + form states
│   └── styles/
│       ├── fonts.css
│       ├── tokens.css
│       ├── themes.css
│       ├── reset.css
│       ├── base.css
│       └── global.css
├── assets/source/flavors/     five source images + 8K masters (upscaled)
├── assets/source/effect/     athlete reference + clean plate
├── assets/source/science/    B&W can scene reference
├── assets/source/science-behind/ lab reference plate
├── assets/source/newsletter/ rocks/splash reference from the client
├── public/
│   ├── media/flavors/         responsive 1280/1920/2560 WebP
│   ├── media/effect/          athlete plate 1440/1920/2560 WebP (wide reframe)
│   ├── media/science/         can scene 1024 WebP
│   ├── media/science-behind/  lab plate 1280/1920 WebP
│   ├── media/newsletter/      splash 1280/1920 WebP
│   ├── og/og-oreon.jpg        1200×630 social card
│   ├── brand/                 mark SVG + 180px touch icon
│   ├── 404.html               branded GitHub Pages fallback
│   ├── .nojekyll
│   ├── favicon.svg
│   └── site.webmanifest
├── scripts/
│   ├── base-path.ts           VITE_BASE_PATH → Vite base / Router basename
│   └── generate-seo.mjs       flatten prerender + static sitemap/robots
├── .github/workflows/deploy.yml
├── README.md
├── preview/                   reference only, ignored by app and git
├── react-router.config.ts
├── vite.config.ts
├── tsconfig.json
├── package.json
└── OREON_PROJECT.md
```

Current homepage sections: `hero`, `flavors`, `effect`, `science`, `science-behind`, `newsletter`; `SiteFooter` is rendered by `RootLayout` outside `<main>`. Shared flavor state lives in `features/flavor`. The newsletter form is backed by `features/newsletter` and the optional `VITE_NEWSLETTER_ENDPOINT`.

## 6. Development rules

1. **Approved sections are the baseline.** The homepage is implemented; do not rewrite Hero, Flavors or the existing sections without a specific request. Extend the current composition.
2. **No hardcoded colour, spacing or duration in components.** Use semantic tokens.
3. **No direct media paths.** Future assets resolve through a typed media manifest and `mediaId`.
4. **No per-flavor components.** One contract, one template, five records.
5. **No random dependencies.** Every addition is justified against the technical plan.
6. **Animations will be scoped.** Each section owns a `gsap.context`, and cleanup runs on unmount. No global selectors, no `opacity: 0` in SSR HTML.
7. **Accessibility is part of done.** Keyboard, focus, contrast, reduced motion.
8. **The old OREON project is not used.** No files, styles or architecture from it.
9. **Public typography is bold sans.** Inter 800/900 italic for headings and wordmarks; Inter 400 for body; JetBrains Mono for technical labels. All small labels — eyebrows, meta, nav, badges, rail, panel labels, statuses — use 700 (`--weight-label`); body and descriptions stay 400. The serif remains only in the archived Foundation specimen, not on public pages.
10. **Public CTAs are pill buttons.** Use the shared Button/ButtonLink styles everywhere; keep the arrow and the soft accent glow. Do not create one-off square button styles.
11. **Flavor state is shared.** `FlavorProvider` is the single active-flavor source for Hero and Flavors. New flavor UI must consume `useFlavor`, not local copies.

## 7. Status

**Current public homepage (2026-11-26)**

Order: **Hero → Flavors → Oreon Effect → Science → Science Behind → Newsletter → Footer**.

Deploy target: **GitHub Pages project page** — `https://Oreon76.github.io/OREON-2.0/`. Repo `Oreon76/OREON-2.0`; workflow deploys `build/client` on every push to `main`. Base path `/OREON-2.0/`; custom domain/user site supported by `actions/configure-pages` without code changes (set Pages source + optional CNAME).

- Hero: reference refresh — badge, giant metallic OREON, lime slogan, description, `BUY NOW` / `WATCH THE FILM`, benefits, five-item nav, compact flavor panel.
- Flavors: five-can stage with active-can expansion, selected detail bar, arrows, active indicator; mobile switches to a large active plate + five selectors.
- Oreon Effect: full-bleed B&W athlete plate; `FUEL YOUR POTENTIAL` over the left scrim; four interactive benefit rows over the right; no image card/frame; mobile keeps the full-bleed image with copy on top and benefits at the bottom. The clean athlete plate is derived from `references/референсы/потенциал.jpg` with the baked typography removed; the live title is HTML. The live plate is the wide reframe: subject ≈21% smaller, side stage-black + edge dissolve, cleaned/sharpened, 1440/1920/2560 srcSet. The Russian headline uses a locale-specific scale (`5.8vw/5.8rem`, mobile `11vw/4.6rem`) so `ПОТЕНЦИАЛ` stays inside the copy column and clear of the athlete; the multi-line heading has a full `aria-label`.
- Science: cinematic full-bleed product scene after the Effect. One huge can plate is screen-blended over a near-black stage with a lime backlight; no card, frame or max-width on the scene. Copy sits left, three translucent composition panels right (Caffeine / Taurine / B-Vitamins), all over the scene. Can scale is 143% of the stage on desktop (≈13% smaller than the first pass). Values are honest placeholders (`TBC` / `—`, “amount/composition to confirm”) until the client supplies the formulation. Below 1440 the scene leads, then copy and a three-up panel row; below 600 it is a 62 svh scene, stacked copy and one-column panels. Fixed lime stage independent of the active flavor.
- Science Behind: full-bleed sticky OREON lab scene from the client reference, immediately after Science. Intro (`BEHIND THE FORMULA` / `THE SCIENCE BEHIND OREON.` / concept lead); four-stage alternating timeline (Idea, Research, Development, Result) with giant outlined numbers, thin line and lime nodes; can result fragment; final `FROM AN IDEA TO AN IDENTITY.` / `OREON. ENERGY WITH AN EDGE.`. A small “concept narrative, not a lab report” note keeps the story honest. RU/EN, sticky lab on all breakpoints; the old Science CTA now leads into this story.
- Newsletter: last homepage section before the global footer. Wide dark panel with the reference splash on the left, thin lime border/glow, `STAY IN THE LOOP` / description / email form with envelope icon and lime pill. Client validation, focus/hover transitions, loading, success, server-error and honest `unconfigured` states. Without `VITE_NEWSLETTER_ENDPOINT` it never fakes a subscription; `/en` keeps the exact English copy, RU is localized.
- Typography: bold Inter display and pill CTA system applied across public sections, footer and 404; all micro-labels (eyebrows, meta, nav, badges, rail, panel labels, statuses) are 700 via `--weight-label`, while body copy stays 400.
- SEO: localized titles and descriptions with product/format keywords; one descriptive H1 (`OREON — энергетик с характером` / `OREON — an energy drink with an edge`); canonical, hreflang RU/EN/x-default, Open Graph/Twitter card, Organization/WebSite/WebPage JSON-LD, `/sitemap.xml`, `/robots.txt`, favicon/touch icon/manifest and `noindex` 404.
- Flavor theming: the active flavor now drives every accent across Hero, Flavors, Effect, Science, Science Behind, Newsletter and the footer — buttons, labels, borders, glows, dots and accent text. `FlavorProvider` lives in `RootLayout` so the footer inherits the same state; Foundation specimens keep their own fixed flavor swatches.
- Shared `FlavorProvider`: one active flavor drives Hero and Flavors.
- `#flavors` now belongs to the Flavors stage; the hero rail uses `#flavor-rail`.

**Done**

- Clean React + Vite + TypeScript project.
- React Router 7 framework mode, SSR and prerender.
- Full visual identity: black / graphite / silver palette, Archive/Stage themes, four accent tokens per flavor.
- Type system: display 0–3, H1–H4, quote, body, small, caption, legal, meta, eyebrow, index, price, label.
- Grid and spacing: 12-column `Grid`/`GridItem`, 4 pt spacing scale, content measures.
- Components: Button (+Link), Container, Divider, Grid, Rule, Text, VisuallyHidden, Wordmark.
- Button variants: primary, secondary, ghost, link, accent; sizes sm/md/lg; hover, focus, active, disabled, loading.
- Five-flavor typed registry.
- Foundation specimen route and 404.
- Minimal navigation: Product, Flavors, About, FAQ, RU/EN, Buy Now. Product and Flavors both point to the Flavors stage; About goes to the footer; Science/FAQ remain visual placeholders; Buy Now opens the Flavors stage.
- Removed the legacy editorial sections Philosophy, Product, Ingredients, Story and Statement. The live homepage is Hero → Flavors → Effect → Science → Newsletter → Footer. Links that referenced the removed sections were rewired (Hero Product/Buy → Flavors, About → footer, Watch Film → Effect; Effect CTA → Science; Science CTA → Newsletter; footer links cleaned). Copies are in the Obsidian `_archive/removed-sections-2026-11-26` folder for rollback.
- Five-flavor presentation system inside the hero: one component, one data contract, five campaign backdrops.
- Giant OREON wordmark, full-bleed product, asymmetric overlay, flavor index rail and scroll indicator.
- Flavor switch crossfades only the main background, changes accent, panel copy and animated ingredient notes; layout stays fixed.
- Responsive WebP 1280/1920/2560 from Real-ESRGAN 4x masters; 8K AI-upscaled masters (7680×4320) in `assets/source/flavors/8k`.
- Replace files + `content/media/flavors.ts` without touching the component.
- Old single campaign image, cropped product plate, giant wordmark and scroll cue removed.
- Russian is the default language at `/`; English lives at `/en`. `/ru` is an alias that redirects to `/`; localized hero, Foundation, 404, meta and flavor copy. Russian is the primary locale and `/` is the canonical RU URL.
- RU copy proofread: `просто энергетик`, `Узнать о науке`, `Витамины группы B`, `Одна форма объёмом 330 мл`, `шумный бренд`, `делает ночные часы яснее`; nav `Вопросы`, scroll `Листайте`. RU Effect headline scaled to fit; EN unchanged.
- Unified GSAP motion: hero entrance, heading reveal, product drift, flavor crossfade, ingredient stagger, scroll reveals, magnetic CTA, route wipe.
- Science scene asset: `references/референсы/банка.jpg` → `assets/source/science/can-reference.jpg` → `public/media/science/can-1024.webp`; grayscale, screen-blended so the photo's black field disappears into the stage.
- Science Behind section: full-bleed sticky lab from the client reference (`references/референсы/hhbD…jpg` → `assets/source/science-behind/lab-reference.jpg` → `public/media/science-behind/lab-1280/1920.webp`); intro, four alternating story stages with giant outlined numbers, can result fragment, final phrase; concept-narrative note; RU/EN; responsive; old Science CTA now leads here.
- Effect plate reframe: `athlete-clean.jpg` → `athlete-clean-wide.jpg` (2560×1534, content 2012×1341, side stage-black + bottom dissolve, light NLM denoise, one restrained unsharp, fine grain) → `athlete-clean-wide-1440/1920/2560.webp`; the man is ≈21% smaller and closer to native pixel scale. The over-sharpened first pass was rejected and rebuilt; `?v=4` busts its cache. CSS grade is `contrast(1.0) brightness(0.88)`. Old `athlete-clean-1280/1920` kept for rollback.
- Newsletter: broad panel after Science, before the global footer, using the `камни` splash on the left; email validation, focus/hover states, loading, success, server-error and unconfigured states. `features/newsletter/subscribe.ts` posts `{ email, source }` to `VITE_NEWSLETTER_ENDPOINT`; no endpoint = no fake success. Exact EN copy and RU localization.
- SEO layer: `app/lib/seo.ts` builds canonical + hreflang + Open Graph/Twitter + JSON-LD from the request origin or `VITE_SITE_URL`; `/sitemap.xml` and `/robots.txt` are server routes; the 1200×630 `/og/og-oreon.jpg`, SVG mark, touch icon and web manifest are in `public/`; the old duplicate H1 was removed and the hero H1 now carries a descriptive suffix.
- Build, typecheck and production smoke test pass.
- Lighthouse EN and RU: best practices 100, SEO 100. Accessibility is 100 in clean runs; the existing decorative FLAVORS ghost can intermittently trigger a contrast warning (1.35), while the newsletter adds no contrast failures.

**Next**

1. Create the GitHub repo `Oreon76/OREON-2.0`, push `main`, set Pages source to GitHub Actions.
2. Deep flavor routes / chapters for the five signatures.
3. Commerce and Shopify adapter; Connect the `BUY NOW` actions.
4. Science, FAQ and About routes.
5. Video asset for `WATCH THE FILM`; sound layer.
6. Connect the newsletter adapter to a mailing provider (`VITE_NEWSLETTER_ENDPOINT`).
7. CMS/content adapter and final licensed assets.

**Not built**

- Flavor detail routes, commerce, CMS, video, sound, accounts, full Science/FAQ pages, newsletter backend/provider.

## 8. Commands

```bash
npm run dev        # React Router dev server
npm run typecheck  # route typegen + tsc
npm run build      # client + SSR + prerender + static sitemap/robots
npm run start      # serve production build
```

GitHub Pages project-page build:

```bash
VITE_BASE_PATH=/OREON-2.0/ \
VITE_SITE_URL=https://Oreon76.github.io/OREON-2.0 \
npm run build
```

`postbuild` flattens the basename directory and writes `build/client/robots.txt`, `sitemap.xml` and `.nojekyll`. The workflow `.github/workflows/deploy.yml` fills both env values from `actions/configure-pages`; set **Settings → Pages → Source: GitHub Actions**.

Production SEO: set `VITE_SITE_URL` to the **full public site URL including the base path** in the build environment. It powers absolute canonical, hreflang, Open Graph and sitemap URLs; without it the site falls back to request origin + base at runtime (server) or relative canonical paths in prerendered HTML. `VITE_NEWSLETTER_ENDPOINT` stays optional.

## 9. Verified

- `npm run dev` — HTTP 200 on `http://localhost:5173`, no console errors.
- `npm run typecheck` — passes.
- `npm run build` — passes; `/` prerendered to `build/client/index.html`.
- `npm run start` — HTTP 200, title `OREON — Foundation`, content rendered.
- Unknown routes return HTTP 404 with the specimen-not-found page.
- Science scene checked at 1920×1080, 1440×900, 768×1024 and 390×700 in the browser: full-bleed, can large and uncropped at the lid, no horizontal overflow, panels readable EN/RU, no image-card edges (screen blend + edge mask), no hard cut at the scene boundary.
- Effect wide plate checked at 1496×886 (real window) and 1920×848: subject ≈21% smaller, plate edges dissolve into the stage, no rectangle, `athlete-clean-wide-1920.webp?v=4` selected at 1×, 1440 selected on mobile, no overflow.
- Newsletter checked at 1496×886 (RU/EN) and 390×844: wide panel, splash left, lime edge, email field with envelope, lime pill; no horizontal overflow. Invalid email, focus, loading and unconfigured states were exercised; the success/server-error branches are wired to the optional endpoint.
- Science Behind checked at 1496×886 (RU/EN) and 390×844: sticky lab scene, intro title/lead, four alternating stages, can result, final phrase; no horizontal overflow. Old Science still precedes it and its CTA points to `#science-behind`.
- Lighthouse on `/` with Science Behind: accessibility 100, best practices 100, SEO 100.
- SEO checked on `/`, `/en`, `/foundation`, `/en/foundation`: one H1 per page, localized title/description, one canonical, OG/Twitter image and alt, Organization/WebSite/WebPage JSON-LD, `noindex` 404. With `VITE_SITE_URL` set, canonical/hreflang/OG/sitemap switch to absolute URLs; with it empty they degrade to relative paths instead of `localhost`. `/robots.txt` and `/sitemap.xml` return valid bodies; Lighthouse SEO 100 on RU and EN.
- Flavor theming checked across all five flavors: root, Effect, Science, Science Behind, Newsletter and footer compute the same active `--accent` (`#c9ff3d`, `#8b5cf6`, `#ffa51f`, `#c9cdd1`, `#ff8fa8`); hero buy, Effect CTA, Science dot, Science Behind tagline, Newsletter submit and footer buy all switch. No console errors; Foundation keeps its own swatches and no root flavor.
- GitHub Pages build checked with `VITE_BASE_PATH=/OREON-2.0/` and `VITE_SITE_URL=https://Oreon76.github.io/OREON-2.0`: prerendered output flattened to `build/client`; static server at `/OREON-2.0/` returns 200 for `/`, `/en`, `/foundation`, `/en/foundation`, assets, media and manifest; canonical/OG/sitemap use the full base URL; client navigation and flavor switching work with no console errors. `routeDiscovery: initial` removes the server-only `__manifest` request. Custom `404.html` included.
- Bold micro-labels checked at 1016×~900 on the live Hero, Flavors and Science: badge, nav, rail, flavor panel, detail labels/notes, eyebrow, benefit labels, science panel amount/note and status are 700; body/description remained 400; horizontal overflow 0.
- `/en` keeps the exact requested copy (`Stay in the loop`, `Get the latest news…`, `Your email`, `Subscribe`); RU is localized (`Будь в курсе`, `Твой email`, `Подписаться`).
- RU Effect headline at 1496: `font-size 85.9px`, h2 right edge equals the copy column (614.6px), no overlap with the athlete; `/ru` returns 302 to `/`, `/ru/foundation` to `/foundation`; `/` renders `lang="ru"`, `/en` remains 200.
- Lighthouse on `/` (RU): accessibility 100, best practices 100, SEO 100.
- Lighthouse on `/en` with Science: accessibility 100, best practices 100, SEO 100.
