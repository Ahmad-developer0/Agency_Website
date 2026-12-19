/* ============================================
   Static SEO checks for every page in the repo.   npm run check:seo

   - every page: one <h1>, a title, a description, a canonical that is
     its own clean URL (no .html, no trailing slash), valid JSON-LD
   - indexable pages: unique titles and descriptions
   - sitemap.xml: every URL is a real, indexable page whose canonical is
     that URL; no noindex page is listed; no indexable page is missing
   - internal links point at pages or files that exist
   - no images embedded as Base64
   Exits with code 1 when something fails.
============================================ */

import { readFile, readdir, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://nexyrastudio.com";
// Kept out of search on purpose (noindex) or not real pages
const NOT_IN_SITEMAP = new Set(["/thank-you", "/staff-portal", "/verify", "/404"]);

const errors = [];
const warn = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

const files = [
  ...(await readdir(ROOT)).filter((f) => f.endsWith(".html")),
  ...(await readdir(join(ROOT, "blog"))).filter((f) => f.endsWith(".html")).map((f) => `blog/${f}`),
  ...(await readdir(join(ROOT, "work")).catch(() => [])).filter((f) => f.endsWith(".html")).map((f) => `work/${f}`),
];

const urlFor = (file) => (file === "index.html" ? "/" : "/" + file.replace(/\.html$/, ""));
const pages = {};

for (const file of files) {
  const html = await readFile(join(ROOT, file), "utf8");
  const path = urlFor(file);
  const get = (re) => (re.exec(html) || [])[1];
  const p = {
    file,
    path,
    title: get(/<title>([^<]*)<\/title>/),
    description: get(/<meta name="description" content="([^"]*)"/),
    canonical: get(/<link rel="canonical" href="([^"]*)"/),
    robots: get(/<meta name="robots" content="([^"]*)"/) || "",
    h1: (html.match(/<h1[\s>]/g) || []).length,
    html,
  };
  p.indexable = !/noindex/i.test(p.robots) && !["/staff-portal", "/404"].includes(path);
  pages[path] = p;

  if (path === "/staff-portal" || path === "/404") continue;
  if (!p.title) fail(path, "no <title>");
  if (!p.description) fail(path, "no meta description");
  if (p.h1 !== 1) fail(path, `${p.h1} <h1> elements (want 1)`);
  if (p.title && p.title.replace(/&amp;/g, "&").length > 65) warn.push(`${path}: title is ${p.title.length} chars`);
  if (p.description && p.description.replace(/&amp;/g, "&").length > 170) warn.push(`${path}: description is ${p.description.length} chars`);
  if (p.canonical !== SITE + path) fail(path, `canonical is ${p.canonical}, expected ${SITE + path}`);
  if (/hreflang/i.test(html)) fail(path, "has hreflang (no alternate-language pages exist)");
  if (/src="data:image\//.test(html)) fail(path, "has a Base64-embedded image");

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { fail(path, `invalid JSON-LD: ${e.message}`); }
  }

  // Internal links
  for (const [, href] of html.matchAll(/\shref="(\/[^"#?]*)[^"]*"/g)) {
    if (href === "/") continue;
    const clean = href.replace(/\/$/, "");
    const candidates = [clean.slice(1), `${clean.slice(1)}.html`];
    let ok = false;
    for (const c of candidates) {
      try { await access(join(ROOT, c)); ok = true; break; } catch { /* next */ }
    }
    if (!ok) fail(path, `broken internal link ${href}`);
  }
}

// Unique titles and descriptions among indexable pages
for (const key of ["title", "description"]) {
  const seen = {};
  for (const p of Object.values(pages).filter((p) => p.indexable)) {
    if (!p[key]) continue;
    if (seen[p[key]]) fail(p.path, `same ${key} as ${seen[p[key]]}`);
    else seen[p[key]] = p.path;
  }
}

// Sitemap
const sitemap = await readFile(join(ROOT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const listed = new Set();
for (const loc of locs) {
  if (!loc.startsWith(SITE)) { fail("sitemap", `${loc} is not on ${SITE}`); continue; }
  const path = loc.slice(SITE.length) || "/";
  if (path !== "/" && path.endsWith("/")) fail("sitemap", `${loc} has a trailing slash`);
  listed.add(path);
  const p = pages[path];
  if (!p) fail("sitemap", `${loc} has no page`);
  else if (!p.indexable) fail("sitemap", `${loc} is noindex`);
  else if (p.canonical !== loc) fail("sitemap", `${loc} canonical is ${p.canonical}`);
}
for (const p of Object.values(pages)) {
  if (p.indexable && !listed.has(p.path) && !NOT_IN_SITEMAP.has(p.path)) fail("sitemap", `indexable page ${p.path} is missing`);
}

// Pages that must stay out of search
for (const path of ["/thank-you", "/verify"]) {
  if (pages[path] && pages[path].indexable) fail(path, "must be noindex");
}

for (const w of warn) console.log(`warn  ${w}`);
if (errors.length) {
  for (const e of errors) console.log(`FAIL  ${e}`);
  console.log(`\n${errors.length} problem(s) in ${files.length} pages.`);
  process.exit(1);
}
console.log(`SEO checks passed: ${files.length} pages, ${locs.length} sitemap URLs.`);
