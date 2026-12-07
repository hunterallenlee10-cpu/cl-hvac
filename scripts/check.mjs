// npm run check: crawls the production build and fails on spec violations.
// Starts `next start` on a spare port unless CHECK_URL is given.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { parse } from "node-html-parser";

const LIVE = process.env.NEXT_PUBLIC_SITE_MODE === "live";
const PORT = 3123;
let base = process.env.CHECK_URL;
let server;

const biz = readFileSync("lib/business.ts", "utf8");
const PHONE = biz.match(/display: "(\(\d{3}\) \d{3}-\d{4})"/)[1];
const E164 = biz.match(/e164: "(\+\d+)"/)[1];
const EMAIL = biz.match(/email: "([^"]+)"/)[1];
const STREET = biz.match(/street: "([^"]+)"/)[1];
const ZIP = biz.match(/postalCode: "(\d+)"/)[1];

const seeds = [
  "/",
  "/services",
  "/boilers-steam-heat",
  "/tankless-water-heaters",
  "/plumbing",
  "/heating-cooling",
  "/contact",
  "/robots.txt",
  "/sitemap.xml",
];

const errors = [];
const warn = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

async function start() {
  if (base) return;
  base = `http://localhost:${PORT}`;
  server = spawn("npx", ["next", "start", "-p", String(PORT)], { stdio: "ignore", env: process.env, detached: true });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(base + "/robots.txt");
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("server did not start");
}

const visited = new Map(); // path -> status
const htmlPages = new Map(); // path -> {html, headers}
const queue = [...seeds];

function flat(node, skip = "script,style,noscript,template") {
  const out = [];
  const skipSet = new Set(skip.split(","));
  (function walk(n) {
    if (n.nodeType === 3) out.push(n.text);
    else if (n.nodeType === 1 && skipSet.has(n.rawTagName?.toLowerCase())) return;
    else n.childNodes?.forEach(walk);
  })(node);
  return out.join(" ").replace(/\s+/g, " ").trim();
}
function textOf(root) {
  return flat(root.querySelector("body") || root);
}

async function crawl() {
  while (queue.length) {
    const p = queue.shift();
    if (visited.has(p)) continue;
    let res;
    try {
      res = await fetch(base + p, { redirect: "manual" });
    } catch (e) {
      visited.set(p, 0);
      fail(p, `fetch failed ${e.message}`);
      continue;
    }
    visited.set(p, res.status);
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("text/html")) {
      const html = await res.text();
      htmlPages.set(p, { html, headers: res.headers, status: res.status });
      const root = parse(html);
      for (const a of root.querySelectorAll("a[href]")) {
        const href = a.getAttribute("href");
        if (href.startsWith("/") && !href.startsWith("//")) {
          const clean = href.split("#")[0].split("?")[0] || "/";
          if (!visited.has(clean)) queue.push(clean);
        }
      }
      for (const el of root.querySelectorAll("img[src], source[src], link[rel=preload][href], link[rel=icon][href], link[rel=apple-touch-icon][href]")) {
        const src = el.getAttribute("src") || el.getAttribute("href");
        if (src && src.startsWith("/") && !src.startsWith("//") && !visited.has(src)) queue.push(src);
      }
    } else {
      await res.arrayBuffer();
    }
  }
}

function checkPage(p, { html, headers, status }) {
  const root = parse(html);
  const text = textOf(root);
  const isNotFound = status === 404;

  // 1. exactly one h1
  const h1s = root.querySelectorAll("h1");
  if (h1s.length !== 1) fail(p, `${h1s.length} h1 elements`);

  // 3. template leftovers
  for (const bad of [/\{\{|\}\}/, /\{[a-zA-Z]+\}/, /lorem/i, /\bundefined\b/, /\bNaN\b/, /\[object /]) {
    if (bad.test(text)) fail(p, `template leftover ${bad} in text`);
  }

  // 4. em dashes and double hyphens in text and readable attributes
  const attrs = root
    .querySelectorAll("[alt], [title], [aria-label], meta[content]")
    .flatMap((n) => [n.getAttribute("alt"), n.getAttribute("title"), n.getAttribute("aria-label"), n.tagName === "META" ? n.getAttribute("content") : null])
    .filter(Boolean)
    .join(" | ");
  const titleText = root.querySelector("title")?.text || "";
  for (const [label, s] of [["text", text], ["attributes", attrs], ["title", titleText]]) {
    if (s.includes("—")) fail(p, `em dash in ${label}`);
    if (/--/.test(s)) fail(p, `"--" in ${label}: ${s.slice(Math.max(0, s.indexOf("--") - 30), s.indexOf("--") + 30)}`);
  }

  // 5. images and video
  for (const img of root.querySelectorAll("img")) {
    if (!img.hasAttribute("alt")) fail(p, `img without alt: ${img.getAttribute("src")}`);
    if (!img.getAttribute("width") || !img.getAttribute("height"))
      fail(p, `img without width/height: ${img.getAttribute("src")}`);
  }
  for (const v of root.querySelectorAll("video")) {
    if (!v.getAttribute("width") || !v.getAttribute("height")) fail(p, "video without width/height");
  }

  // 6. name, address, phone exactly as lib/business.ts
  for (const m of text.matchAll(/\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}\b/g)) {
    if (m[0] !== PHONE) fail(p, `phone "${m[0]}" differs from ${PHONE}`);
  }
  for (const a of root.querySelectorAll("a[href^=tel]")) {
    const href = a.getAttribute("href");
    const num = href.replace(/^tel:/, "").split(/[?&]/)[0];
    if (num !== E164) fail(p, `${href} differs from ${E164}`);
  }
  // The office line takes calls only: no text links, no "text us" wording.
  if (root.querySelectorAll("a[href^=sms]").length) fail(p, "sms link found: the office has no text number");
  if (/\btext (us|the office|my request)\b|\bor text\b|\btakes texts\b/i.test(text)) fail(p, "text-message wording found: the office has no text number");
  for (const m of text.matchAll(/[\w.+-]+@[\w-]+\.[\w.]+/g)) {
    if (m[0].replace(/\.$/, "") !== EMAIL) fail(p, `email "${m[0]}" differs from ${EMAIL}`);
  }
  for (const a of root.querySelectorAll("a[href^=mailto]")) {
    const to = a.getAttribute("href").slice(7).split("?")[0];
    if (to !== EMAIL) fail(p, `mailto ${to} differs`);
  }
  for (const m of text.matchAll(/\d+\s+Longfellow\s+\w+/g)) if (m[0] !== STREET) fail(p, `address "${m[0]}" differs`);
  for (const m of text.matchAll(/Hyattsville,?\s+MD,?\s+(\d{5})/g)) if (m[1] !== ZIP) fail(p, `zip ${m[1]} differs`);
  // "CL Hibbard" only inside a quoted review
  const noQuoteText = flat(root.querySelector("body") || root, "script,style,noscript,template,blockquote");
  if (/\bCL Hibbard\b/.test(noQuoteText)) fail(p, `"CL Hibbard" outside a quote`);
  // never-claim words
  for (const bad of [/24\/7/, /\bemergency service/i, /same[- ]day/i, /\b#1\b/, /\bthe best\b|\bnumber one\b/i, /revolutionary|cutting-edge|seamless|elevate|unparalleled/i]) {
    if (bad.test(noQuoteText)) fail(p, `forbidden claim ${bad}`);
  }
  // footer credit
  if (!text.includes("Built and operated by Lee Enterprises Unlimited.")) fail(p, "footer credit missing");

  // robots and mode
  const robots = root.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
  const xr = headers.get("x-robots-tag");
  if (LIVE) {
    if (!isNotFound && !/index, follow/.test(robots)) fail(p, `live robots meta "${robots}"`);
    if (xr) fail(p, `live X-Robots-Tag present: ${xr}`);
    for (const bad of [/\bDRAFT\b/, /\bTODO\b/, /placeholder/i, /\bPhoto: /])
      if (bad.test(html)) fail(p, `live mode marker ${bad} remains`);
  } else {
    if (!/noindex/.test(robots)) fail(p, `demo robots meta "${robots}"`);
    if (!xr || !/noindex/.test(xr)) fail(p, "demo X-Robots-Tag missing");
  }

  // metadata basics
  if (!isNotFound) {
    const canonical = root.querySelectorAll('link[rel="canonical"]');
    if (canonical.length !== 1) fail(p, `${canonical.length} canonical links`);
    const desc = root.querySelector('meta[name="description"]')?.getAttribute("content");
    if (!desc) fail(p, "no meta description");
    if (!root.querySelector('meta[property="og:image"]')) fail(p, "no og:image");
    if (root.querySelector("html")?.getAttribute("lang") !== "en") fail(p, "html lang not en");
  }
  // JSON-LD parses
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const j = JSON.parse(s.text);
      if (JSON.stringify(j).includes("aggregateRating") || JSON.stringify(j).includes('"review"'))
        fail(p, "review or rating markup present");
    } catch (e) {
      fail(p, `JSON-LD does not parse: ${e.message}`);
    }
  }
  return { title: titleText, desc: root.querySelector('meta[name="description"]')?.getAttribute("content"), h1: h1s[0] ? flat(h1s[0]) : "" };
}

try {
  await start();
  await crawl();
  // 404 page
  const nf = await fetch(base + "/this-page-does-not-exist");
  if (nf.status !== 404) fail("/this-page-does-not-exist", `status ${nf.status}, expected 404`);
  htmlPages.set("/this-page-does-not-exist", { html: await nf.text(), headers: nf.headers, status: nf.status });
  // palette per mode
  const pal = await fetch(base + "/palette");
  if (LIVE && pal.status !== 404) fail("/palette", `live status ${pal.status}, expected 404`);
  if (!LIVE && pal.status !== 200) fail("/palette", `demo status ${pal.status}`);
  // llms.txt per mode
  const llms = await fetch(base + "/llms.txt");
  if (LIVE && llms.status !== 200) fail("/llms.txt", `live status ${llms.status}`);
  if (!LIVE && llms.status === 200) fail("/llms.txt", "served in demo mode");
  // image header check in demo
  const imgPath = [...visited.keys()].find((k) => k.startsWith("/_next/image") || k.endsWith(".jpg") || k.endsWith(".png"));
  if (imgPath) {
    const r = await fetch(base + imgPath);
    const xr = r.headers.get("x-robots-tag");
    if (!LIVE && !/noindex/.test(xr || "")) fail(imgPath, "demo image without X-Robots-Tag");
    if (LIVE && xr) fail(imgPath, "live image has X-Robots-Tag");
  }

  for (const [p, s] of visited) if (s !== 200 && !(p === "/sitemap.xml")) fail(p, `status ${s}`);

  const seen = { title: new Map(), desc: new Map() };
  const table = [];
  for (const [p, page] of htmlPages) {
    const r = checkPage(p, page);
    if (page.status === 200) {
      for (const k of ["title", "desc"]) {
        if (seen[k].has(r[k])) fail(p, `duplicate ${k} with ${seen[k].get(r[k])}`);
        seen[k].set(r[k], p);
      }
      table.push([p, r.title, r.title.length, r.h1]);
    }
  }
  console.log(`Mode: ${LIVE ? "live" : "demo"}. Crawled ${visited.size} URLs, ${htmlPages.size} HTML pages.`);
  for (const [p, t, n, h] of table) console.log(`  ${p.padEnd(26)} ${String(n).padStart(3)}  ${t}\n${" ".repeat(33)}h1: ${h}`);
  for (const w of warn) console.log("WARN", w);
  if (errors.length) {
    console.log(`\nFAILED: ${errors.length} problem(s)`);
    for (const e of errors) console.log("  x", e);
    process.exitCode = 1;
  } else {
    console.log("\nPASSED: one h1 per page, links resolve, no template leftovers, no em dashes or --, images sized with alt, NAP matches lib/business.ts, robots match mode.");
  }
} finally {
  if (server) try { process.kill(-server.pid); } catch {}
}
