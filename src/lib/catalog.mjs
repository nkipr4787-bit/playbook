import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

export const contentDir = resolve(process.env.CONTENT_DIR || '../content')
// SITE_URL may include a sub-path (e.g. https://user.github.io/playbook); origin stays scheme+host.
const siteURL = new URL(process.env.SITE_URL || 'https://playbook-nateg32.netlify.app')
export const origin = siteURL.origin
const rawBase = process.env.BASE_PATH || siteURL.pathname || '/'
export const basePath = '/' + rawBase.split('/').filter(Boolean).join('/') + (rawBase.split('/').filter(Boolean).length ? '/' : '')
// Prefix a root-relative internal path with the configured base path.
export const withBase = (path) =>
  typeof path === 'string' && path.startsWith('/') && !path.startsWith('//')
    ? basePath.replace(/\/$/, '') + path
    : path
const read = (file) => readFileSync(file, 'utf8')
const json = (file) => JSON.parse(read(file))
const folders = join(contentDir, 'playbooks')
export function loadFiles(slug) {
  const dir = join(folders, slug)
  return {
    playbook_md: read(join(dir, 'PLAYBOOK.md')),
    skill_md: read(join(dir, 'SKILL.md')),
    sources: json(join(dir, 'sources.json')),
  }
}
export function slugify(name) {
  return name
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')
}
export const categoryURL = (name) => '/c/' + slugify(name) + '/'
function group(map, key, item) {
  if (!map.has(key)) map.set(key, [])
  map.get(key).push(item)
}
let cache
export function catalog() {
  if (cache) return cache
  const books = new Map(),
    categories = new Map(),
    channels = new Map(),
    creators = new Map()
  for (const entry of readdirSync(folders, { withFileTypes: true })) {
    const file = join(folders, entry.name, 'playbook.json')
    if (!entry.isDirectory() || !existsSync(file)) continue
    const b = json(file)
    if (b.status !== 'published') continue
    if (b.slug !== entry.name || !/^[\w-]+$/.test(b.slug) || !/^[\w-]+$/.test(b.creator_slug))
      throw Error('Invalid content path: ' + file)
    books.set(b.slug, b)
  }
  const ranked = [...books.values()].sort(
    (a, b) => b.quality_score - a.quality_score || a.slug.localeCompare(b.slug),
  )
  const newest = ranked.slice().sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
  for (const b of ranked) {
    group(categories, b.category, b)
    group(channels, b.creator_slug, b)
  }
  for (const [slug, list] of channels) {
    const file = join(contentDir, 'creators', slug + '.json')
    const info = existsSync(file)
      ? json(file)
      : { slug, name: list[0].creator_name, bio_short: '', platforms: [], topics: [] }
    creators.set(slug, { ...info, playbook_count: list.length })
  }
  return (cache = { books, categories, channels, creators, ranked, newest })
}
export function related(book) {
  const { channels, categories, ranked } = catalog()
  const results = new Set()
  for (const list of [categories.get(book.category), channels.get(book.creator_slug), ranked]) {
    for (const item of list) {
      if (item.slug !== book.slug) results.add(item)
      if (results.size === 4) return [...results]
    }
  }
  return [...results]
}
export function pages(list, base, size = 48) {
  return Array.from({ length: Math.max(1, Math.ceil(list.length / size)) }, (_, i) => ({
    items: list.slice(i * size, (i + 1) * size),
    number: i + 1,
    previous: i > 0 ? base + (i > 1 ? i + '/' : '') : null,
    next: (i + 1) * size < list.length ? base + (i + 2) + '/' : null,
  }))
}
export const safeURL = (url) => (/^https?:\/\//i.test(url) ? url : undefined)
