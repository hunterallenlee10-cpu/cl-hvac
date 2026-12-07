// Keyboard-only pass and 200% zoom pass (section 10). Server must be running.
// Keyboard: Tab through each page; every stop must show a focus ring, be on screen, and (on phones) sit clear of the sticky bar.
// Zoom: 1440 at 200% is a 720px CSS viewport; also 320px (400% reflow). No horizontal scroll allowed.
import { chromium } from "playwright";
import { existsSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3000";
const exe = ["/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", "/opt/pw-browsers/chromium"].find((p) => existsSync(p));
const pages = ["/", "/services", "/boilers-steam-heat", "/tankless-water-heaters", "/plumbing", "/heating-cooling", "/contact"];
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
let fail = 0;

for (const [w, h, phone] of [
  [1440, 900, false],
  [375, 812, true],
]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "load" });
    const stops = [];
    for (let i = 0; i < 120; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const ring = (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== "none";
        const bar = document.querySelector("[data-sticky-bar]") || document.querySelector(".fixed.inset-x-0.bottom-0");
        const barTop = bar && bar.getAttribute("aria-hidden") !== "true" && bar.getBoundingClientRect().height > 0 ? bar.getBoundingClientRect().top : Infinity;
        const label = (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().replace(/\s+/g, " ").slice(0, 40);
        return { label, ring, onScreen: r.bottom > 0 && r.top < innerHeight, covered: r.bottom > barTop + 1 && !(bar && bar.contains(el)), footer: !!el.closest("footer") };
      });
      if (!info) continue;
      stops.push(info);
      if (info.footer && stops.filter((s) => s.footer).length > 12) break;
    }
    const bad = stops.filter((s) => !s.ring || !s.onScreen || s.covered);
    if (bad.length) fail += bad.length;
    console.log(`${w} ${p}: ${stops.length} tab stops, first "${stops[0]?.label}"${bad.length ? `, PROBLEMS: ${JSON.stringify(bad.slice(0, 5))}` : ", all with a visible ring, on screen, clear of the sticky bar"}`);
  }
  await ctx.close();
}

for (const [w, label] of [
  [720, "1440 at 200%"],
  [320, "320px reflow"],
]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  const over = [];
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "load" });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) over.push(`${p} (${sw}px)`);
  }
  if (over.length) fail += over.length;
  console.log(`${label}: ${over.length ? "horizontal scroll on " + over.join(", ") : "no horizontal scroll on any page"}`);
  await page.goto(base + "/", { waitUntil: "load" });
  await page.screenshot({ path: `/tmp/claude-0/s/536121303948/scratchpad/zoom-${w}.png` });
  await ctx.close();
}
await browser.close();
console.log(fail ? `${fail} problem(s)` : "Keyboard and zoom passes clean.");
process.exit(fail ? 1 : 0);
