import sirv from 'sirv'
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { catalog, origin, basePath } from './src/lib/catalog.mjs'
import { resources, indexJSON } from './src/lib/files.mjs'

export default defineConfig({
  site: origin,
  // Sub-path hosting (GitHub Pages project site). BASE_PATH=/playbook for GH Pages, unset or / for a root/custom domain.
  base: basePath,
  output: 'static',
  build: { concurrency: 4 },
  integrations: [
    sitemap({
      entryLimit: 40000,
      filter: (url) => !/^\/(thanks|create\/(result|status))\/?$/.test(new URL(url).pathname),
    }),
  ],
  vite: {
    plugins: [
      {
        name: 'playbook-dev-downloads',
        configureServer(server) {
          server.middlewares.use('/pagefind', sirv('dist/pagefind', { dev: true }))
          server.middlewares.use((req, res, next) => {
            const path = req.url.split('?')[0].slice(1)
            const slug = path.match(/^(?:api\/playbooks|p)\/([^/.]+)/)?.[1]
            const book = slug && /\.(md|txt|json)$/.test(path) && catalog().books.get(slug)
            const data = path === 'api/index.json' ? indexJSON() : book ? resources(book)[path] : null
            if (!data) return next()
            res.setHeader(
              'Content-Type',
              (path.endsWith('.json') ? 'application/json' : 'text/plain') + '; charset=utf-8',
            )
            res.end(data)
          })
        },
      },
    ],
  },
})
