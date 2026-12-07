// Walks the inline Service Request on /contact to its honest last step at 1440 and 375, plus the modal from a service page.
// Usage: node scripts/request-test.mjs [baseUrl]   (server must be running)
import { chromium } from "playwright";
import { existsSync, mkdirSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3000";
const exe = ["/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", "/opt/pw-browsers/chromium"].find((p) => existsSync(p));
mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
let fail = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? "ok  " : "FAIL"} ${msg}`);
  if (!cond) fail++;
};

for (const [w, h] of [
  [1440, 900],
  [375, 812],
]) {
  const phone = w < 500;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  await page.goto(base + "/contact", { waitUntil: "load" });
  const form = page.locator("#request");
  await form.getByRole("button", { name: "Boiler", exact: true }).click();
  ok(await form.getByText("Step 2 of 3").isVisible(), `${w}: step 2 after choosing Boiler`);
  await form.getByRole("button", { name: "Noisy or knocking" }).click();
  await form.getByLabel("Where is the job?").selectOption("Riverdale");
  await form.getByRole("button", { name: "Next" }).click();
  // friendly error on an empty phone
  await form.getByRole("button", { name: "Review" }).click();
  ok((await form.locator('[aria-invalid="true"]').count()) > 0, `${w}: empty fields flagged`);
  await form.getByLabel("Your name").fill("Pat Doe");
  await form.getByLabel(/phone/i).first().fill("3015550100");
  await form.getByRole("button", { name: "Morning" }).click();
  await form.getByRole("button", { name: "Review" }).click();
  ok(await form.getByText("Ready to send").isVisible(), `${w}: review step`);
  const body = await form.innerText();
  ok(/Service request: Boiler, Noisy or knocking, Riverdale\./.test(body.replace(/\s+/g, " ")), `${w}: message built from the answers`);
  await form.screenshot({ path: `screenshots/request-last-step-${w}.png` });
  if (phone) {
    // The office line takes calls only: phones send the request by email, never by text.
    ok((await page.locator("a[href^='sms:']").count()) === 0, `${w}: no sms links on the page`);
    const mail = form.getByRole("link", { name: "Email my request" });
    const href = await mail.getAttribute("href");
    ok(href?.startsWith("mailto:info@clhibbard.com?subject=Service%20request&body=Service%20request"), `${w}: mailto link`);
    ok(await form.getByRole("button", { name: "Copy my request" }).isVisible(), `${w}: copy button`);
    ok(!(await form.getByText("Your email is ready to send.").isVisible()), `${w}: no success before the tap`);
    await page.evaluate(() => document.addEventListener("click", (e) => e.target.closest("a[href^='mailto:']") && e.preventDefault(), true));
    await mail.click();
    ok(await form.getByText("Your email is ready to send.").isVisible(), `${w}: success after the tap`);
  } else {
    ok(await form.getByRole("button", { name: "Copy my request" }).isVisible(), `${w}: copy button`);
    const mail = await form.getByRole("link", { name: "Email my request" }).getAttribute("href");
    ok(mail?.startsWith("mailto:info@clhibbard.com?subject=Service%20request&body=Service%20request"), `${w}: mailto link`);
    await form.getByRole("button", { name: "Copy my request" }).click();
    ok(await form.getByRole("heading", { name: "Copied." }).waitFor({ timeout: 3000 }).then(() => true, () => false), `${w}: copied state`);
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    ok(clip.startsWith("Service request: Boiler"), `${w}: clipboard holds the message`);
  }
  ok(await form.getByRole("link", { name: /Call/ }).first().isVisible(), `${w}: call link present`);

  // modal from a service page: prefilled category, Esc closes, focus returns
  await page.goto(base + "/plumbing", { waitUntil: "load" });
  const opener = page.locator("[data-hero-cta]").getByRole("button", { name: phone ? "Or request service online" : "Request service" });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  ok(await dialog.getByText("Step 2 of 3").isVisible(), `${w}: plumbing modal opens at step 2`);
  // walk the modal to its last step for the report screenshot
  await dialog.getByRole("button", { name: "Faucet or fixture" }).click();
  await dialog.getByLabel("Where is the job?").selectOption("Hyattsville");
  await dialog.getByRole("button", { name: "Next" }).click();
  await dialog.getByLabel("Your name").fill("Pat Doe");
  await dialog.getByLabel(/phone/i).first().fill("3015550100");
  await dialog.getByRole("button", { name: "Any time" }).click();
  await dialog.getByRole("button", { name: "Review" }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `screenshots/request-modal-last-step-${w}.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  ok(!(await dialog.isVisible()), `${w}: Esc closes`);
  ok(await opener.evaluate((el) => el === document.activeElement), `${w}: focus back on opener`);
  await ctx.close();
}
await browser.close();
console.log(fail ? `${fail} failure(s)` : "All request checks passed");
process.exit(fail ? 1 : 0);
