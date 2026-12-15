import assert from 'node:assert/strict'
import { strFromU8, unzipSync } from 'fflate'
import { chromium } from 'playwright-core'
import { catalog, loadFiles, categoryURL } from '../src/lib/catalog.mjs'
import { preview, render } from '../src/lib/files.mjs'

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4321'
const { ranked } = catalog()
const get = async (path) => {
  const result = await fetch(base + path)
  assert.equal(result.status, 200, path)
  return result
}
assert.deepEqual(
  preview('## Step-by-step actions\n1. **First** [Source 1, 02:12]\n2. Second\n## Sources\n1. More'),
  ['First', 'Second'],
)
assert.equal(render('<script>bad()</script>').trim(), '')
assert.equal((await (await get('/api/index.json')).json()).length, ranked.length)
for (const b of ranked.filter((b) => b.tags.includes('sample')).slice(0, 6)) {
  const prefix = '/p/' + b.slug + '/'
  const files = loadFiles(b.slug)
  const data = await (await get('/api/playbooks/' + b.slug + '.json')).json()
  assert.deepEqual(data, { ...b, ...files })
  assert.equal(await (await get(prefix + 'SKILL.md')).text(), files.skill_md)
  assert.equal(await (await get(prefix + 'PLAYBOOK.md')).text(), files.playbook_md)
  assert.match(await (await get(prefix + b.slug + '.txt')).text(), /^Paste this into ChatGPT/)
  assert.equal(preview(files.playbook_md).length, b.steps_count)
  const html = await (await get(prefix)).text()
  assert(html.includes(b.attribution))
  const seo = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
  assert.equal(seo.headline, b.title)
  assert.equal(seo.citation.length, b.source_count)
}
for (const [slug, books] of catalog().channels) {
  const pack = await get('/creators/' + slug + '/pack.zip')
  const files = unzipSync(new Uint8Array(await pack.arrayBuffer()))
  assert.equal(Object.keys(files).length, 1 + 2 * books.length)
  const readme = strFromU8(files['README.md'])
  assert(readme.includes(books[0].attribution))
  for (const book of books) {
    const { skill_md, playbook_md } = loadFiles(book.slug)
    assert(readme.includes(book.title))
    assert.equal(strFromU8(files[book.slug + '/SKILL.md']), skill_md)
    assert.equal(strFromU8(files[book.slug + '/PLAYBOOK.md']), playbook_md)
  }
}
const sitemap = await (await get('/sitemap-0.xml')).text()
assert.match(sitemap, /\/create\/<\/loc>/)
assert.doesNotMatch(sitemap, /\/(thanks|create\/(result|status))/)
for (const path of ['/thanks/', '/create/status/', '/create/result/']) {
  const html = await (await get(path)).text()
  assert.match(html, /name="robots" content="noindex/)
  assert.match(html, /data-pagefind-ignore="all"/)
  assert.doesNotMatch(html, /data-pagefind-body/)
}
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
})
try {
  const native = await browser.newPage({ baseURL: base, javaScriptEnabled: false })
  native.setDefaultTimeout(4500)
  await native.route('**/thanks/**', (route) => route.fulfill({ body: 'Received' }))
  for (const [path, name] of [
    ['request', 'request-playbook'],
    ['submit', 'submit-method'],
    ['create', 'make-my-playbook'],
  ]) {
    await native.goto('/' + path + '/')
    const form = native.locator('form.contact')
    if (path === 'create' && (await form.locator('button').isDisabled())) continue // Paid build
    const registered = native.locator('form[data-netlify="true"][name="' + name + '"]')
    assert.equal(await registered.getAttribute('netlify-honeypot'), 'bot-field')
    assert(await form.locator('[name=bot-field]').isHidden())
    await form.locator('button').click()
    assert(await form.locator(':invalid:focus').isVisible())
    for (const input of await form.locator('[required]').all()) {
      await input.fill((await input.getAttribute('type')) === 'email' ? 'reader@example.org' : 'Test')
    }
    const posted = native.waitForRequest(base + '/thanks/?from=' + path)
    await form.locator('button').click()
    const req = await posted
    assert.equal(req.method(), 'POST')
    const fields = new URLSearchParams(req.postData())
    assert.equal(fields.get('form-name'), name)
    assert.equal(fields.get('bot-field'), '')
    assert.equal(fields.get(path === 'submit' ? 'details' : 'outcome'), 'Test')
  }
  await native.close()
  const page = await browser.newPage({
    baseURL: base,
    permissions: ['clipboard-read', 'clipboard-write'],
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(4500)
  const errors = []
  page.on('pageerror', (e) => errors.push(e))
  await page.goto('/')
  await page.click('#theme')
  await page.reload()
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'dark')
  if (ranked.length > 4) {
    await page.locator('.row .next').first().click()
    await page.waitForFunction(() => document.querySelector('.track').scrollLeft > 0)
  }
  await page.click('header a[href="/search/"]')
  await page.fill('input[type=search]', 'Ali Abdaal')
  await page.click('.search button')
  const match = page.locator('#matches a[href="/p/sample-active-recall/"]')
  const art = await match.locator('svg.cover').evaluate((svg) => svg.outerHTML)
  await match.click()
  assert.equal(await page.locator('aside svg.cover').evaluate((svg) => svg.outerHTML), art)
  await page.click('#copy')
  await page.waitForFunction(() => document.querySelector('#copy').textContent.includes('Copied'))
  assert(
    (await page.evaluate(() => navigator.clipboard.readText())).includes(
      loadFiles('sample-active-recall').playbook_md,
    ),
  )
  await page.click('summary')
  assert(await page.locator('.markdown').isVisible())
  assert((await page.locator('.stamp a').first().getAttribute('href')).includes('t=195s'))
  await page.setViewportSize({ width: 390, height: 844 })
  await page.click('#menu')
  assert(await page.locator('#nav').isVisible())
  await page.keyboard.press('Escape')
  assert(!(await page.locator('#nav').isVisible()))
  for (const path of [
    '/',
    categoryURL(ranked[0].category),
    '/creators/',
    '/creators/ali-abdaal/',
    '/guide/',
    '/about/',
    '/request/',
    '/submit/',
    '/thanks/',
    '/create/',
    '/create/status/',
    '/create/result/',
  ]) {
    await page.goto(path)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path)
  }
  await page.goto('/create/')
  assert(await page.locator('form button').isEnabled())
  await page.route('**/api/jobs/sample*', (route) =>
    route.fulfill({ json: { state: 'done' }, headers: { 'Access-Control-Allow-Origin': '*' } }),
  )
  await page.route('**/api/jobs/sample/result?token=example', (route) =>
    route.fulfill({
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: {
        title: 'Private example',
        mock: true,
        files: {
          'PLAYBOOK.md': '# Private example',
          'SKILL.md': 'Example',
          'playbook.txt': 'Example',
          'sources.json': '[]',
        },
      },
    }),
  )
  await page.evaluate(() => sessionStorage.setItem('playbook:sample', 'example'))
  await page.goto('/create/status/?job=sample')
  await page.click('#open')
  await page.waitForSelector('#files')
  assert.equal(await page.locator('#files a[download]').count(), 4)
  assert.equal(await page.locator('pre').textContent(), '# Private example')
  assert.deepEqual(errors, [])
  console.log(
    'Native form POSTs, creator ZIPs, sample API, Markdown, TXT, metadata, theme, feed, header search, clipboard, evidence, mobile menu, premium pages and overflow checks passed.',
  )
} finally {
  await browser.close()
}
