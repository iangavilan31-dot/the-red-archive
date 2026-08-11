/** Scroll-performance + weight check against the dev server (headed). */
import { createRequire } from 'node:module'
const require2 = createRequire('C:/Projects with Code/creative/fable-engine/node_modules/')
const { chromium } = require2('playwright')

const browser = await chromium.launch({ headless: false })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const responses = []
page.on('response', async (r) => {
  try {
    const len = (await r.body()).length
    responses.push({ url: r.url().split('/').slice(-1)[0].split('?')[0] || r.url(), len })
  } catch { /* streamed */ }
})
await page.goto('http://localhost:5137', { waitUntil: 'networkidle' })
await new Promise((r) => setTimeout(r, 3500))

const fps = await page.evaluate(async () => {
  const H = document.body.scrollHeight - innerHeight
  let frames = 0
  let long = 0
  let last = performance.now()
  let done = false
  const count = (t) => {
    frames++
    if (t - last > 34) long++
    last = t
    if (!done) requestAnimationFrame(count)
  }
  requestAnimationFrame(count)
  const t0 = performance.now()
  // steady programmatic scroll through the whole page (~8s)
  const steps = 240
  for (let i = 0; i <= steps; i++) {
    window.scrollTo(0, (H * i) / steps)
    await new Promise((r) => setTimeout(r, 33))
  }
  done = true
  const dt = (performance.now() - t0) / 1000
  return { avgFps: +(frames / dt).toFixed(1), longFrames: long, seconds: +dt.toFixed(1) }
})
console.log('scroll perf:', JSON.stringify(fps))

const total = responses.reduce((a, r) => a + r.len, 0)
const buckets = {}
for (const r of responses) {
  const ext = (r.url.match(/\.(\w+)$/) || [, 'other'])[1]
  buckets[ext] = (buckets[ext] || 0) + r.len
}
console.log('total transferred:', Math.round(total / 1024), 'KB')
for (const [ext, len] of Object.entries(buckets).sort((a, b) => b[1] - a[1]))
  console.log(` ${ext}: ${Math.round(len / 1024)} KB`)
const heavy = responses.filter((r) => r.len > 150 * 1024).sort((a, b) => b.len - a.len)
heavy.forEach((r) => console.log(` heavy: ${r.url} ${Math.round(r.len / 1024)} KB`))
await browser.close()
