# Launch day checklist (SEO)

The demo runs in demo mode: every response carries `noindex, nofollow`, there is no sitemap and no `llms.txt`.
Live mode is one switch. Do these in order.

## 1. Replace every DRAFT and placeholder item first
The live build refuses to run while any remain (`scripts/live-guard.mjs` scans `app/`, `components/` and `lib/`
for `DRAFT` and `TODO` comments, uses of `<PlaceholderPhoto`, `Photo: ` labels and placeholder review text). Run `grep -rn "DRAFT\|TODO" app components lib` for the list,
or read the "to confirm" list in the final report.

## 2. Flip the switch in Vercel
- Set `NEXT_PUBLIC_SITE_MODE=live`.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain, with `https://` and no trailing slash.
- Redeploy, then confirm:
  - [ ] page source shows `<meta name="robots" content="index, follow">`
  - [ ] `curl -sI https://DOMAIN/` shows no `X-Robots-Tag` header
  - [ ] `https://DOMAIN/sitemap.xml` lists the 7 pages
  - [ ] `https://DOMAIN/robots.txt` lists the sitemap
  - [ ] `https://DOMAIN/llms.txt` returns the facts in Markdown
  - [ ] `https://DOMAIN/palette` returns 404
  - [ ] canonical links point at the real domain

## 3. Redirects from the old site (page by page, never everything to the home page)
Add to `next.config.ts` (`redirects()`, `permanent: true`):

| Old address | New address |
|---|---|
| `/heating` | `/heating-cooling` |
| `/plumbing` | `/plumbing` (same path, nothing to do) |
| `/contact` | `/contact` (same path, nothing to do) |
| `/estimate-request` | `/contact` |
| the two `/site/...` addresses | `/contact` |

Copy the exact `/site/...` paths from Search Console or the old sitemap before launch.

## 4. Google Business Profile and listings
- [ ] Point the Google Business Profile website link at the home page.
- [ ] Put the Google Business Profile URL in `lib/business.ts` (`links.google`) in place of the Maps search link.
- [ ] Same name, address and phone, character for character, on Google Business Profile, Apple Business, Bing Places, Yelp, the BBB and Houzz:
  - C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc.
  - 3913 Longfellow St, Hyattsville, MD 20781
  - (301) 864-4646

## 5. Search engines
- [ ] Verify the domain in Google Search Console; request indexing for the home page and the four service pages.
- [ ] Submit `/sitemap.xml` in Search Console and in Bing Webmaster Tools.
- [ ] Confirm the host's bot protection (Vercel firewall, any challenge mode) is not blocking Googlebot, Bingbot or AI search crawlers. Live `robots.txt` allows all crawlers.
- [ ] Redirect or retire the preview address so it does not compete with the real domain.

## 6. One honest line for the business
The site is technically complete: fast, accessible, one clear page per service, correct structured data.
From here, ranking depends mostly on your Google profile, more recent reviews, links from other sites and
consistent listings, not on the website.
