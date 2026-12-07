# Implementation kickstart: C.L. Hibbard concept site

Source of truth: `BUILD-SPEC.md`. This file is the working plan.

## Installed versions (printed 7 Dec 2026)
next 16.5.0, react 19.3.1, react-dom 19.3.1, tailwindcss 4.3.3, typescript 5.9.3, lucide-react 1.88.0, @vercel/analytics 2.0.1, eslint 10.16.0, lighthouse 13.7.0, playwright 1.65.2, Node 22.23.5. Scaffolded with `create-next-app@latest` (Cache Components and Partial Prefetching on by default).

Upgrade notes read (`node_modules/next/dist/docs`): async `params`; `proxy` replaces `middleware`; ESLint CLI; `next/image` `preload` replaces `priority`, default `qualities: [75]`, `imageSizes` without 16; Cache Components keeps routes mounted with `<Activity>` (dialogs must reset on navigation); React `<ViewTransition>` for page transitions.

## Assets (all looked at)
- `public/images/raw/00-logo-logo-oval-sun-drop-snowflake.png` 482x340, the main logo.
- `public/images/raw/00-logo-2-logo-wordmark-swoosh.png` 354x115, reference for the wordmark only.
- `public/media/generated/gen-01..04` (Higgsfield, approved). Video 1280x720, 6.04 s, H.264. Stills 1344x752.
- Reference files (stock pipes, Google banner, badges) were read for colour only and are not in the repo.

## Plan
1. Tokens and fonts in `app/globals.css` `@theme`, `/palette` board, nav, hero, footer.
2. Heat / Water / Cool band, System Finder (`lib/systems.ts` with sources).
3. Proof, reviews, how it works, FAQ (native `<details>` accordion), final call band.
4. Service template from `lib/services.ts`, four service pages, `/services`.
5. Service Request (context provider in the layout, modal lazy loaded on first open, inline on `/contact`), sticky phone bar, `/contact`.
6. SEO: launch switch (`lib/site.ts`), headers in `next.config.ts`, metadata, JSON-LD, robots, sitemap, `llms.txt` route, OG image, icons, 404, live build guard, `SEO-LAUNCH.md`.
7. Lighthouse (production build), reviews, final checklist.

Rendering: server components by default. Client: hero video, System Finder, Service Request, mobile menu, back-to-top. Hero icons draw with CSS stroke animation (no JS). FAQ uses `<details name>` (no JS). No motion library needed: CSS covers both motion moments.

## Design tokens ("Enamel & Brass")
| Token | Hex | OKLCH |
|---|---|---|
| paper | #F5F1E8 | oklch(95.9% 0.013 86.8) |
| surface | #FFFDF8 | oklch(99.4% 0.007 88.6) |
| ink | #13213F | oklch(25.3% 0.060 263.8) |
| muted | #55607A | oklch(49.0% 0.044 266.9) |
| border | #DDD5C4 | oklch(87.5% 0.025 85.8) |
| navy | #0B1633 | oklch(20.9% 0.059 265.9) |
| aqua | #2EC1A7 | oklch(73.0% 0.125 177.5) |
| aqua-deep | #0E7C6B | oklch(52.6% 0.094 178.3) |
| brass | #E2A93B | oklch(77.0% 0.139 80.0) |
| success | #1E7A46 | oklch(51.4% 0.117 153.6) |
| error | #B3261E | oklch(50.1% 0.178 28.7) |

Scales 50 to 900 for aqua (base at 500), navy (base at 900), brass (base at 500).

Contrast, measured with the WCAG formula (`scratchpad/oklch.mjs`): the spec pairs all match (ink/paper 14.15, ink/surface 15.69, muted/paper 5.58, ink/aqua 7.06, aqua-deep/paper 4.53, paper/navy 15.83, aqua/navy 7.90, brass/navy 8.47, ink/brass 7.57, error/surface 6.43, success/surface 5.26). Extra pairs measured before use: muted/surface 6.18, aqua-deep/surface 5.02, navy-200 #CDD1D9 on navy 11.66, navy-300 #ABB1BF on navy 8.30, navy-300 on navy-800 7.05, paper on navy-800 13.43, aqua on navy-800 6.71, brass on navy-800 7.19, ink on aqua-100 13.58, ink on brass-100 13.37, error on paper 5.80.

Type: Newsreader (display, variable, opsz) and Public Sans (body). Steps (clamp between 375 and 1440 px): label 0.8125 to 0.875rem, body 1 to 1.0625rem, lead 1.125 to 1.375rem, h3 1.25 to 1.625rem, h2 1.75 to 2.75rem, h1 2.25 to 4.5rem, display 2.5 to 6rem.

Material: cards on `surface`, 1px `border`, radius 14px, inset top highlight white 60%, long shadow navy 6%. 8px grid; sections 112 to 128px desktop, 72px mobile.

## Media rules
Hero video re-encoded to MP4 (H.264) and WebM, no audio, under 2 MB each; plays once and holds; poster only under reduced motion; `preload="none"` on phones. Hero arch frame max 640px wide and never taller than 720 CSS px so the video is not upscaled at 1x. Stills contained at max 1344px or half width.

## Section 10 checklist (ticked in Phase 7)
- [x] Hero sells the job; icons draw once; video plays once and holds; 375px shows headline and Call button.
- [x] System Finder: correct sourced result on every path, mouse, touch, keyboard; buttons open the request pre-filled.
- [x] Service Request last step names the real action; success only after the tap; desktop copy and email.
- [x] Real proof inside the first two phone screens.
- [x] Every "Things only this business has" item present.
- [x] Zero em dashes, zero "--", zero stock, only the four `gen-` files, none in proof/reviews/about. Zero invented facts.
- [x] Every DRAFT commented; every placeholder labelled.
- [x] Two fonts, section 3 palette, motion in two places plus CSS polish.
- [x] Every nav link resolves; screenshots at 1440 and 375 for each page type.
- [x] Keyboard-only and 200% zoom passes.
- [x] Demo: noindex meta and X-Robots-Tag on pages and an image. Live: index, sitemap, llms.txt.
- [x] Footer credit exact on every page.
- [x] OG image and favicon are his.
- [x] Lighthouse SEO 100 live; others 90+; demo fails only the indexing audit.
- [x] One h1 per page with service and town; unique titles and descriptions; JSON-LD validates.

## Phases
- [x] Phase 1
- [x] Review 1 (74/100; fixed: sticky bar waits for hero buttons, quieter rating link, 50 years emphasised, softer arch shadow, lifted video)
- [x] Phase 2
- [x] Phase 3 (fixed: footer navy under the sticky bar, pull quote centred beside the cards, divider between How it works and FAQ)
- [x] Phase 4 (fixed: large line art drew with gaps, so strokes are solid outside the draw and the finder result fades in; double period after the hours; brand dots wrapping on phones; og:image on inner pages)
- [x] Phase 5 (fixed: inline request title is an h2 so headings step down, directions link no longer wraps, request flow test added and passing at 1440 and 375)
- [x] Phase 6 (fixed: live guard no longer trips on the .placeholder class or Tailwind placeholder: variant; llms.txt claimed "specialists", now his own "We are boiler experts"; double period in llms.txt hours. JSON-LD checked against the schema.org vocabulary because validator.schema.org needs reCAPTCHA)
- [x] Phase 6b (fixed: Vercel Analytics script 404 off Vercel cost Best Practices, now only rendered on Vercel; poster preload gets fetchpriority=high; on phones the hero video waited until after load and became a 4.4 s LCP, so it now starts after the first interaction. Scores in lighthouse/SCORES.md)
- [x] Review 2 (fresh juror: home 86, boiler page 82, contact 80, hub 76; fact audit clean. Fixed: placeholder as an enamel card with a brass mat, below the facts on phones; pull quote top-aligned; hero crop recentred on window and valve; duplicate "What we do" label; "Up to 98%"; coils row folded into the intro; compact finder 2x2 on phones; steam card titles aligned; hub header panel, lead boiler card, aqua drop for plumbing, trust row on inner headers; contact lead without hours, compact phone tiles, enamel map card. Also 320px reflow fixed in the nav and phone buttons)
- [x] Phase 7 (section 10 checked: request, finder, keyboard, zoom and JSON-LD scripts pass; headers verified; added a real review line to the hero so proof sits on the first phone screen)
