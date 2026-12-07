// Lighthouse on a running production server: mobile and desktop, on one page of each type.
// Usage: node scripts/lighthouse.mjs [baseUrl] [label]   (start the server first: npm run build && npm start)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3000";
const label = process.argv[3] || "run";
const chrome = ["/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", "/opt/pw-browsers/chromium"].find((p) => existsSync(p));
const bin = "node_modules/.bin/lighthouse";
const pages = (process.env.LH_PAGES || "/,/boilers-steam-heat,/contact").split(",");
mkdirSync("lighthouse", { recursive: true });

// Warm the server first: next/image optimises each size on first request, which a cold run would measure.
for (const p of pages) {
  const html = await (await fetch(base + p)).text();
  const urls = new Set([...html.matchAll(/\/_next\/image\?[^\s"',]+/g)].map((m) => m[0].replace(/&amp;/g, "&")));
  for (const u of urls) for (const accept of ["image/avif", "image/webp"]) await fetch(base + u, { headers: { accept } });
}
const runs = Number(process.env.LH_RUNS || 1);

const version = execFileSync(bin, ["--version"]).toString().trim();
console.log(`Lighthouse ${version}, Chromium at ${chrome}, ${base}, ${label}\n`);
const rows = [];
for (const formFactor of ["mobile", "desktop"]) {
  for (const p of pages) {
    const name = `${label}-${formFactor}-${p === "/" ? "home" : p.slice(1)}`;
    const results = [];
    for (let i = 0; i < runs; i++) {
    const out = `lighthouse/${name}${runs > 1 ? "-" + (i + 1) : ""}.json`;
    const args = [
      base + p,
      "--quiet",
      "--output=json",
      `--output-path=${out}`,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
    ];
    if (formFactor === "desktop") args.push("--preset=desktop");
    execFileSync(bin, args, { env: { ...process.env, CHROME_PATH: chrome }, stdio: ["ignore", "ignore", "inherit"] });
    results.push(JSON.parse(readFileSync(out, "utf8")));
    }
    // median run by performance score
    results.sort((a, b) => a.categories.performance.score - b.categories.performance.score);
    const r = results[Math.floor(results.length / 2)];
    const s = (k) => Math.round(r.categories[k].score * 100);
    const failed = Object.values(r.categories)
      .flatMap((c) => c.auditRefs.filter((a) => a.weight > 0).map((a) => r.audits[a.id]))
      .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative")
      .map((a) => a.id);
    const m = r.audits;
    rows.push({
      page: p,
      ...(runs > 1 ? { runs: results.map((x) => Math.round(x.categories.performance.score * 100)).join("/") } : {}),
      formFactor,
      perf: s("performance"),
      a11y: s("accessibility"),
      bp: s("best-practices"),
      seo: s("seo"),
      lcp: m["largest-contentful-paint"].displayValue,
      cls: m["cumulative-layout-shift"].displayValue,
      tbt: m["total-blocking-time"].displayValue,
      failed: [...new Set(failed)].join(", "),
    });
  }
}
console.table(rows);
