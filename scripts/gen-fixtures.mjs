import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { catalog, loadFiles } from '../src/lib/catalog.mjs'
const n = Number(process.argv[2])
if (!Number.isSafeInteger(n) || n < 1) throw Error('Provide a positive playbook count')
const dir = mkdtempSync(join(tmpdir(), 'playbook-stress-'))
mkdirSync(join(dir, 'creators'))
mkdirSync(join(dir, 'playbooks'))
const { ranked, creators } = catalog()
const seeds = ranked.slice(0, 12).map((b) => [b, loadFiles(b.slug)])
if (!seeds.length) throw Error('At least one published seed is required')
for (const c of creators.values()) {
  writeFileSync(join(dir, 'creators', c.slug + '.json'), JSON.stringify(c))
}
for (let i = 0; i < n; i++) {
  const [b, files] = seeds[i % seeds.length]
  const slug = 'fixture-' + i
  const folder = join(dir, 'playbooks', slug)
  mkdirSync(folder)
  const title = b.title + ' (fixture ' + i + ')'
  const meta = { ...b, slug, title, quality_score: 70 + (i % 31) }
  writeFileSync(join(folder, 'playbook.json'), JSON.stringify(meta))
  writeFileSync(join(folder, 'sources.json'), JSON.stringify(files.sources))
  writeFileSync(join(folder, 'PLAYBOOK.md'), files.playbook_md.replace(b.title, title))
  writeFileSync(join(folder, 'SKILL.md'), files.skill_md.replace(b.slug, slug).replace(b.title, title))
}
console.log(dir)
