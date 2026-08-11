/**
 * Headed Playwright capture of the running site at 4 viewports.
 * Borrows the Playwright install from creative/fable-engine (read-only).
 * Usage: node tools/capture.mjs <outDir> [viewport]  (viewport: mobile|tablet|laptop|ultrawide|all)
 */
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const require2 = createRequire('C:/Projects with Code/creative/fable-engine/node_modules/')
const { chromium } = require2('playwright')

const OUT = process.argv[2] || 'shots'
const ONLY = process.argv[3] || 'all'
const BASE = 'http://localhost:5137'

const VIEWPORTS = {
  mobile: { width: 375, height: 812, isMobile: true, hasTouch: true },
  tablet: { width: 768, height: 1024, isMobile: true, hasTouch: true },
  laptop: { width: 1280, height: 800 },
  ultrawide: { width: 2560, height: 1070 },
}

const SECTIONS = [
  ['02-index', '#index'],
  ['03-self-hero', '#ch-self'],
  ['04-self-spread', '.spread-self'],
  ['05-self-clips', '[data-clip-group="self"]'],
  ['06-myth-hero', '#ch-myth'],
  ['07-cave', '.cave'],
  ['08-myth-artifacts', '.myth-artifacts'],
  ['09-system-split', '.system-split'],
  ['10-ledger', '#ledger'],
  ['10b-mechanism', '.mechs'],
  ['10c-sankara', '.case'],
  ['11-rumor-hero', '#ch-rumor'],
  ['12-board', '.board'],
  ['13-question', '#ch-question'],
  ['14-sorter', '.sorter'],
  ['15-closing', '.closing'],
  ['16-colophon', '#colophon'],
]

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function captureViewport(browser, name, vp) {
  const dir = join(OUT, name)
  mkdirSync(dir, { recursive: true })
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(String(e)))

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await sleep(3600) // let the opening sequence play
  await page.screenshot({ path: join(dir, '01-opening.png') })

  for (const [shot, sel] of SECTIONS) {
    try {
      const found = await page.evaluate((s) => {
        const el = document.querySelector(s)
        if (!el) return false
        el.scrollIntoView({ block: 'start', behavior: 'instant' })
        window.scrollBy(0, -52)
        return true
      }, sel)
      if (!found) {
        console.log(`  MISS ${name}/${shot}: selector not found`)
        continue
      }
      await sleep(900)
      await page.screenshot({ path: join(dir, `${shot}.png`) })
    } catch (e) {
      console.log(`  MISS ${name}/${shot}: ${String(e).split('\n')[0]}`)
    }
  }

  // interaction states — laptop only
  if (name === 'laptop') {
    // index row hover
    await page.locator('#index').scrollIntoViewIfNeeded()
    await sleep(600)
    await page.locator('.index-file').nth(2).hover()
    await sleep(650)
    await page.screenshot({ path: join(dir, 'i1-index-hover.png') })

    // open a clipping panel
    await page.locator('[data-clip-group="self"] .clip').nth(3).scrollIntoViewIfNeeded()
    await sleep(500)
    await page.locator('[data-clip-group="self"] .clip').nth(3).click()
    await sleep(700)
    await page.screenshot({ path: join(dir, 'i2-panel.png') })
    await page.keyboard.press('Escape')
    await sleep(400)

    // mechanism room exhibit in place
    await page.evaluate(() => document.querySelector('#mech-calculation')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await sleep(650)
    await page.screenshot({ path: join(dir, 'i3-mechanism.png') })

    // evidence board: pin 4 cards + lamp
    await page.locator('.board').scrollIntoViewIfNeeded()
    await sleep(600)
    for (const i of [0, 4, 6, 7]) {
      await page.locator('.ev-card').nth(i).click()
      await sleep(300)
    }
    // frame the card wall itself, clear of the masthead (instant: smooth scroll races the shot)
    await page.evaluate(() => document.querySelector('.board-grid')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await sleep(600)
    await page.screenshot({ path: join(dir, 'i4-board-pinned.png') })
    await page.locator('#lamp-toggle').click()
    await page.mouse.move(640, 400)
    await sleep(600)
    await page.screenshot({ path: join(dir, 'i5-board-lamp.png') })
    await page.locator('#lamp-toggle').click()

    // sorter: file two beliefs
    await page.locator('.sorter').scrollIntoViewIfNeeded()
    await sleep(600)
    await page.locator('.sorter-bin').nth(0).click()
    await sleep(500)
    await page.locator('.sorter-bin').nth(2).click()
    await sleep(600)
    await page.screenshot({ path: join(dir, 'i6-sorter.png') })

    // keyboard focus state on a clipping — real Tab press so :focus-visible applies
    await page.evaluate(() => document.querySelector('[data-clip-group="self"] .clip')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await sleep(500)
    await page.locator('[data-clip-group="self"] .clip').nth(0).focus()
    await page.keyboard.press('Tab')
    await sleep(600)
    await page.screenshot({ path: join(dir, 'i7-focus.png') })
  }

  // full page
  await page.screenshot({ path: join(dir, '99-full.png'), fullPage: true })

  const overflow = await page.evaluate(() => {
    const over = document.documentElement.scrollWidth - document.documentElement.clientWidth
    if (over <= 0) return { px: 0, culprits: [] }
    const vw = document.documentElement.clientWidth
    const culprits = []
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.right > vw + 8 || r.left < -8) {
        const cls = (el.className && String(el.className).slice(0, 60)) || el.tagName
        culprits.push(`${cls} [${Math.round(r.left)}..${Math.round(r.right)}]`)
      }
    })
    return { px: over, culprits: culprits.slice(0, 12) }
  })
  await ctx.close()
  return { errors, overflow }
}

const browser = await chromium.launch({ headless: false, args: ['--window-position=0,0'] })
const report = {}
for (const [name, vp] of Object.entries(VIEWPORTS)) {
  if (ONLY !== 'all' && ONLY !== name) continue
  console.log(`capturing ${name}...`)
  report[name] = await captureViewport(browser, name, vp)
}
await browser.close()

for (const [name, r] of Object.entries(report)) {
  console.log(`\n${name}: horizontal overflow = ${r.overflow.px}px`)
  r.overflow.culprits.forEach((c) => console.log(`  overflow: ${c}`))
  if (r.errors.length) console.log(`  console errors:\n  ${[...new Set(r.errors)].join('\n  ')}`)
  else console.log('  no console errors')
}
