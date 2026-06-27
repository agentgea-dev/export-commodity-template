// Self-check: config integrity + build output presence + valid JSON-LD. No framework.
import { SITE } from "./src/site.config.mjs";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

assert.ok(SITE.company && SITE.product, "company/product set");
assert.ok(SITE.specs.length >= 5, "has spec rows");
assert.ok(SITE.trade.length >= 5, "has trade terms");
assert.ok(/^\d{4}\.\d{2}\.\d{2}$/.test(SITE.hsCode), "HS code format");
assert.ok(SITE.email.includes("@"), "valid email");

if (existsSync("dist/index.html")) {
  const html = readFileSync("dist/index.html", "utf8");
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(m, "JSON-LD script present (not escaped into an attribute)");
  const ld = JSON.parse(m[1]); // throws if the schema is broken/escaped
  const types = ld["@graph"].map((g) => g["@type"]);
  assert.ok(types.includes("Product") && types.includes("Organization"), "Product+Organization schema");
  assert.ok(html.includes('rel="canonical"'), "canonical present");
  assert.ok(html.includes("og:title"), "OG tags present");
  assert.ok(existsSync("dist/sitemap-index.xml"), "sitemap generated");
  assert.ok(existsSync("dist/robots.txt"), "robots present");
  console.log("All checks passed (config + build output + valid JSON-LD).");
} else {
  console.log("All checks passed (config only — run `npm run build` then test for SEO checks).");
}
