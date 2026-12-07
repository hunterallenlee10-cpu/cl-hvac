@AGENTS.md

# C.L. Hibbard concept site

Re-read the matching part of BUILD-SPEC.md at the start of each phase.

## Stack
Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS 4 (tokens in the `@theme` block in `app/globals.css`, no JS config). Icons: `lucide-react` plus our own inline SVG in `components/icons/`. Analytics: `@vercel/analytics` only.

Next 16 notes: route `params` / `searchParams` are Promises (await them); `middleware` is now `proxy`; `next lint` is gone (run `eslint`); `next/image` uses `preload` (not `priority`) and only quality 75 by default.

## Commands
- `npm run dev`: dev server on :3000
- `npm run build` / `npm start`: production build and server
- `npm run check`: production build + crawl of every page (one h1, links, copy rules, NAP, images, live-mode markers) + lint + types
- `npm run shots`: Playwright screenshots at 1440 and 375 into `screenshots/`
- `npm run lh`: Lighthouse on a running production server
- `npm run test:finder` / `npm run test:request`: Playwright runs of every System Finder path and the Service Request flow (server on :3000)
- `npm run jsonld`: structured data checked against the schema.org vocabulary (the online validator is behind reCAPTCHA)
- Live mode locally: `NEXT_PUBLIC_SITE_MODE=live NEXT_PUBLIC_SITE_URL=http://localhost:3000 ALLOW_DRAFTS=1 npm run build` (ALLOW_DRAFTS only for local testing; the real live build fails while DRAFT items remain)

## Rules that never bend
- Facts come only from `lib/business.ts` (section 1 of BUILD-SPEC.md). Invent nothing. Anything assumed gets a `// DRAFT` comment or a visible placeholder label.
- Name: "C.L. Hibbard" in body copy (never "CL Hibbard"). NAP exactly: C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc. / 3913 Longfellow St, Hyattsville, MD 20781 / (301) 864-4646.
- Never claim: 24/7, emergency, same-day, BBB, awards, "best", "#1", prices, response times, other review counts, star ratings in markup, any staff names.
- Charlie Hibbard, the founder, has died (client feedback, December 2026). The site does not name him or use the old lines about his 50 years and training staff. BUILD-SPEC.md still has them; this rule wins.
- (301) 864-4646 is a voice line only. There is no text number: no `sms:` links and no "text us" wording anywhere (client feedback, December 2026; overrides BUILD-SPEC.md). Requests go by call, email or the Service Request flow, which sends by email or copy.
- No stock or AI images except the four approved `gen-` files, each marked `// AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.` Never in proof, reviews or about content. Never render any asset wider than its native size.
- Palette: only the section 3 tokens and the measured contrast pairs. Fonts: Newsreader (display) and Public Sans (body) only.
- Motion in two places only (hero Sun, Drop, Snowflake and the System Finder) plus the CSS polish tier. Everything respects `prefers-reduced-motion`.
- Copy: no em dashes, no double hyphens, no hype words. Short, plain, confident.
- Footer credit, exactly: "Built and operated by Lee Enterprises Unlimited."
- Demo mode (default) is noindex everywhere; live mode only locally until Hunter launches.
- One component per section in `components/sections/`, no file over 500 lines.
