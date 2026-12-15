# Playbook

Astro 7 generates crawlable static HTML with shared CSS and no client framework runtime.
Pagefind builds a static search index so the browser can fetch matches without loading the catalogue or contacting a backend.

## Run locally

Use Node 24 and npm from `/workspace/playbook/app`.

```sh
npm install
npm run build
npm run preview -- --host 127.0.0.1
```

The daily build command is `npm run build`. It renders Astro pages, writes downloads, APIs and crawler files, then runs Pagefind against `dist/`. Serve that directory at the domain root with directory indexes enabled. No server runtime or external search service is required.

- `npm run dev` starts the Astro development server. It serves downloads directly and uses the latest build in `dist/pagefind` for search. Restart it after changing content and rebuild to refresh search.
- `npm run preview` serves the production output, normally on http://127.0.0.1:4321. In an automated shell use `npm run preview -- --ignore-lock` to keep the process in the foreground.
- `npm test` runs sample smoke tests against preview, including Pagefind cover consistency, clipboard, creator ZIP contents, mobile navigation, native form validation and intercepted POSTs with JavaScript disabled.
- `npm run review` captures eight full-page PNGs under `screenshots-review/` for the home page and the active recall playbook, at 390 and 1440 pixels in light and dark. Use `npm run review -- v2` for four launch screenshots with a `v2-` prefix covering home at 1440 light and 390 dark, Ali Abdaal’s channel and the request page at 1440 light. Tests and screenshots use Playwright Core with `/usr/bin/google-chrome` and expect the samples.
- `npm run format` formats the app and scripts.

## Configuration

Set environment variables in the shell running npm. Relative paths resolve from this directory.

| Variable | Default | Purpose |
| --- | --- | --- |
| CONTENT_DIR | `../content` | Root containing playbooks and creators |
| SITE_URL | `https://playbook-nateg32.netlify.app` | Public origin for canonical URLs, social metadata, JSON-LD, robots and sitemaps |
| PUBLIC_API_BASE | unset | Service origin, e.g. `http://127.0.0.1:8787`, without `/api` |
| PUBLIC_PAYMENTS_ENABLED | false | Only the literal `true` shows checkout |
| PREVIEW_URL | `http://127.0.0.1:4321` | Server used by tests and screenshots |

Set SITE_URL to the public origin when hosting on another domain. Use the same origin for PLAYBOOK_API_BASE on remote [MCP clients](../mcp/README.md). The default for both follows the workspace’s Netlify site name.

## Netlify Forms

| Page | Form name | Success URL |
| --- | --- | --- |
| `/request/` | `request-playbook` | `/thanks/?from=request` |
| `/submit/` | `submit-method` | `/thanks/?from=submit` |
| `/create/` with payments off | `make-my-playbook` | `/thanks/?from=create` |

All three use native POST, labelled controls, browser validation, a hidden form name and a bot-field honeypot. Request and submission forms register directly in their HTML. The create page includes a separate hidden static definition for detection. Keep its field names in sync with the visible early-access form. The confirmation page is noindex and excluded from Pagefind and sitemaps.

Enable form detection on the Netlify site and check that all three names appear after the next build is deployed. Local preview serves static files and cannot store POSTs. The smoke tests intercept them locally. Verify actual receipt and redirects on the host.

## Make my playbook

The default early-access form posts to Netlify with or without JavaScript. Setting PUBLIC_API_BASE lets browsers with JavaScript send the brief to `/api/interest` instead. Neither path starts a job or collects payment.

For local interest capture, start the [service](../service/README.md) and build with the service origin.

```sh
PUBLIC_API_BASE=http://127.0.0.1:8787 npm run build
npm run preview -- --host 127.0.0.1 --ignore-lock
```

The service SITE_URL must match the exact browser origin. Rebuild after changing public settings. For a same-origin proxy, set PUBLIC_API_BASE to the site origin and route only the service endpoints to Node. Keep the public JSON under `/api/index.json` and `/api/playbooks/` static.

When PUBLIC_PAYMENTS_ENABLED is true the browser posts to `/api/jobs`, retains the private credential in this tab’s session storage and opens Stripe Checkout for approved requests awaiting payment. See [payment setup](../service/PAYMENTS.md) before enabling either flag. Keep all secret keys on the service.

`/create/status/?job=<id>` polls the API. `/create/result/?job=<id>&token=<secret>` fetches the files in the browser. Both are generic noindex pages excluded from the sitemap and Pagefind. No customer data enters the build. With no API base, these routes and checkout expect a same-origin service. Suppress query strings in hosting and API logs. The private link grants access to anyone who has it.

## Layout and content

- [../SPEC.md](../SPEC.md) defines the contract. Playbook and creator records are outside this app repository. The app only reads them.
- `src/lib/catalog.mjs` scans `playbooks/*/playbook.json` and reads matching `creators/<slug>.json`. Only published metadata enters the catalogue. The pipeline’s `index.json` is ignored. Publish files as a complete set and run the build after the pipeline finishes writing.
- `src/pages/` contains the feed, category and creator listings, playbook detail, search, setup guide, about, request and submit routes. `src/components/` and `src/style.css` supply shared UI. Inter is a local Latin variable fallback.
- Category and creator listings paginate after 48 entries. Home rows show up to 12 cards, with Trending ranked by quality and New today using the UTC build date. Related playbooks prefer the same category, then the same creator, then catalogue rank.
- `src/lib/files.mjs` sanitizes rendered Markdown, extracts step headings or numbered actions, and prepares the plain text. `scripts/output.mjs` writes the slim `/api/index.json`, full `/api/playbooks/<slug>.json` and three downloads per playbook under `/p/<slug>/`. This keeps file generation out of the Astro route table. Each playbook has one HTML file, one JSON record and three downloads, plus Pagefind’s own search data.
- `@astrojs/sitemap` splits the sitemap at 40,000 entries. `/sitemap.xml` is a copy of the generated sitemap index. `/robots.txt` points to it.
- The sample tag identifies illustrative quality scores and video times. Cards show a short outcome and timing preview. The playbook page retains the full wording.
- `src/pages/creators/[slug]/pack.zip.js` uses fflate to generate one ZIP per creator with published work. Each archive includes an attributed README and the original SKILL.md and PLAYBOOK.md under each playbook slug. All channel pages link to the same archive, including paginated listings.
- [ART.md](ART.md) describes the generated initials, inline SVG covers and shared 1200 × 630 social preview PNG. No creator photos are used. The slim and full JSON contracts have no cover paths. Search and static pages both derive covers from the slug and category.

## Inspect a build

```sh
find dist -type f | wc -l
wc -c dist/creators/*/pack.zip
unzip -l dist/creators/ali-abdaal/pack.zip
grep -h -o '<form[^>]*data-netlify="true"[^>]*>' dist/{request,submit,create}/index.html
```

## Load test

```sh
fixtures=$(node scripts/gen-fixtures.mjs 2000)
time CONTENT_DIR="$fixtures" SITE_URL=https://scale.example npm run build
find dist -type f | wc -l
npm run build
```

The generator creates a new system temporary directory using published seeds. It prints only that path. The final command restores the regular output. A previous 2,000-record run before creator ZIPs and inline covers took 9.492 seconds including Pagefind, with 2,091 HTML pages and 12,197 files total (121 MiB on disk). It indexed all 2,000 playbooks. The synthetic set repeats source text. A 100,000-record build has not been benchmarked. Plan for metadata and route memory, sitemap chunks, search fragments and hosting file limits at that size.
