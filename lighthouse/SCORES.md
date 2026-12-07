# Lighthouse scores (7 December 2026, final build)

Lighthouse 13.7.0, headless Chromium (Playwright build 1243), `next start` production build on localhost:3000,
server warmed first (`npm run lh`). Mobile is Lighthouse's default Moto G profile with simulated slow 4G.

## Live mode (local only: `NEXT_PUBLIC_SITE_MODE=live`, `ALLOW_DRAFTS=1`), median of 3 runs

| Page | Device | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 | 60 ms |
| `/boilers-steam-heat` | mobile | 99 | 100 | 100 | 100 | 1.7 s | 0 | 70 ms |
| `/contact` | mobile | 100 | 100 | 100 | 100 | 0.8 s | 0 | 70 ms |
| `/` | desktop | 99 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/boilers-steam-heat` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |
| `/contact` | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 | 0 ms |

## Demo mode (default), single run

| Page | Device | Performance | Accessibility | Best Practices | SEO | Failing SEO audit |
|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 69 | is-crawlable (noindex, by design) |
| `/boilers-steam-heat` | mobile | 99 | 100 | 100 | 69 | is-crawlable |
| `/contact` | mobile | 100 | 100 | 100 | 69 | is-crawlable |
| `/` | desktop | 99 | 100 | 100 | 69 | is-crawlable |
| `/boilers-steam-heat` | desktop | 100 | 100 | 100 | 69 | is-crawlable |
| `/contact` | desktop | 100 | 100 | 100 | 69 | is-crawlable |
