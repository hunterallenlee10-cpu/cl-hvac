import { chromium } from "playwright";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
const p = await b.newPage({ viewport: { width: 375, height: 812 } });
await p.goto(process.argv[2] || "http://localhost:3000/");
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => [...document.querySelectorAll("body *")].map(e => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.right > 380).slice(0, 8).map(([e, r]) => `${e.tagName}.${(e.className?.baseVal ?? e.className).toString().slice(0, 60)} right=${Math.round(r.right)}`).join("\n")));
await b.close();
