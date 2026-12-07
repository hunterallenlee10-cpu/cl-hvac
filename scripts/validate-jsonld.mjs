// Structured-data check. validator.schema.org now sits behind reCAPTCHA, so this parses every JSON-LD block
// on every page and checks it against the official schema.org vocabulary (types exist, every property exists
// and applies to the type or a parent type) plus Google's required properties for each type we use.
// Usage: node scripts/validate-jsonld.mjs [baseUrl]   (server must be running)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parse } from "node-html-parser";

const base = process.argv[2] || "http://localhost:3000";
const VOCAB = "assets/schema/schemaorg-current-https.jsonld";
if (!existsSync(VOCAB)) {
  mkdirSync("assets/schema", { recursive: true });
  const r = await fetch("https://schema.org/version/latest/schemaorg-current-https.jsonld");
  writeFileSync(VOCAB, await r.text());
}
const graph = JSON.parse(readFileSync(VOCAB, "utf8"))["@graph"];
const asArr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
const types = new Map(); // name -> parents
const props = new Map(); // name -> domain types
for (const n of graph) {
  const id = n["@id"].replace("schema:", "");
  const t = asArr(n["@type"]);
  if (t.includes("rdfs:Class")) types.set(id, asArr(n["rdfs:subClassOf"]).map((p) => p["@id"].replace("schema:", "")));
  if (t.includes("rdf:Property")) props.set(id, asArr(n["schema:domainIncludes"]).map((p) => p["@id"].replace("schema:", "")));
}
const ancestors = (t, seen = new Set()) => {
  if (seen.has(t)) return seen;
  seen.add(t);
  for (const p of types.get(t) || []) ancestors(p, seen);
  return seen;
};

const pages = ["/", "/services", "/boilers-steam-heat", "/tankless-water-heaters", "/plumbing", "/heating-cooling", "/contact"];
const required = {
  Plumber: ["name", "address", "telephone", "url"],
  HVACBusiness: ["name", "address", "telephone", "url"],
  Service: ["name", "serviceType", "provider", "url"],
  BreadcrumbList: ["itemListElement"],
  ListItem: ["position", "name", "item"],
  PostalAddress: ["streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"],
  GeoCoordinates: ["latitude", "longitude"],
  OpeningHoursSpecification: ["dayOfWeek", "opens", "closes"],
};
let problems = 0;
const bad = (where, msg) => {
  problems++;
  console.log(`  x ${where}: ${msg}`);
};

function check(node, where) {
  if (Array.isArray(node)) return node.forEach((n, i) => check(n, `${where}[${i}]`));
  if (!node || typeof node !== "object") return;
  const ts = asArr(node["@type"]);
  for (const t of ts) if (!types.has(t)) bad(where, `unknown type ${t}`);
  const allowed = new Set(ts.flatMap((t) => [...ancestors(t)]));
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith("@")) continue;
    if (/rating|review/i.test(k)) bad(where, `forbidden property ${k}`);
    if (!props.has(k)) bad(where, `unknown property ${k}`);
    else if (ts.length && !props.get(k).some((d) => allowed.has(d))) bad(where, `${k} does not apply to ${ts.join("+")}`);
    if (typeof v === "string" && /^(url|item|logo|image|@id)$/.test(k) && !/^https?:\/\//.test(v)) bad(where, `${k} is not absolute`);
    check(v, `${where}.${k}`);
  }
  for (const t of ts) for (const r of required[t] || []) if (node[r] == null) bad(where, `${t} missing ${r}`);
}

for (const p of pages) {
  const html = await (await fetch(base + p)).text();
  const root = parse(html);
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute("href");
  const blocks = root.querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.textContent));
  const kinds = blocks.map((b) => asArr(b["@type"]).join("+"));
  console.log(`${p}  ${kinds.join(", ")}`);
  blocks.forEach((b, i) => {
    if (b["@context"] !== "https://schema.org") bad(`${p} #${i}`, "missing @context");
    check(b, `${p} #${i}`);
    if (b["@type"] === "BreadcrumbList") {
      const items = b.itemListElement;
      items.forEach((it, j) => it.position !== j + 1 && bad(p, `breadcrumb position ${it.position} at ${j}`));
      if (items.at(-1).item !== canonical) bad(p, `last breadcrumb ${items.at(-1).item} is not the canonical ${canonical}`);
    }
  });
  const want = p === "/" || p === "/contact" ? "Plumber+HVACBusiness" : p === "/services" ? null : "Service";
  if (want && !kinds.includes(want)) bad(p, `no ${want} block`);
  if (p !== "/" && !kinds.includes("BreadcrumbList")) bad(p, "no BreadcrumbList");
  if (/aggregateRating|"review"/i.test(JSON.stringify(blocks))) bad(p, "review or rating markup");
}
console.log(problems ? `\n${problems} structured-data problem(s)` : "\nStructured data valid: every type and property exists in schema.org, required properties present, URLs absolute, no review or rating markup.");
process.exit(problems ? 1 : 0);
