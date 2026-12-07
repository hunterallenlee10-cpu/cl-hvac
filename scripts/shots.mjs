// Screenshots at 1440 and 375 for every page (or the paths given), into screenshots/.
// Usage: node scripts/shots.mjs [baseUrl] [path ...]   (server must be running)
import { chromium } from "playwright";
import { mkdirSync, existsSync } from "node:fs";

const base = process.argv[2] && process.argv[2].startsWith("http") ? process.argv[2] : "http://localhost:3000";
const rest = process.argv.slice(process.argv[2]?.startsWith("http") ? 3 : 2);
const paths = rest.length
  ? rest
  : ["/", "/services", "/boilers-steam-heat", "/tankless-water-heaters", "/plumbing", "/heating-cooling", "/contact", "/palette"];

const exe = ["/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", "/opt/pw-browsers/chromium"].find((p) => existsSync(p));
mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const full = process.env.FULL !== "0";
const dpr = Number(process.env.DPR || 1);

for (const [w, h, tag] of [
  [1440, 900, "1440"],
  [375, 812, "375"],
]) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: dpr,
    isMobile: w < 500,
    hasTouch: w < 500,
    reducedMotion: process.env.REDUCED ? "reduce" : "no-preference",
  });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "load" });
    await page.waitForTimeout(Number(process.env.WAIT || 2400));
    const name = (p === "/" ? "home" : p.slice(1).replace(/\//g, "_")) + `-${tag}`;
    // fold
    await page.screenshot({ path: `screenshots/${name}-fold.png` });
    if (full) {
      // scroll through so scroll-driven reveals settle, then capture the full page
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      // Scroll-driven reveals sit at their start state outside the viewport; show everything for the full capture.
      await page.addStyleTag({ content: ".reveal{animation:none!important;opacity:1!important;transform:none!important}" });
      await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = "eager")));
      await page.waitForTimeout(800);
      await page.screenshot({ path: `screenshots/${name}-full.png`, fullPage: true });
    }
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) console.log(`OVERFLOW ${p} at ${w}: scrollWidth ${sw}`);
    console.log("shot", name);
  }
  await ctx.close();
}
await browser.close();
