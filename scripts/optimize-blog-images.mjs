/* ============================================
   Moves images embedded as Base64 in blog posts into real files.

   A Base64 image is part of the HTML, so the browser has to download
   every picture before it can show the first line of text, and none of
   it can be cached separately or sized for a phone. This script finds
   <img src="data:image/..."> in blog/*.html, writes each image as
   AVIF and WebP at 720px and 1200px wide (never larger than the
   original) to public/images/blog/<post>/, and replaces the tag with a
   responsive <picture>. The first image of a post is the likely LCP
   element, so it loads eagerly with high priority; the rest load lazily.

   Safe to re-run: only data: URIs are touched.

   Usage:   npm run images:blog            (all posts)
            node scripts/optimize-blog-images.mjs blog/some-post.html
============================================ */

import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const WIDTHS = [720, 1200];
// The article column is max-w-3xl (768px) inside 1rem page padding
const SIZES = "(max-width: 800px) calc(100vw - 2rem), 768px";

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : (await readdir(join(ROOT, "blog"))).filter((f) => f.endsWith(".html")).map((f) => join("blog", f));

const IMG = /<img\b([^>]*?)\bsrc="data:image\/(?:jpeg|jpg|png|webp|avif|gif);base64,([A-Za-z0-9+/=]+)"([^>]*)>/g;

function attr(all, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`).exec(all);
  return m ? m[1] : null;
}

let total = 0;
for (const rel of files) {
  const path = join(ROOT, rel);
  const slug = basename(rel, ".html");
  let html = await readFile(path, "utf8");
  const before = Buffer.byteLength(html);
  const matches = [...html.matchAll(IMG)];
  if (!matches.length) continue;

  const outDir = join(ROOT, "public/images/blog", slug);
  await mkdir(outDir, { recursive: true });

  // Count every <img> before this one, so "first image" means first in the post
  let replaced = html;
  for (const [index, m] of matches.entries()) {
    const [tag, pre, b64, post] = m;
    const attrs = `${pre} ${post}`;
    const alt = attr(attrs, "alt") || "";
    const input = Buffer.from(b64, "base64");
    const meta = await sharp(input).metadata();
    const n = index + 1;
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, meta.width)))];
    const height = (w) => Math.round((meta.height * w) / meta.width);

    for (const w of widths) {
      const pipeline = sharp(input).resize({ width: w, withoutEnlargement: true });
      await pipeline.clone().avif({ quality: 50, effort: 6 }).toFile(join(outDir, `${n}-${w}.avif`));
      await pipeline.clone().webp({ quality: 72, effort: 6 }).toFile(join(outDir, `${n}-${w}.webp`));
    }

    const url = (w, ext) => `/public/images/blog/${slug}/${n}-${w}.${ext}`;
    const srcset = (ext) => widths.map((w) => `${url(w, ext)} ${w}w`).join(", ");
    const largest = widths[widths.length - 1];
    const first = index === 0;
    const loading = first ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';

    const picture =
      `<picture>` +
      `<source type="image/avif" srcset="${srcset("avif")}" sizes="${SIZES}" />` +
      `<source type="image/webp" srcset="${srcset("webp")}" sizes="${SIZES}" />` +
      `<img src="${url(largest, "webp")}" alt="${alt}" width="${largest}" height="${height(largest)}" ${loading} decoding="async" style="width:100%;height:auto" />` +
      `</picture>`;
    replaced = replaced.replace(tag, picture);
  }

  await writeFile(path, replaced);
  const after = Buffer.byteLength(replaced);
  total += matches.length;
  console.log(`${rel}: ${matches.length} images moved out, HTML ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
}
console.log(total ? `Done: ${total} images.` : "No embedded images found.");
