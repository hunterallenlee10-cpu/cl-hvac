// Live build guard: a live build fails while any DRAFT item, placeholder or TODO marker remains.
// ALLOW_DRAFTS=1 lets Hunter preview live mode locally (Lighthouse, headers) before launch. Never set it on Vercel.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

if (process.env.NEXT_PUBLIC_SITE_MODE !== "live") process.exit(0);

const roots = ["app", "components", "lib"];
// Real markers only: DRAFT and TODO comments, any use of the labelled photo placeholder, placeholder review text.
// (The .placeholder CSS class and Tailwind's placeholder: input variant are styling, not content.)
const markers = [/\bDRAFT\b/, /\bTODO\b/, /<PlaceholderPhoto\b/, /Photo: /, /placeholder review/i];
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mdx?)$/.test(name)) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (markers.some((m) => m.test(line))) hits.push(`${p}:${i + 1}: ${line.trim().slice(0, 110)}`);
        });
    }
  }
}
roots.forEach(walk);

if (hits.length) {
  console.log(`\nLive build guard: ${hits.length} DRAFT / placeholder / TODO marker(s) remain:\n`);
  hits.forEach((h) => console.log("  " + h));
  if (process.env.ALLOW_DRAFTS === "1") {
    console.log("\nALLOW_DRAFTS=1 is set: continuing for a local live-mode preview only. Do not launch this build.\n");
    process.exit(0);
  }
  console.log("\nReplace them (see SEO-LAUNCH.md), then build again.\n");
  process.exit(1);
}
console.log("Live build guard: clean.");
