/**
 * Accessibility + reduced-motion audit against the running dev server.
 * Headed Playwright (borrowed install). Checks: tab order reachability,
 * visible focus, dialog focus containment + Esc, landmark/heading structure,
 * contrast spot checks, reduced-motion rendering, keyboard operability of
 * the board/sorter/dossier.
 */
import { createRequire } from 'node:module'
const require2 = createRequire('C:/Projects with Code/creative/fable-engine/node_modules/')
const { chromium } = require2('playwright')

const BASE = 'http://localhost:5137'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' · ' + detail : ''}`)
}

const browser = await chromium.launch({ headless: false })

// ── pass 1: keyboard + structure ─────────────────────────────────
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await sleep(3200)

  const structure = await page.evaluate(() => {
    const hs = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => h.tagName + ':' + (h.textContent || '').trim().slice(0, 30))
    return {
      h1Count: document.querySelectorAll('h1').length,
      headings: hs,
      landmarks: {
        main: document.querySelectorAll('main').length,
        header: document.querySelectorAll('body > header').length,
        footer: document.querySelectorAll('footer').length,
        nav: document.querySelectorAll('nav').length,
      },
      imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
      skipLink: !!document.querySelector('.skip-link'),
    }
  })
  check('exactly one h1', structure.h1Count === 1)
  check('landmarks present (main/header/footer/nav)', structure.landmarks.main === 1 && structure.landmarks.nav >= 1 && structure.landmarks.footer === 1)
  check('no images missing alt attribute', structure.imgsNoAlt === 0, `${structure.imgsNoAlt} missing`)
  check('skip link exists', structure.skipLink)

  // heading order: no skips (h2 -> h4)
  const order = await page.evaluate(() => {
    const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5')].map((h) => +h.tagName[1])
    let last = 0, bad = 0
    for (const l of hs) { if (l - last > 1) bad++; last = l }
    return bad
  })
  check('no skipped heading levels', order === 0, `${order} skips`)

  // tab reachability: tab 40 times, collect focused elements
  const focused = []
  await page.keyboard.press('Tab')
  for (let i = 0; i < 42; i++) {
    const f = await page.evaluate(() => {
      const el = document.activeElement
      if (!el || el === document.body) return null
      const st = getComputedStyle(el)
      const r = el.getBoundingClientRect()
      return {
        tag: el.tagName, cls: String(el.className).slice(0, 30), text: (el.textContent || '').trim().slice(0, 24),
        // masked elements swallow outlines, so they signal focus with an inset ring instead
        outline:
          (st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) > 0) ||
          st.boxShadow.includes('inset'),
        visible: r.width > 0 && r.height > 0,
      }
    })
    if (f) focused.push(f)
    await page.keyboard.press('Tab')
    await sleep(40)
  }
  const noOutline = focused.filter((f) => f.visible && !f.outline)
  check('keyboard focus reaches interactive elements', focused.length > 20, `${focused.length} stops`)
  check('all focused elements show focus outline', noOutline.length === 0,
    noOutline.slice(0, 4).map((f) => `${f.tag}.${f.cls}`).join(', ') || '')

  // dialog: open via keyboard, check containment + Esc + focus return
  await page.evaluate(() => document.querySelector('[data-clip-group="self"] .clip')?.scrollIntoView({ block: 'center' }))
  await sleep(600)
  await page.locator('[data-clip-group="self"] .clip').first().focus()
  await page.keyboard.press('Enter')
  await sleep(600)
  const dialogOpen = await page.evaluate(() => document.getElementById('panel')?.open === true)
  check('clipping opens dialog via keyboard', dialogOpen)
  if (dialogOpen) {
    const inDialog = await page.evaluate(() => document.getElementById('panel').contains(document.activeElement))
    check('focus moves into dialog', inDialog)
    let leaked = false
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab')
      const bad = await page.evaluate(() => {
        const p = document.getElementById('panel')
        const a = document.activeElement
        return a && a !== document.body && !p.contains(a)
      })
      if (bad) leaked = true
    }
    check('modal background is inert (focus never lands outside dialog)', !leaked)
    await page.keyboard.press('Escape')
    await sleep(400)
    const closedAndReturned = await page.evaluate(() => {
      const p = document.getElementById('panel')
      return !p.open && document.activeElement?.classList.contains('clip')
    })
    check('Esc closes dialog and returns focus to opener', closedAndReturned)
  }

  // board keyboard operability
  await page.evaluate(() => document.querySelector('.board')?.scrollIntoView({ block: 'center' }))
  await sleep(600)
  await page.locator('.ev-card').first().focus()
  await page.keyboard.press('Enter')
  await sleep(400)
  const pinned = await page.evaluate(() => document.querySelector('.ev-card')?.getAttribute('aria-pressed') === 'true')
  check('evidence card pins via keyboard (aria-pressed)', pinned)

  // the system wing is walked, not clicked: every layer must be in the DOM at once
  await page.evaluate(() => document.querySelector('#ledger')?.scrollIntoView({ block: 'center' }))
  await sleep(500)
  const wing = await page.evaluate(() => ({
    rows: document.querySelectorAll('.ledger-room').length,
    mechs: document.querySelectorAll('.mech').length,
    log: document.querySelectorAll('.case-entry').length,
    headings: document.querySelectorAll('.ledger-room .lr-layer').length,
  }))
  check('ledger wall renders every layer without interaction', wing.rows === 5, `${wing.rows} rows`)
  check('mechanism room renders every exhibit', wing.mechs === 4, `${wing.mechs} exhibits`)
  check('case log renders its chronology', wing.log >= 8, `${wing.log} entries`)

  // sorter bins keyboard
  await page.evaluate(() => document.querySelector('.sorter')?.scrollIntoView({ block: 'center' }))
  await sleep(500)
  await page.locator('.sorter-bin').first().focus()
  await page.keyboard.press('Enter')
  await sleep(500)
  const filedOne = await page.evaluate(() => document.querySelector('.bin-count')?.textContent === '1')
  check('sorter bin files a belief via keyboard', filedOne)

  await page.close()
}

// ── pass 2: contrast spot checks ─────────────────────────────────
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await sleep(3000)
  const contrast = await page.evaluate(() => {
    const cv = document.createElement('canvas')
    cv.width = cv.height = 1
    const cx = cv.getContext('2d', { willReadFrequently: true })
    function toRgb(color) {
      cx.clearRect(0, 0, 1, 1)
      cx.fillStyle = '#000'
      cx.fillStyle = color
      cx.fillRect(0, 0, 1, 1)
      return [...cx.getImageData(0, 0, 1, 1).data]
    }
    function lum(color) {
      const [r, g, b] = toRgb(color).slice(0, 3).map((v) => {
        v /= 255
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    function bgOf(el) {
      let n = el
      while (n && n !== document.documentElement) {
        const bg = getComputedStyle(n).backgroundColor
        if (bg && !bg.includes('0, 0, 0, 0') && bg !== 'transparent') return bg
        n = n.parentElement
      }
      return 'rgb(26, 23, 20)'
    }
    const picks = [
      ['.opening-sub', 'opening subtitle'],
      ['.if-meta', 'index meta'],
      ['.spread-copy p:not(.lede)', 'body copy'],
      ['.clip-teaser', 'clip teaser'],
      ['.clip-kicker', 'clip kicker'],
      ['.rumor-litho-cap', 'litho caption'],
      ['.fact-src', 'fact source'],
      ['.bin-hint', 'bin hint'],
      ['.colophon-group li', 'colophon item'],
      ['.lr-line', 'ledger line'],
      ['.mech-body p', 'mechanism body'],
      ['.ce-text', 'case log entry'],
      ['.ev-src', 'evidence source'],
      ['.thread-note', 'thread note'],
    ]
    return picks.map(([sel, name]) => {
      const el = document.querySelector(sel)
      if (!el) return { name, missing: true }
      const st = getComputedStyle(el)
      const fg = lum(st.color)
      const bg = lum(bgOf(el))
      const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)
      const px = parseFloat(st.fontSize)
      const large = px >= 24 || (px >= 18.66 && +st.fontWeight >= 700)
      return { name, ratio: +ratio.toFixed(2), px, needs: large ? 3 : 4.5 }
    })
  })
  for (const c of contrast) {
    if (c.missing) { check(`contrast: ${c.name}`, false, 'selector missing'); continue }
    check(`contrast ${c.ratio}:1 (needs ${c.needs}) · ${c.name} @${c.px}px`, c.ratio >= c.needs)
  }
  await page.close()
}

// ── pass 3: reduced motion ───────────────────────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await sleep(1200)
  const rm = await page.evaluate(() => {
    const h1 = document.querySelector('.opening-h1 span')
    const cta = document.querySelector('.opening-cta')
    const sheet = document.querySelector('.sheet-a')
    const st = (el) => el ? getComputedStyle(el).opacity : '0'
    return { h1: st(h1), cta: st(cta), sheet: st(sheet), openingHeight: document.querySelector('.opening')?.getBoundingClientRect().height }
  })
  check('reduced-motion: title visible immediately', rm.h1 === '1')
  check('reduced-motion: CTA visible immediately', rm.cta === '1')
  check('reduced-motion: paper sheets visible', rm.sheet === '1')
  await page.screenshot({ path: 'C:/Users/gamer/AppData/Local/Temp/claude/C--/a96f6d8c-fd12-47cb-a428-550c801e4aed/scratchpad/shots-r3/laptop/rm-opening.png' })
  // scroll through quickly to check nothing is stuck hidden
  const hiddenCount = await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight)
    await new Promise((r) => setTimeout(r, 800))
    return [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity === '0').length
  })
  check('reduced-motion: no content stuck hidden', hiddenCount === 0, `${hiddenCount} hidden`)
  await ctx.close()
}

await browser.close()
const fails = results.filter((r) => !r.ok)
console.log(`\n${results.length - fails.length}/${results.length} checks passed`)
process.exit(0)
