# C.L. Hibbard Plumbing, Heating & Air Conditioning: Claude Code Build Prompt

Paste everything below the line into Claude Code, in an empty folder.

---

You are a senior web designer and front-end engineer. Your job is to build an award-level, front-end-only concept website for a real business, **C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc.**, a family plumbing, boiler and HVAC contractor at 3913 Longfellow St in Hyattsville, Maryland, run by owner Charlie Hibbard. This is a spec demo that Lee Enterprises Unlimited will show to Charlie.

What he has today (clhibbard.com, a Squarespace site): a maroon band with a low-resolution logo pasted on it, then a stock photo of someone else's gas pipes with a French "GAZ NATUREL" sign. The home page "estimate" link and both in-text links go to "We couldn't find the page you were looking for." The copy contradicts itself ("Serving You for More than 50 Years" over a paragraph that says the company opened "more than 30 years ago"). There is not one photo of his work, his crew, his trucks or his shop. The contact form promises "you will receive a confirmation", and his own Google reviews include a 1-star from a 32-year Hyattsville resident who says website inquiries went unanswered. The best thing about the business, that he is the boiler and steam heat expert people call after others fail, is buried in paragraph three of the heating page.

The new site has to make Charlie say "I need this" in the first five seconds. He will most likely open the link on his phone, so the first phone screen matters more than anything else. It must feel like a respected old-house heating craftsman's practice with a modern front door: warm, exact, calm, like the newest premium home-comfort brands, not a red-and-blue plumber template and not an AI template. If you could swap the logo and pass it off as a competitor's site, it is not finished.

**Finish the whole build in this session.** Ordinary obstacles (a port in use, a missing browser for screenshots, an image that will not convert, a Lighthouse run that fails) are yours to diagnose and work through. Do not end by listing what is left or offering to continue. The only planned stop is missing assets, as described in section 0.

**First actions, in this order:** save this entire prompt as `BUILD-SPEC.md` in the project root. Write a short `CLAUDE.md` (the stack, the commands, the rules that never bend from sections 1, 3 and 8, and the line "Re-read the matching part of BUILD-SPEC.md at the start of each phase"). Run `git init`. Then write `implementation_kickstart.md` (section 9). Commit after every phase.

## 0. Get the assets first

All assets live in Hunter's Google Drive folder **"CL Hibbard - Website Demo Assets"**:
https://drive.google.com/drive/folders/1LyCYmnptovGj_RU_QYFICiRvQxPfAKaO

- `photos/` (folder ID `1Ls_lGFdr4t8aNIDqOjESSqRLXakIen3Z`): his two real logo files, as transparent PNGs. There are no real job photos yet. That is the biggest gap on his current site and it is on the ask-the-owner list.
- `reference-brand (look and feel only, not site images)/` (folder ID `1tmcEkuLNLxn04R8gT4tAV7TsRZLTb2mP`): the stock pipe photo from his current site, a cropped Google banner, and two tiny badges from his current site. Read them for brand colour and what he shows today. Never put them on the site.
- `generated-higgsfield (AI visuals, approved by Hunter)/` (folder ID `1rI8Qk12B66IyzYntTBZihX52jEkOygf3`): one 6 second hero video, its poster, and two atmosphere stills, all AI-generated and approved by Hunter. These are the only AI-made visuals allowed on the site. Do not generate or fetch any others. Download them into `public/media/generated/`.

If you have a Google Drive connector, download `photos/` into `public/images/raw/` and the generated folder into `public/media/generated/`. If you do not, look for them already in those two folders (Hunter may have dropped them in). If they are in neither place, stop and ask Hunter to drop the folders in, then continue. Look at every file yourself before you design.

Keep source files at full size. `next/image` serves the right size per screen (see section 6). Keep the logos as PNG.

### Photo map (what each file is and where it goes)

There are no real photos of his work. The two logos are small (482x340 and 354x115), so neither may ever be shown wider than its native size. The generated stills are 1344x752 and the video is 1280x720: none may render wider than that. On a 1440px desktop that means the hero video sits in a framed panel, not full-bleed, and the stills are used in contained or half-width bands. Never stretch any file.

| File | Size | What it shows | Use it for |
|---|---|---|---|
| `00-logo-logo-oval-sun-drop-snowflake` | 482x340 | **His main logo.** Navy oval with a gold sun, an aqua water drop and a white snowflake, "C.L. Hibbard" arched above and "Plumbing, Heating & A/C" below | Nav mark (max 56px tall), footer (max 160px wide), favicon, Apple touch icon and OG image source. Its three icons are the source of the line-drawn sun, drop and snowflake used for Heat, Water and Cool across the site |
| `00-logo-2-logo-wordmark-swoosh` | 354x115 | Second logo from his Google profile: blue swoosh, serif "C.L. Hibbard", "Plumbing, Heating, & Air Conditioning, Inc." | Reference only for the wordmark spelling and its serif feel. Set the wordmark in type |

### AI-generated visuals (Higgsfield, approved by Hunter)

| File | Type | What it is | The one place it goes |
|---|---|---|---|
| `gen-01-radiator-steam-winter-window-hero` | video, 6s, 1280x720, no audio | Slow push-in on a cast-iron steam radiator under a frosted rowhouse window, steam curling from the valve. No people, no text | Home hero, inside the arched "window" frame. Plays once and holds its last frame |
| `gen-02-radiator-steam-winter-window-hero-poster` | image 1280x720 | Last frame of the hero video | Video poster, the reduced-motion still, and the darkened background of the OG image |
| `gen-03-copper-elbow-water-beads` | image 1344x752 | Macro of a soldered copper elbow with water beads on deep navy | Header panel of the `/plumbing` page (contained, half width on desktop) |
| `gen-04-frost-on-window-warm-light` | image 1344x752 | Frost crystals on a window, warm light behind | Header panel of the `/boilers-steam-heat` page and the darkened background of the home final call band (contained, max 1344px) |

Every use of a `gen-` file carries the comment `// AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.` These files set the mood only. Never place one in the gallery, proof, reviews or about sections (including any "about Charlie" content), or anywhere it would read as this business's own work or shop. Video rules: `<video autoplay muted playsinline>` (no loop) with the poster, re-encoded to MP4 (H.264) and WebM under about 2 MB each, `preload="none"` on phones, and the poster only under `prefers-reduced-motion`. If the clip is dropped, the fallback hero is the same arched frame filled with the navy panel and the line-drawn sun, drop and snowflake at large size.

**Never generate, fetch or use stock or AI images beyond the approved `gen-` files.** They make a real business look fake, and Charlie would spot a stranger's van on his own site instantly. There are no real photos of Charlie, the crew, the trucks, the shop or any job. Wherever those belong, use a clean labelled placeholder block styled in the design system ("Photo: Charlie Hibbard on a job, from C.L. Hibbard"), or a line-drawn illustration from the icon system. Never fill the gap with a generated person, truck or building.

## 1. Business facts (use only these, invent nothing)

Put all of this in `lib/business.ts`. Nothing on the site may state a fact that is not here.

- **Name:** C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc. Short form in body copy: "C.L. Hibbard" (with the periods and the space). Never "CL Hibbard" in visible copy.
- **Owner:** Charlie Hibbard.
- **Address:** 3913 Longfellow St, Hyattsville, MD 20781. A storefront address on Google, so show it.
- **Hours:** Monday to Friday, 8:00 a.m. to 5:00 p.m. (his contact page and Google). Closed weekends.
- **Main search phrase:** "plumber Hyattsville MD" (his Google category is Plumber). Variations: "boiler repair Hyattsville MD", "steam heat repair Prince George's County", "tankless water heater repair Hyattsville". Name, address and phone must appear exactly as written here everywhere, matching his Google Business Profile ("C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc.", 3913 Longfellow St, Hyattsville, MD 20781, (301) 864-4646).
- **Phone (call or text):** (301) 864-4646. Use `tel:+13018644646` and `sms:+13018644646`. `// DRAFT: confirm the office line takes texts`
- **Email:** info@clhibbard.com (his site footer). A second address, charlie@clhibbard.com, appears on a directory listing only: leave it off and add it to the confirm list.
- **Links:** Google Business Profile (link the rating to it; Hunter supplies the exact URL, use a Maps search link for the business name and address until then, `// DRAFT`). Yelp exists. No Facebook or Instagram found: no social icons.
- **Experience:** "Owner Charlie Hibbard has more than 50 years of experience and personally trains every staff member" (his site). The company opened "more than 30 years ago" (his site); a directory lists 1992 as the start year. Use "In business since 1992" only as `// DRAFT: confirm year`. Never write "serving you for 50 years" about the company.
- **Licences (his site):** MD HVAC #02-10493. Plumbing licence shown on his site as "WSSD #680" (likely WSSC, the Washington Suburban Sanitary Commission). Show it exactly as his site does, "WSSD #680", with `// DRAFT: confirm spelling, probably WSSC`.
- **Membership:** his current site shows a Washington Suburban Master Plumbers Association badge. Show as text only, `// DRAFT: confirm membership is current`.
- **Services, plumbing:** service and repair, complete remodeling, repair and service jobs, new kitchen and bathroom plumbing installation, sewer and drain cleaning. His technicians repair piping, waste disposers, faucets and instant hot equipment. Residential and commercial buildings.
- **Services, tankless water heaters:** installs and services tankless water heaters. "Factory authorized service representatives" for Takagi, Rinnai and A.O. Smith (his words).
- **Services, boilers:** "We are boiler experts and do installation, replacement, and repair for boiler systems of all kinds." Steam systems, single pipe and two pipe. Hot water systems working with radiant in-floor heating, baseboard radiators and hot water coils, "efficiency rating of up to 98%" (his claim about the systems).
- **Services, heating and air conditioning:** sells, installs, replaces and repairs heating and AC systems. "We work on all brands." Carries equipment from Carrier, Trane and Rheem/Ruud (manufacturer's warranty).
- **Warranty:** "All new parts and equipment come with a 30-day labor warranty and manufacturer's warranty on parts" (his site).
- **Money:** estimates are free (his heating and contact pages); "estimates and financing are available" (`// DRAFT: confirm financing terms`); accepts Visa, Mastercard and Discover.
- **Service area (his list):** Hyattsville, Prince George's County, Montgomery County, Washington DC, Chevy Chase, Bethesda, Rockville, Silver Spring, College Park, Beltsville, Burtonsville, Laurel, Riverdale and Lanham.
- **How he works (the differentiator):** boiler and steam heat expertise; owner-trained crew; a manufacturer's site recommended him (see Paul S. review); repeat clients and referrals ("Our customer base is full of repeat clients and referrals").
- **His own lines you can reuse:** "We will fix it after others have tried!" (his hero line, reused as the headline without the exclamation mark). "HVAC & Plumbing Technician." "Keep your building running at its best." "Quality products and services at fair prices."
- **Reviews (Google, checked 6 December 2026):** 4.2 stars from 10 reviews. Newest review about a year old. Quote these word for word, attributed exactly as below, as plain text with the year and "Google review":
  - Adia, 2025: "The scheduling manager was on top of it. We were able to get the technician to come out the next day in the morning." (trimmed, otherwise word for word) `// DRAFT: confirm review month`
  - Paul S., 2025: "Plumbing is a Triangle Tube system and TT website recommended CL Hibbard. ... Very reasonably priced." (trimmed, otherwise word for word) `// DRAFT: confirm review month`
  - Benjamin M., 2023: "My tankless hot water heater stopped working... Chris and Tony diagnosed the issue, got me a mfg. replacement and had me back in the hot water business in 2 business days." `// DRAFT: confirm review month`
- **Promo:** none found. Do not invent one.
- **Conflicts to leave off:** charlie@clhibbard.com; 9 a.m. opening on a directory listing; "50 years" applied to the company.
- **Do not claim:** 24/7 or emergency service, same-day service, a BBB rating, awards, "best" or "#1", any review count other than the one above, star ratings in markup, prices, response times, "family owned for generations", certifications beyond his own wording, brands beyond those listed, and staff names other than Charlie (Chris and Tony appear only inside the quoted review).

## 2. The ONE goal

Every visitor action leads to **getting Charlie's office on the line**. On phones the bright primary button is **"Call (301) 864-4646"**, with **"Text us"** right beside it, because a cold house or a leak is an urgent, phone-first decision. The **Service Request** (section 5) is the third path and the primary button on desktop ("Request service"), with the phone number printed large beside it. No newsletter, no email capture, no other competing buttons.

## 3. Design direction: "Enamel & Brass"

A century-old DC rowhouse in January: cream-enamelled cast iron, brass valves, navy dusk at the window, and the quiet confidence of the man who knows exactly why the radiator in the back bedroom knocks. Warm, unhurried, exact. It is emphatically not a red-and-blue plumber template, not maroon and navy on white (his old colours, and his nearest DC steam competitor's), and not dark with neon.

**Palette (a full role-based system built from his logo).** His logo gives four colours: navy oval `#020B57`, aqua drop `#2EC1A7`, gold sun `#D5D25E`/orange, white snowflake, all on a maroon field. The maroon is dropped (it is his old site's colour and a local competitor's). The navy becomes ink, the aqua drop becomes the one action colour, the sun becomes a warm brass used sparingly. No local competitor uses aqua, so he stands out beside them. Neutrals are tinted warm, never plain grey; no pure black or pure white. Write every token in OKLCH in a Tailwind 4 `@theme` block with the hex in a comment.

| Role | Hex | Where |
|---|---|---|
| `paper` (background, "radiator enamel") | `#F5F1E8` | Page background, about 60% |
| `surface` (cards) | `#FFFDF8` | Cards, builder, FAQ |
| `ink` (text, from his logo navy) | `#13213F` | Body and headings |
| `muted` (secondary text) | `#55607A` | Captions, meta lines |
| `border` | `#DDD5C4` | 1px card and divider lines (decorative) |
| `navy` (dark bands) | `#0B1633` | Hero window frame, the System Finder band, footer, about 30% with ink |
| `aqua` (primary, the drop) | `#2EC1A7` | Primary button fill (ink text), active states, focus rings on dark, the Water icon |
| `aqua-deep` (links on light) | `#0E7C6B` | Text links and focus rings on paper |
| `brass` (the sun) | `#E2A93B` | The Heat icon, the gauge needle, one hairline rule per section. Never text on paper |
| `success` / `error` | `#1E7A46` / `#B3261E` | Builder validation only |

Give `aqua`, `navy` and `brass` a short tint and shade scale (50 to 900) so sections vary without adding hues. Proportion: about 60 paper and surface, 30 ink and navy, 10 aqua and brass. The aqua belongs to the primary button and the System Finder controls; its scarcity is what makes it land.

Contrast pairs (measured, WCAG): ink on paper 14.2:1; ink on surface 15.7:1; muted on paper 5.6:1; ink on aqua (button text) 7.1:1; aqua-deep on paper (links) 4.5:1; paper on navy 15.8:1; aqua on navy 7.9:1; brass on navy 8.5:1; ink on brass 7.6:1; error on surface 6.4:1; success on surface 5.3:1. Do not introduce any pair not on this list without measuring it. Photo treatment: the generated visuals are warm (amber and copper) against cool navy; when text sits on them use a navy overlay at 70% to 80%, never a black one.

**Phase 1 renders a palette board first** (`/palette`, excluded from the sitemap and returning 404 in live mode): every swatch with its name, a primary button, a card, a paragraph of body text, a link, and the hero poster in its frame. Screenshot it, look at it, and fix anything muddy or harsh before building the rest.

- **Fonts (2 max, Google Fonts via `next/font`):**
  - Display: **Newsreader** (variable, weights 500 to 700, optical size on). A warm, literary serif that grows his serif "C.L. Hibbard" wordmark into a voice. Headlines, the wordmark, large numbers.
  - Body: **Public Sans** (400, 500, 600). Sturdy, plain, a little civic, like the DMV.
- **Type scale:** seven named steps as `clamp()` with rem bounds, each ceiling no more than 2.5 times its floor: label 0.8125 to 0.875rem; body 1 to 1.0625rem; lead 1.125 to 1.375rem; h3 1.25 to 1.625rem; h2 1.75 to 2.75rem; h1 2.25 to 4.5rem; display 2.5 to 6rem. Body line height about 1.6, display about 1.0. Text blocks about 66 characters wide. The hero headline uses `display`; check that the longest word ("others") fits at 375px with room to spare.
- **Material, "enamel and brass":** cards are enamelled surfaces: `surface` fill, 1px `border`, radius 14px, a 1px inner top highlight (white at 60%), and a soft long shadow tinted navy at 6%. Section labels sit beside a 24px brass hairline, in sentence case. No all-caps labels above headlines.
- **The icon system:** three line-drawn icons taken from his logo, drawn as inline SVG at one 1.75px stroke: a sun (Heat, brass), a drop (Water, aqua), a snowflake (Cool, ink). Plus line illustrations for the System Finder (a cast-iron radiator, a baseboard, a floor vent, a warm floor). Interface icons from `lucide-react` at the same stroke. No emoji, no shield icons, no badge rows.
- **Spacing:** 8px grid. Section padding 112 to 128px desktop, 72px mobile.
- **Motion (only 2 places):** the hero "Sun, Drop, Snowflake" moment and the System Finder. Everything else gets hover and press states plus a free CSS polish tier (scroll-triggered reveals in plain CSS inside `@media (prefers-reduced-motion: no-preference)` and an `@supports` check for scroll-driven animation, and view transitions between pages). No loading intro, no cursor effects, no scroll-jacking, no smooth-scroll library.
- **Layout variety:** a split hero, a three-column Heat / Water / Cool band, a full-width navy band for the System Finder, a two-column proof section with a large pull quote, an accordion FAQ. Never four identical cards in a row repeated down the page.

**What the best sites in this niche do (studied, in our own words):**
1. Phone number and one clearly named action are in the first screen, always. Works because the visitor is stressed and on a phone.
2. Real proof early: a rating with its source, the owner's face, licence numbers. Works because trades are bought on trust before price.
3. One page per system or service, each answering its own questions. Works for customers (they search for "boiler", not "services") and for Google.
4. The newest builds set one big serif or condensed headline low and left with lots of air, on a warm neutral background, with a single accent reserved for the action. Video shows a home, not a truck lot.
5. The newest builds answer something before asking for contact details (a price or eligibility builder). Ours answers "what kind of heat do I have?"
6. Dated patterns to avoid: rows of round badges, five competing buttons, red and royal blue palettes, walls of text, 800 numbers, 24/7 promises a small shop cannot keep, stock photos.
7. Where they are all weak, and where this site wins: nobody helps a homeowner identify their heating system, steam and older homes are treated as a footnote, and contact forms disappear into a void. Here the System Finder solves the first, the boiler page owns the second, and every request ends in a real text or call.

**Things only this business has (all required):**
- His line "We will fix it after others have tried" as the hero headline.
- His logo's sun, drop and snowflake as the site's whole icon language, and as the Heat / Water / Cool navigation.
- Steam heat, single pipe and two pipe, named and explained on its own page, because he is the boiler expert in an area full of old steam houses.
- "Factory authorized service representatives" for Takagi, Rinnai and A.O. Smith on the tankless page.
- The Triangle Tube referral story, in the reviewer's own words.
- "Charlie personally trains every member of the crew", with his licence numbers as text.
- His exact town list as chips, including Washington, DC.
- His real address on Longfellow St and his real weekday hours.

## 4. Page structure (compact multi-page site)

Site shape: compact multi-page. The best-ranking DC boiler and HVAC sites give each system its own page, and Charlie's own site has real, distinct material for four services (boilers and steam, tankless, plumbing, heating and AC). An "about" page is folded into the home page and contact page because, without photos, it would be thin.

**Site map:** `/` (home), `/services` (hub), `/boilers-steam-heat`, `/tankless-water-heaters`, `/plumbing`, `/heating-cooling`, `/contact`, plus `not-found`. Build each service page from one template driven by `lib/services.ts`.

**Nav (sticky, slim, every page):** left, the oval logo mark (max 40px tall) plus the wordmark set in Newsreader 600: "C.L. Hibbard" with a small Public Sans line "Plumbing, Heating & Air Conditioning". Links: Boilers & Steam, Tankless, Plumbing, Heating & AC, Contact. A "Services" link goes to `/services`. Right: "(301) 864-4646" as a tap-to-call link with a phone icon, and the "Request service" button. Mobile: a burger opens a full-screen sheet with big tap targets, plus a sticky bottom bar on phones only: [Call] [Text] [Request]. The bar must never cover the element that has keyboard focus (add bottom scroll padding equal to its height).

### Home `/`

**1. Hero (the best section on the site; design the 375px version first):**
- Desktop: a two-column split on `paper`. Left 6 columns: the text. Right 6 columns: a tall arched "rowhouse window" frame (navy `#0B1633` border 10px, top corners fully rounded into an arch, max rendered width 640px) holding `gen-01` (poster `gen-02`). The frame is the design idea: you are looking through his window at a warm radiator.
- Phone: text first, then the arched frame full width under the buttons (16:10 crop of the video inside the arch).
- **Signature motion, "Sun, Drop, Snowflake":** under the sub line, the three line icons from his logo draw themselves in sequence (sun, then drop, then snowflake), each stroke animating over about 400ms with 150ms between, total about 1.2s, starting 300ms after load. Each icon is a link with its label beside it: "Heat" to `/boilers-steam-heat`, "Water" to `/tankless-water-heaters`, "Cool" to `/heating-cooling`. At the same time the video plays once and holds on its final frame. With reduced motion, the icons are simply drawn and the poster shows. The headline and buttons are visible from the first frame and never fade in. Fallback if the stroke drawing misbehaves: the icons fade from 0.4 to 1 opacity in sequence.
- The single `<h1>` holds two spans: the eyebrow span "Plumber, boiler and HVAC service in Hyattsville, MD" (label size, muted), and the headline span (display size, ink): **"We will fix it"** then **"after others have tried."**
- Sub (lead size): "Charlie Hibbard has spent more than 50 years in the trade. Steam heat, boilers, tankless water heaters, plumbing and AC for homes and buildings across Prince George's, Montgomery and DC."
- Buttons, phones: "Call (301) 864-4646" (aqua, primary) and "Text us" (ghost, `sms:` link with the body "Hi C.L. Hibbard, I need help with "). Under them a text link "Or request service online" that opens the Service Request.
- Buttons, desktop: "Request service" (aqua, primary, opens the Service Request) and "(301) 864-4646" printed large beside it as a call link.
- Trust line under the buttons, as one quiet row: "4.2 on Google, 10 reviews" (links to the profile) | "MD HVAC #02-10493" | "Mon to Fri, 8 to 5".
- On a 375px screen the first screen shows, in order: nav, eyebrow, the two-line headline, the sub, the Call and Text buttons, and the top of the trust line. The headline and the Call button must both be visible without scrolling.

**2. Heat, Water, Cool (the differentiator, right under the hero):** a three-column band (stacks on phones). Each column: its line icon large, a title, two lines in his voice, and a link to its page.
- Heat: "Boilers and steam heat." "Single-pipe and two-pipe steam, hot water radiators, baseboard and radiant floors. Boiler systems of all kinds." Link "Boiler and steam heat service".
- Water: "Hot water and plumbing." "Factory authorized for Takagi, Rinnai and A.O. Smith tankless heaters. Pipes, faucets, drains and new kitchens and baths." Links "Tankless water heaters" and "Plumbing service".
- Cool: "Heating and air conditioning." "We sell, install and repair all brands, and carry Carrier, Trane and Rheem." Link "Heating and AC service".

**3. What heats your home? (the show-stopper, "System Finder")**, full-width navy band. Headline: "What heats your home?" Sub: "Tap what you see in your rooms. We will tell you what system you likely have, and what to ask us about it."
- Step 1, four large line-drawn cards (brass and aqua strokes on navy, each a `<button>` with a text label): "Cast-iron radiators", "Baseboard along the wall", "Vents in the floor or ceiling", "Warm floors, nothing visible".
- Radiators lead to step 2: "How many pipes connect to each radiator?" with "One pipe", "Two pipes", "Not sure", each with a small diagram. Then step 3: "Is there a small valve on the side that hisses when the heat comes on?" Yes / No / Not sure.
- Results (each a card with a larger line drawing of the system, a two-sentence plain explanation, "What C.L. Hibbard does for it" from section 1, and the line "General guide. We confirm on the visit."):
  - One pipe plus a hissing air valve: "You likely have one-pipe steam heat."
  - Two pipes, no air valve: "You likely have two-pipe steam or hot water radiators."
  - Not sure: "You have radiator heat, steam or hot water. Both are boiler systems, and boilers are what we know best."
  - Baseboard: "You likely have hot water baseboard heat from a boiler." with the note "If there is no boiler or water heater feeding it, it may be electric baseboard."
  - Vents: "You likely have forced air from a furnace or heat pump."
  - Warm floors: "You likely have radiant in-floor heat from a boiler."
- **Before writing the explanations, look up how each system works from reputable sources (for example the U.S. Department of Energy's Energy Saver pages and long-standing heating trade references), keep the wording general, and put the source URLs in a code comment in `lib/systems.ts`.** No prices, no efficiency numbers except his own "up to 98%" for hot water systems.
- Every result has the button "Request service for my {system}", which opens the Service Request with category and system pre-filled, plus a "Call about my {system}" link. "Start over" resets.
- Motion: the chosen card lifts and the others fade; the result's line drawing draws in once (about 800ms). Keyboard: cards are buttons in a radiogroup with arrow keys; focus is visible in aqua. Announce the result with `aria-live="polite"`.
- It gives its answer straight away. No contact details are asked before the result.
- **Fallback:** if the step logic or drawings fight you, ship one step: six system cards (one-pipe steam, two-pipe steam, hot water radiators, baseboard, forced air, radiant floor), each opening its result card.

**4. Proof he is real, "Charlie trains every one of us":** two columns on `paper`.
- Left: a labelled placeholder block, 4:5, styled in the design system: "Photo: Charlie Hibbard on a job, from C.L. Hibbard" `// TODO: owner photo`.
- Right: h2 "The same standard on every job." Body: "Owner Charlie Hibbard has more than 50 years of experience and personally trains every staff member. Our customer base is full of repeat clients and referrals." Then a small facts list as text: "In business since 1992" (`// DRAFT: confirm year`), "MD HVAC #02-10493", "WSSD #680" (`// DRAFT`), "Washington Suburban Master Plumbers Association member" (`// DRAFT`), "3913 Longfellow St, Hyattsville, MD 20781", "Mon to Fri, 8 a.m. to 5 p.m.", "Visa, Mastercard, Discover". A "Get directions" link to Google Maps and a call link.

**5. Reviews:** h2 "What customers say." A large pull quote of Paul S. (the Triangle Tube line) in Newsreader, then two smaller cards for Adia and Benjamin M. Each shows the quote, the name as written in section 1, "Google review, {year}", and the section ends with "4.2 on Google from 10 reviews. Read them on Google" linking to the profile. Plain text only, no stars, no review markup.

**6. How it works (3 steps):** "Call or text the office." / "We come out and look." / "You get a free estimate before any work." (free estimates are on his site). Each with a step number in Newsreader.

**7. FAQ (accordion, 7 questions, answered only from section 1):**
- "Do you work on old steam heat?" "Yes. We service single-pipe and two-pipe steam systems, and install, replace and repair boilers of all kinds."
- "Which tankless water heaters do you service?" "We are factory authorized service representatives for Takagi, Rinnai and A.O. Smith, and we install and service tankless water heaters."
- "Are estimates free?" "Yes. Call or text the office and we will set up a free estimate."
- "Do you offer financing?" "Estimates and financing are available. Ask the office about current options." `// DRAFT: financing terms`
- "What do you charge?" "It depends on the system and the job, so we give you a free estimate first. We accept Visa, Mastercard and Discover."
- "What areas do you serve?" The town list.
- "What warranty do I get?" "All new parts and equipment come with a 30-day labor warranty and the manufacturer's warranty on parts."
- "What are your hours?" "Monday to Friday, 8 a.m. to 5 p.m." `// DRAFT: confirm after-hours policy`

**8. Final call band:** `gen-04` (frost) contained at max 1344px, darkened with a navy overlay at 78%, the line "Cold house? Call the boiler people.", buttons "Call (301) 864-4646" and "Request service".

**9. Footer (every page):** wordmark, the line "We will fix it after others have tried.", the phone (large, call link), "Text us" link, email, full address, hours, the service links, the towns as text, "© 2026 C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc.", the licence numbers, and on its own small line: **"Built and operated by Lee Enterprises Unlimited."** (exactly this wording, in both modes; this is Hunter's standing credit line). Do not add or swap in a "Concept preview by Lee Enterprises Unlimited." line; Hunter's credit line replaces it, and demo mode is marked by the noindex settings and the preview address instead.

### `/services` (hub)
Short header "Plumbing, boilers and HVAC in Hyattsville, MD" (h1), one paragraph, the four service cards with their icons (each links to its page), a link into the System Finder on the home page ("Not sure what heats your home?"), the FAQ's first three questions, the final call band without the photo.

### Service page template (`/boilers-steam-heat`, `/tankless-water-heaters`, `/plumbing`, `/heating-cooling`)
Each page: breadcrumb (Home / Services / page); a header with the h1, one lead paragraph and the Call and Request buttons; a "What we do" list from section 1; a block unique to the page (below); its own 3 to 4 question FAQ; the relevant real review if one exists; the service-area chips; the final call band. Inner pages are calm: no motion beyond the CSS polish tier.

- **`/boilers-steam-heat`:** h1 "Boiler and steam heat repair in Hyattsville, MD". Header panel with `gen-04` (contained, half width on desktop). Unique blocks: "Steam heat" (single pipe and two pipe, in plain words, sourced as in section 3), "Hot water heat" (radiant in-floor, baseboard radiators, hot water coils, "efficiency rating of up to 98%"), the System Finder embedded in a compact layout, and the Paul S. review. Lead line: "We are boiler experts and do installation, replacement and repair for boiler systems of all kinds."
- **`/tankless-water-heaters`:** h1 "Tankless water heater service in Hyattsville, MD". Unique blocks: a "Factory authorized for" strip with the three brand names set in type (no brand logos), "What we do" (install, service, repair), the warranty line, the Benjamin M. review. No header photo: use a large line-drawn drop and a tankless unit illustration on `navy`.
- **`/plumbing`:** h1 "Plumbing repair in Hyattsville, MD". Header panel with `gen-03` (contained, half width). Unique blocks: "Our technicians repair" (piping, waste disposers, faucets, instant hot equipment), "Kitchens and baths" (new plumbing installation for remodels), "Sewer and drain cleaning", residential and commercial, the Adia review.
- **`/heating-cooling`:** h1 "Heating and AC repair in Hyattsville, MD". Unique blocks: "All brands repaired" with "Equipment we carry: Carrier, Trane, Rheem and Ruud" set in type, sell / install / replace / repair as four short items, the warranty line, a link to the boiler page for radiator and boiler homes. No header photo: the snowflake and sun line icons on `navy`.

### `/contact`
h1 "Contact C.L. Hibbard in Hyattsville, MD". Three tiles (Call, Text, Email), the Service Request embedded inline (not a modal), a card with the address, hours and payment cards, a "Get directions" link, and a map that loads only when tapped ("Show map", a Google Maps embed behind a button). Then the final call band and the footer. A one-line note: "Please do not send private or payment details in a text or email." The footer "Contact" link lands at the top of this page.

## 5. The Service Request (the conversion engine)

A modal (inline on `/contact`) with 3 short tap-first steps, a progress bar and step counter, back and next buttons, and a "Rather talk? Call or text (301) 864-4646" row on every step. Office hours "Mon to Fri, 8 to 5" show in the header.

1. **What needs help?** Heat or radiators / Boiler / Hot water or tankless / Plumbing, leak or drain / Air conditioning / Something else. (Pre-filled from the System Finder, the Heat / Water / Cool links and each service page.)
2. **What is going on, and where?** Options depend on step 1 (for heat: "No heat", "Some rooms cold", "Noisy or knocking", "Leaking", "New system or replacement estimate"; for hot water: "No hot water", "Error code", "Leaking", "New install estimate"; similar short sets for the others), plus the system type if the System Finder supplied it, plus a town picker from his list with "Other" as free text.
3. **How do we reach you?** Name, phone (required, validated, friendly error), best time to call (Morning / Afternoon / Any time), optional notes.

**The last step is honest.** Nothing reaches Charlie until the visitor taps a real action. The summary of their answers shows, and the one button names it: on phones **"Text my request to C.L. Hibbard"**, an `sms:+13018644646` link whose body is built from the answers ("Service request: Boiler, Noisy or knocking, one-pipe steam, Riverdale. Name: ... Phone: ... Best time: Morning."). On desktop the buttons are **"Copy my request"** (clipboard) and **"Email my request"** (a `mailto:info@clhibbard.com` with the same body). Only after that tap does the panel change to "Sent from your phone. If you do not hear back by the next business day, call (301) 864-4646." `// DRAFT: confirm reply time`. A "Call instead" button is always present. Never ask for anything twice. Close with Esc, trap focus, lock body scroll, return focus to the opener.

## 6. Tech and file rules

- **Stack:** install the current stable releases and print the installed versions before writing code, then read the upgrade notes for those major versions, because your habits may be older than the tools. At this date that means Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4. Known changes: route `params` and `searchParams` are Promises and must be awaited; `middleware` is now `proxy`; `next lint` is gone, lint with ESLint directly; Tailwind 4 keeps design tokens in a CSS `@theme` block, not a JS config.
- **Motion:** the library once called Framer Motion is now `motion`, imported from `motion/react`. Load it lazily so only the hero icons and the System Finder pay for it (or use plain CSS and SVG where that is enough).
- **Icons:** `lucide-react` for interface icons. No brand or social icons are needed.
- **Images and video:** keep source files at full size; `next/image` with a `sizes` value on every image, AVIF and WebP on, the hero poster preloaded with the framework's current preload setting (the older `priority` prop is deprecated). Every image and the video have width and height set. The video is re-encoded with ffmpeg (`-preset veryfast`) to MP4 and WebM, no audio track.
- **Rendering:** server-rendered by default. Only the hero icon animation, the System Finder, the Service Request, the mobile menu and the FAQ accordion are client components. The Service Request and the map load when first needed.
- **Files:** one component file per section in `components/sections/`, plus `components/ServiceRequest/`, `components/SystemFinder/`, `components/icons/`. No file over 500 lines. All facts in `lib/business.ts`, services in `lib/services.ts`, System Finder content with source URLs in `lib/systems.ts`, reviews in `lib/reviews.ts`.
- **Responsive:** 375, 768, 1024 and 1440px with no horizontal scroll.
- **Accessibility, WCAG 2.2 AA:** semantic landmarks, alt text written from the photo map (decorative line art gets empty alt), visible focus rings (aqua-deep on light, aqua on dark), the contrast pairs in section 3 only, tap targets 44px (never under 24px), base text 16px, zoom never blocked, the sticky bar never covers focus, the builder never asks for the same thing twice, the System Finder works fully by keyboard.
- **Speed budgets (production build, phone profile):** main image within 2.5s, layout shift under 0.1, response to taps within 200ms.
- A "Back to top" button after 1.5 screens of scroll.
- **Link preview:** Open Graph and Twitter `summary_large_image` tags on every page, a generated 1200x630 `og-image.png` (the `gen-02` poster darkened with navy at 80%, the logo, and "We will fix it after others have tried." in Newsreader, built with `next/og`), favicon and Apple touch icon from the oval logo. Check how it looks.
- A real 404 page that returns 404 status.
- No backend, no database, no API keys, no analytics beyond `@vercel/analytics`.

## 7. SEO: built to score 100 at launch

The demo's SEO is finished, not postponed. His current site has broken links, a stock photo with no meaning and the same thin paragraph on every page; this one is set up properly. Target: **Lighthouse SEO 100 in live mode**, and 90 or higher (aim for 95+) on Performance, Accessibility and Best Practices, on the home page and one page of each type.

**The launch switch.** One switch drives everything:
- `NEXT_PUBLIC_SITE_MODE`: `demo` (default) or `live`. `NEXT_PUBLIC_SITE_URL`: base for every absolute link.
- **Demo mode:** robots meta `noindex, nofollow`, and an `X-Robots-Tag: noindex, nofollow` header on every response (pages, images, video, files), set in the framework's headers config. `app/robots.ts` allows crawling so the noindex can be read, lists no sitemap, and disallows the main AI crawlers by name. `app/sitemap.ts` returns nothing. No `llms.txt`. `/palette` is reachable.
- **Live mode:** robots meta `index, follow`, no `X-Robots-Tag`, `robots.ts` lists the sitemap, `sitemap.ts` lists every page with real last-modified dates, `public/llms.txt` is served, `/palette` returns 404. A build guard fails the live build if any `DRAFT` item, placeholder review or `// TODO: swap` marker remains.
- The deployed demo stays in demo mode. Live mode runs only locally until Hunter launches. Never show crawlers anything different from visitors.

**Words in the right places** (title and h1 are what plus where; titles are display guidelines of 50 to 60 characters):

| Page | Title | h1 |
|---|---|---|
| `/` | Plumber & Boiler Repair in Hyattsville, MD \| C.L. Hibbard | Plumber, boiler and HVAC service in Hyattsville, MD + We will fix it after others have tried. |
| `/services` | Plumbing, Heating & AC Services in Hyattsville, MD \| C.L. Hibbard | Plumbing, boilers and HVAC in Hyattsville, MD |
| `/boilers-steam-heat` | Boiler & Steam Heat Repair in Hyattsville, MD \| C.L. Hibbard | Boiler and steam heat repair in Hyattsville, MD |
| `/tankless-water-heaters` | Tankless Water Heater Service, Hyattsville MD \| C.L. Hibbard | Tankless water heater service in Hyattsville, MD |
| `/plumbing` | Plumbing Repair in Hyattsville, MD \| C.L. Hibbard | Plumbing repair in Hyattsville, MD |
| `/heating-cooling` | Heating & AC Repair in Hyattsville, MD \| C.L. Hibbard | Heating and AC repair in Hyattsville, MD |
| `/contact` | Contact C.L. Hibbard \| Plumber in Hyattsville, MD | Contact C.L. Hibbard in Hyattsville, MD |

- Home page in full: Title: `Plumber & Boiler Repair in Hyattsville, MD | C.L. Hibbard` (57 characters).
- Meta description, unique per page, about 150 to 160 characters. Home: "C.L. Hibbard fixes boilers, steam heat, tankless water heaters, plumbing and AC in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646." Write the others in the same pattern (what, where, the call).
- Exactly one `<h1>` per page, server-rendered, with the service and the town. The logo is never the h1. The first paragraph says what he does and where. Headings step down in order.
- Name, address and phone as text in the footer and on `/contact`, exactly as section 1.
- The towns written out as text on every page (footer).
- Internal links between related services (boiler page to heating page and back; plumbing to tankless and back), every service page links to `/services`, and every link says where it goes. No bare "learn more" or "click here". Icon-only links get an `aria-label`.
- Links are real `<a href>`. Anything that opens the Service Request or a modal is a `<button>`.
- `<html lang="en">`, viewport tag, valid robots, a self-referencing canonical on every page from `NEXT_PUBLIC_SITE_URL`, no hreflang.
- The Google Business Profile should link to the home page.

**Structured data (JSON-LD, server-rendered, must validate):**
- Home and contact: `@type: ["Plumber", "HVACBusiness"]` with name, telephone, email, url, logo, image (the OG image), address with `PostalAddress`, `geo` (look up the coordinates for 3913 Longfellow St, Hyattsville, MD 20781 and cite the source in a comment), `openingHoursSpecification` (Mon to Fri 08:00 to 17:00), `areaServed` (the towns), `paymentAccepted`.
- A `Service` entry on each service page, with `provider` pointing to the business.
- `BreadcrumbList` on every inner page.
- `FAQPage` markup is optional (Google retired FAQ rich results in May 2026). The visible FAQs stay.
- Never `aggregateRating` or `review` markup about the business on its own site, even though the reviews are real.
- Validate it: use a schema.org validator if one is reachable, otherwise parse every block and check required properties by hand, and say which you did.

**Plumbing and speed:** stable ids on service sections and System Finder results; `public/llms.txt` in Markdown with a top heading and proper links, the facts from section 1, served in live mode only; hero poster preloaded, everything below the fold lazy, fonts through `next/font` with swap, no layout shift from the hero icons or video.

**`SEO-LAUNCH.md`** in the repo root, the launch-day checklist:
- Set `NEXT_PUBLIC_SITE_MODE=live` and `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel, redeploy, confirm the robots meta, the absent `X-Robots-Tag`, the sitemap and `llms.txt`.
- Page-by-page redirects from his old addresses: `/heating` to `/heating-cooling`, `/plumbing` to `/plumbing`, `/contact` to `/contact`, `/estimate-request` and the two `/site/...` addresses to `/contact`. Never everything to the home page.
- Point the Google Business Profile website link at the home page.
- Update the same name, address and phone on Google Business Profile, Apple Business, Bing Places, Yelp, the BBB and Houzz.
- Request indexing in Search Console, submit the sitemap in Search Console and Bing Webmaster Tools, confirm the host's bot protection is not blocking search or AI search crawlers, and redirect or retire the preview address.
- Replace every DRAFT and placeholder item.
- One honest line for Charlie: the site is technically complete, and ranking from here depends mostly on his Google profile, more recent reviews, links and listings.

## 8. Copy rules (strict)

- **No em dashes or double hyphens anywhere.** Use periods and commas.
- Short, plain, confident. Sound like a heating man who has been doing this for 50 years and does not need to shout. About half the words you first think of.
- No hype words ("revolutionary", "cutting-edge", "seamless", "elevate", "unparalleled"), no fake stats, no "#1", no 24/7, no awards, no brands or prices beyond section 1.
- Everything assumed gets a `// DRAFT` comment or a visible placeholder label.

## 9. Build order (follow it, and tick the boxes)

Before any UI, write `implementation_kickstart.md` with this plan, the design tokens and the checklist in section 10, and commit it. Build one phase at a time. At the end of every phase: run `npm run check` and print its output, take Playwright screenshots at 1440 and 375 (install the browser with `npx playwright install chromium`; if it cannot install, say so and check by reading the rendered HTML), look at them yourself, fix the three weakest things, commit, then tick the box. Never regenerate the whole project to fix one section.

**`npm run check`** is one script that fails on: more or fewer than one h1 per page; broken internal links; leftover template braces or "lorem"; em dashes or "--" in rendered text; images without alt or dimensions; any phone number, email or address on the pages that differs from `lib/business.ts`; and, in live mode, any DRAFT, placeholder or TODO marker.

- [ ] Phase 1: scaffold, print versions, tokens in `@theme`, fonts, `/palette` board (screenshot and fix), nav, **hero with "Sun, Drop, Snowflake" and the arched video window**, footer. Polish the hero on 375px first until it is the best thing on the site.
- [ ] Review 1: a fresh subagent that has not seen the build scores the hero screenshots as an award juror (design 40, usability 30, creativity 20, content 10) and names the three weakest things. Fix them in one round.
- [ ] Phase 2: Heat / Water / Cool band, **System Finder** with `lib/systems.ts` sources.
- [ ] Phase 3: proof section, reviews, how it works, FAQ, final call band. Home page complete and polished before any inner page.
- [ ] Phase 4: service page template, the four service pages, `/services` hub.
- [ ] Phase 5: Service Request (modal and inline), every button wired with the right pre-selects, honest last step, mobile sticky bar, `/contact`.
- [ ] Phase 6: everything in section 7 (launch switch, headers, titles and descriptions, h1s, JSON-LD validated, robots, sitemap, `llms.txt`, OG image, favicon, 404, live build guard, `SEO-LAUNCH.md`).
- [ ] Phase 6b: Lighthouse on a production build (`next build` then `next start`), never the dev server, mobile and desktop, on `/`, `/boilers-steam-heat` and `/contact`. Live mode first, locally: `NEXT_PUBLIC_SITE_MODE=live NEXT_PUBLIC_SITE_URL=http://localhost:3000`. SEO must be 100 and the other three 90 or higher. Then demo mode: expect SEO about 69, with "Page is blocked from indexing" the only failing SEO audit. Use `npx lighthouse` (point `CHROME_PATH` at Playwright's Chromium if Chrome is missing) and print the Lighthouse version. Agentic Browsing is reported for information only. Print real numbers; if Lighthouse cannot run, say so and list what you checked by hand. Never estimate a score.
- [ ] Review 2: a fresh subagent scores the 1440 and 375 screenshots of one page of each type the same way, names the three weakest things, and runs a fact audit: every number, name, claim and licence on the built pages checked against section 1. Fix in one round.
- [ ] Phase 7: final review against section 10, commit, ready for a GitHub push and a Vercel import as its own project.

## 10. Final review checklist (go through it before you say you are done)

- [ ] The hero alone would sell the job. The icons draw once, the video plays once and holds; on a 375px screen the headline and the Call button are visible without scrolling.
- [ ] The System Finder gives a correct, sourced result for every path with mouse, touch and keyboard, and every result's button opens the Service Request pre-filled.
- [ ] The Service Request's last step names the real action, and the success message appears only after that tap. Desktop offers copy and email.
- [ ] Real proof (rating with source, a real review line, licence number) is inside the first two phone screens.
- [ ] Every item in "Things only this business has" is on the site.
- [ ] Zero em dashes, zero "--", zero stock images, zero AI-generated visuals other than the four approved `gen-` files, none of which appears in the proof, reviews or any about content. Zero invented facts.
- [ ] Every DRAFT item is commented; every placeholder is visibly labelled.
- [ ] Max 2 fonts, the section 3 palette only, motion in 2 places plus the CSS polish tier, no cursor effects or loading intro.
- [ ] Every nav link resolves; no page is thin or built on guesses; screenshots at 1440 and 375 cover one page of each type.
- [ ] Keyboard-only pass and a 200% zoom pass done.
- [ ] Demo mode serves `noindex, nofollow` in the meta and the `X-Robots-Tag` header on pages and on an image; live mode serves `index, follow`, the sitemap and `llms.txt`.
- [ ] The footer credit reads exactly "Built and operated by Lee Enterprises Unlimited." on every page.
- [ ] The OG image and favicon are his.
- [ ] Lighthouse SEO 100 in live mode on the tested pages, mobile and desktop; the other three 90 or higher; demo mode fails only the indexing audit.
- [ ] One h1 per page with the service and the town; unique titles and descriptions; JSON-LD validates and claims nothing untrue.

## 11. When you finish

Give me: the local URL; the installed versions; the Lighthouse version and scores for all four categories in both modes, mobile and desktop, for each tested page; the header check (print the response headers of the home page and of one image in demo mode); the structured-data validation result and how you validated; the last `npm run check` output; the title, description and h1 of each page; screenshots at 1440 and 375 of the hero, the System Finder (one result), a service page, `/contact` and the Service Request's last step; every place a `gen-` file is used; and a list of every DRAFT, placeholder and TODO item for Charlie to confirm or supply: real photos of himself, the crew, the trucks and the shop, and of boiler, tankless and plumbing jobs; the year the company started; the plumbing licence spelling (WSSC or WSSD); current Master Plumbers Association membership; financing terms; whether the office line takes texts and how fast requests are answered; the after-hours policy; the exact months of the three quoted reviews; the Google Business Profile URL; whether to show charlie@clhibbard.com.
