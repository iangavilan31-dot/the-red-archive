import { createRequire } from 'node:module'
const require2 = createRequire('C:/Projects with Code/creative/fable-engine/node_modules/')
const { chromium } = require2('playwright')

const browser = await chromium.launch({ headless: false })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
page.on('console', (m) => console.log('[console]', m.type(), m.text().slice(0, 200)))
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 300)))
await page.goto('http://localhost:5137', { waitUntil: 'networkidle' })
await new Promise((r) => setTimeout(r, 2000))
const info = await page.evaluate(() => ({
  title: document.title,
  hasIndex: !!document.querySelector('#index'),
  indexRect: document.querySelector('#index')?.getBoundingClientRect().toJSON(),
  bodyChildren: document.body.children.length,
  scrollH: document.documentElement.scrollHeight,
  clipCount: document.querySelectorAll('.clip').length,
  evCount: document.querySelectorAll('.ev-card').length,
  url: location.href,
}))
console.log(JSON.stringify(info, null, 2))
// try the actual failing call with a short timeout
try {
  await page.locator('#index').first().scrollIntoViewIfNeeded({ timeout: 4000 })
  console.log('scrollIntoView OK')
} catch (e) {
  console.log('scrollIntoView FAIL:', String(e).split('\n').slice(0, 4).join(' | '))
}
await browser.close()
