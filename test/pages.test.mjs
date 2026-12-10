import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { ADDRESS, FOOTER_LINKS, ORIGIN, PAGES, PHOTOS, SHARE_IMAGE } from "../scripts/site-facts.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const namesIn = (dir) => new Set(readdirSync(join(root, dir)));

test("shared facts are the one footer and the one share image", () => {
  const img = namesIn("img");
  assert.equal(img.has("redbean.jpg"), true);
  assert.equal(img.has("redbean.JPG"), false);
  for (const page of PAGES) {
    const html = read(page);
    const footer = html.slice(html.lastIndexOf("<footer"), html.lastIndexOf("</footer>"));
    assert.match(footer, new RegExp(ADDRESS.replace(/[|]/g, "\\|")));
    assert.equal(footer.includes("New York, NJ"), false);
    for (const [href] of FOOTER_LINKS) assert.match(footer, new RegExp(`href="${href}"`));
    assert.match(html, new RegExp(`rel="canonical" href="${ORIGIN.replace(".", "\\.")}`));
    assert.match(html, /<meta[^>]+name="description"/);
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:image"/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /href="favicon\.ico"/);
    assert.match(html, /src="site\.js"/);
    assert.equal(html.includes("setMenuState"), false);
    assert.equal(html.includes(".JPG"), false);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  }
  assert.match(read("index.html"), new RegExp(SHARE_IMAGE.replace(".", "\\.")));
  assert.match(read("robots.txt"), /Sitemap: https:\/\/legacy1892\.coffee\/sitemap\.xml/);
  for (const page of PAGES) assert.match(read("sitemap.xml"), new RegExp(page === "index.html" ? `${ORIGIN}/<` : page));
});

test("local image paths exist in the stored case and the heavy photos stay small", () => {
  const img = namesIn("img");
  const rootNames = namesIn(".");
  assert.equal(rootNames.has("favicon.ico"), true);
  assert.equal(rootNames.has("apple-touch-icon.png"), true);
  assert.equal(rootNames.has("site.js"), true);
  for (const page of PAGES) {
    const html = read(page).replace(/<!--[\s\S]*?-->/g, "");
    const paths = new Set();
    for (const match of html.matchAll(/\b(?:src|href|poster)=["']([^"']+)["']/g)) paths.add(match[1]);
    for (const match of html.matchAll(/url\(["']?([^"')]+)["']?\)/g)) paths.add(match[1]);
    for (const raw of paths) {
      const path = raw.split("?")[0].split("#")[0];
      if (!path || /^(https?:|mailto:|data:|#)/.test(path)) continue;
      const [folder, file] = path.includes("/") ? [path.slice(0, path.lastIndexOf("/")), path.slice(path.lastIndexOf("/") + 1)] : [".", path];
      const listing = folder === "img" ? img : folder === "." ? rootNames : namesIn(folder);
      assert.equal(listing.has(file), true, `${page} points at ${path}, which is not the stored name`);
    }
  }
  for (const [path, rule] of Object.entries(PHOTOS)) {
    const bytes = statSync(join(root, path)).size;
    assert.ok(bytes <= rule.maxBytes, `${path} is ${bytes} bytes`);
    const html = read("index.html");
    assert.match(html, new RegExp(`width="${rule.width}"`));
    assert.match(html, new RegExp(`height="${rule.height}"`));
  }
  assert.match(read("index.html"), /preload="none"/);
  assert.equal(read("index.html").includes('preload="auto"'), false);
  assert.equal(read("site.js").includes("setMenuState"), true);
  assert.match(read("site.js"), /requestAnimationFrame/);
});
