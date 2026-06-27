# Export Commodity B2B Template (Astro)

SEO-first B2B export landing site for Indonesian commodity exporters. Demo product: **Coconut Charcoal Briquettes** (shisha/BBQ), targeting Middle East & EU buyers.

A re-skinnable **super-template**: change one config file to repurpose for coffee, spices, coco-derivatives, etc.

## Why it converts (B2B export reality)
- **SEO-maxed:** static Astro, near-zero JS, JSON-LD `Product`+`Organization`, canonical, OG, sitemap, robots. Targets keywords like *"wholesale coconut charcoal supplier"*, *"shisha charcoal manufacturer Indonesia"*.
- **Trust signals buyers scan:** technical specs (ash/moisture/fixed-carbon), MOQ, Incoterms, payment terms, HS code, certifications, shipping docs.
- **3D as accent, not anchor:** a lazy-loaded Three.js charcoal-ember hero behind a static layout — never blocks LCP, skipped on mobile & reduced-motion.

## Re-skin in 2 minutes
Edit `src/site.config.mjs` (company, product, specs, trade terms, certs) → rebuild. That's the whole template.

## Run
```
npm install
npm run build     # -> dist/ (static, deploy anywhere)
npm run preview
npm test          # config + SEO/build self-check
```

## Before deploy
1. Set real `site` URL in `astro.config.mjs` + `public/robots.txt`.
2. Replace Formspree `FORM_ID` in `src/pages/contact.astro` (or swap to buyer's handler).
3. Add `public/og.png` social card.

## Stack
Astro 7 · @astrojs/sitemap · vanilla Three.js (CDN, dynamic import). No framework runtime.
