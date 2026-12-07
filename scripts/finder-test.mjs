// Drives the System Finder through every path (mouse) and one path by keyboard. Screenshots one result.
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
const expected = {
  "Cast-iron radiators>One pipe>Yes": "one-pipe steam",
  "Cast-iron radiators>One pipe>No": "one-pipe steam",
  "Cast-iron radiators>Two pipes>No": "two-pipe steam or hot water",
  "Cast-iron radiators>Two pipes>Not sure": "two-pipe steam or hot water",
  "Cast-iron radiators>Two pipes>Yes": "radiator heat, steam or hot water",
  "Cast-iron radiators>Not sure": "radiator heat, steam or hot water",
  "Baseboard along the wall": "hot water baseboard",
  "Vents in the floor or ceiling": "forced air",
  "Warm floors, nothing visible": "radiant in-floor",
};
let bad = 0;
for (const [w, tag] of [[1440, "1440"], [375, "375"]]) {
  const page = await b.newPage({ viewport: { width: w, height: 900 } });
  await page.goto(base + "/", { waitUntil: "load" });
  for (const [path, want] of Object.entries(expected)) {
    const finder = page.locator("#system-finder");
    if (await finder.getByRole("button", { name: "Start over" }).count()) await finder.getByRole("button", { name: "Start over" }).click();
    for (const step of path.split(">")) {
      await finder.getByRole("radio", { name: step, exact: true }).click();
      await page.waitForTimeout(350);
    }
    const h = await finder.locator('[id^="result-"] h3').innerText();
    const ok = h.toLowerCase().includes(want);
    if (!ok) bad++;
    console.log(`${tag} ${ok ? "ok " : "BAD"} ${path} -> ${h}`);
  }
  // open request from the result
  await page.locator("#system-finder").getByRole("button", { name: /Request service for my/ }).click();
  await page.waitForTimeout(800);
  const dlg = await page.locator("dialog[open]").innerText();
  console.log(tag, "dialog prefilled:", /radiant floor heat/.test(dlg) ? "yes" : "NO", "| step:", (dlg.match(/Step \d of 3/) || [""])[0]);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  // keyboard path
  const finder = page.locator("#system-finder");
  await finder.getByRole("button", { name: "Start over" }).click();
  await page.waitForTimeout(200);
  await finder.getByRole("radio").first().focus();
  await page.keyboard.press("Enter"); // radiators
  await page.waitForTimeout(400);
  await finder.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowRight"); // two pipes
  await page.keyboard.press("Space");
  await page.waitForTimeout(400);
  await finder.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowRight"); // No
  await page.keyboard.press("Enter");
  await page.waitForTimeout(1200);
  const kh = await finder.locator('[id^="result-"] h3').innerText();
  console.log(tag, "keyboard path ->", kh, "| focused:", await page.evaluate(() => document.activeElement?.id));
  await finder.locator('[id^="result-"]').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `screenshots/finder-result-${tag}.png`, fullPage: false });
  await finder.getByRole("button", { name: "Start over" }).click();
  await page.waitForTimeout(400);
  await finder.scrollIntoViewIfNeeded();
  await page.screenshot({ path: `screenshots/finder-step1-${tag}.png` });
  await page.close();
}
await b.close();
if (bad) { console.log(`${bad} wrong results`); process.exit(1); }
