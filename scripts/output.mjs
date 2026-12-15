import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { catalog, origin, basePath } from '../src/lib/catalog.mjs'
import { indexJSON, resources } from '../src/lib/files.mjs'
mkdirSync('dist/api/playbooks', { recursive: true })
writeFileSync('dist/api/index.json', indexJSON())
for (const b of catalog().ranked) {
  for (const [path, data] of Object.entries(resources(b))) writeFileSync('dist/' + path, data)
}
copyFileSync('dist/sitemap-index.xml', 'dist/sitemap.xml')
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + basePath + 'sitemap.xml\n')
