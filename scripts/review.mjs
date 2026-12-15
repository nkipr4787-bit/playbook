import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
})
const launch = process.argv[2] === 'v2'
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4321'
mkdirSync('screenshots-review', { recursive: true })
const home = ['home', '/']
const pages = [home, ['playbook', '/p/sample-active-recall/']]
const shots = launch
  ? [
      [1440, 'light', [home, ['creator', '/creators/ali-abdaal/'], ['request', '/request/']]],
      [390, 'dark', [home]],
    ]
  : [1440, 390].flatMap((width) =>
      process.argv[2]
        ? [[width, 'light', [home]]]
        : [
            [width, 'light', pages],
            [width, 'dark', pages],
          ],
    )
for (const [width, colorScheme, routes] of shots) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 1000 },
    colorScheme,
  })
  page.on('pageerror', (e) => console.error(e))
  for (const [name, path] of routes) {
    await page.goto(base + path)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = 'eager'
          return i.decode()
        }),
      )
    })
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
      throw Error('Overflow ' + path + ' at ' + width)
    await page.screenshot({
      path:
        'screenshots-review/' + (launch ? 'v2-' : '') + name + '-' + width + '-' + colorScheme + '.png',
      fullPage: launch || !process.argv[2],
    })
  }
  await page.close()
}
await browser.close()
