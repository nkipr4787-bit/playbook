# Playbook artwork

The creator photos and their third-party reference list have been removed. Avatar.astro renders up to two initials with a slug-based tint and separate light and dark contrast values. It ignores creator image URLs.

The original six WebP illustrations have also been removed. The shared generator in [visuals.mjs](src/lib/visuals.mjs) draws the inline vector covers. It uses a fixed set of category paths, a layered fallback, and a stable slug hash for color and geometry. Theme colors live in [style.css](src/style.css). Pagefind passes the slug and category to the same generator.

[og.png.js](src/pages/og.png.js) renders the Playbook mark and wordmark once per build with Sharp. All social previews use this 1200 × 630 PNG so sharing works on clients without SVG support and the number of image files stays constant.
