/**
 * Motion engine: scroll reveals, depth parallax, scene progress vars,
 * SVG thread drawing, cursor lift/tilt. Transform-only, rAF-batched.
 * Fully inert under prefers-reduced-motion.
 */

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = window.matchMedia('(pointer: fine)').matches

/** flipped when the user enables reduced motion mid-session; loops check it */
let motionKilled = false

/** loop restarters, so flipping reduced-motion back off re-arms the engine without a reload */
const restarts: Array<() => void> = []

// ── Reveals ──────────────────────────────────────────────────────
export function initReveals(): void {
  const auto = document.querySelectorAll(
    '.lede, .spread-copy > p, .jung-block, .thread-note, .rumor-fact, ' +
    '.ledger-room, .mech, .mech-intro, .case-head, .case-quote, .case-entry, ' +
    '.board-head, .system-quote, .system-deck, .cave, ' +
    '.closing-line, .closing-mark, .ev-card, .index-kicker, .colophon-group, ' +
    '.myth-deck, .question-deck, .sorter-bin'
  )
  auto.forEach((el) => el.setAttribute('data-reveal', ''))
  // paper objects settle with a slight rotation instead of a plain rise
  document.querySelectorAll('.clip, .myth-art').forEach((el) => el.setAttribute('data-reveal', 'paper'))

  // stagger siblings that share a parent
  document.querySelectorAll('.clip-row, .board-grid, .colophon-cols, .sorter-bins').forEach((row) => {
    Array.from(row.children).forEach((child, i) => {
      ;(child as HTMLElement).style.setProperty('--reveal-delay', `${Math.min(i * 0.09, 0.55)}s`)
    })
  })

  if (reducedMotion) {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'))
    return
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  )
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
}

// ── Threads (draw-on-scroll SVG paths) ───────────────────────────
export function initThreads(): void {
  document.querySelectorAll<SVGPathElement>('.thread .thread-path').forEach((path) => {
    const len = Math.ceil(path.getTotalLength()) + 2
    const host = path.closest('.thread') as SVGElement
    host.style.setProperty('--thread-len', String(len))
    if (reducedMotion) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          host.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(host)
  })
}

// ── Parallax + scene progress ────────────────────────────────────
interface DepthEl { el: HTMLElement; depth: number; visible: boolean; current: number }
interface SceneEl { el: HTMLElement; visible: boolean }

export function initParallax(): void {
  const depthEls: DepthEl[] = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({
    el,
    depth: parseFloat(el.dataset.depth || '0.2'),
    visible: false,
    current: 0,
  }))
  const scenes: SceneEl[] = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]')).map((el) => ({
    el,
    visible: false,
  }))

  if (reducedMotion) {
    // scenes rest at their final composition; the opening's final state is its
    // COMPOSED state (p:1 there is the scrolled-past exit fade, which would blank it)
    scenes.forEach((s) => s.el.style.setProperty('--p', s.el.dataset.scene === 'opening' ? '0' : '1'))
    return
  }

  const vis = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const d = depthEls.find((x) => x.el === e.target)
        if (d) d.visible = e.isIntersecting
        const s = scenes.find((x) => x.el === e.target)
        if (s) s.visible = e.isIntersecting
      }
    },
    { rootMargin: '20% 0px 20% 0px' }
  )
  depthEls.forEach((d) => vis.observe(d.el))
  scenes.forEach((s) => vis.observe(s.el))

  const caveSteps = document.querySelectorAll<HTMLElement>('.cave-step')

  let ticking = true
  let framePending = false
  const schedule = () => {
    if (framePending) return
    framePending = true
    requestAnimationFrame(frame)
  }
  const frame = () => {
    framePending = false
    if (motionKilled) return
    const vh = window.innerHeight
    for (const d of depthEls) {
      if (!d.visible) continue
      const r = d.el.getBoundingClientRect()
      const offset = r.top + r.height / 2 - vh / 2
      const target = Math.max(-180, Math.min(180, offset * d.depth * -0.16))
      d.current += (target - d.current) * 0.12
      if (Math.abs(target - d.current) < 0.05) d.current = target
      d.el.style.setProperty('--py', `${d.current.toFixed(2)}px`)
    }
    for (const s of scenes) {
      if (!s.visible) continue
      const r = s.el.getBoundingClientRect()
      const p =
        r.height > vh * 1.3
          ? Math.max(0, Math.min(1, -r.top / (r.height - vh)))
          : Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)))
      s.el.style.setProperty('--p', p.toFixed(4))
      if (s.el.dataset.scene === 'cave') {
        caveSteps.forEach((step, i) => {
          step.classList.toggle('is-lit', p > 0.28 + i * 0.14)
        })
      }
    }
    if (ticking) schedule()
  }
  schedule()
  restarts.push(schedule)

  document.addEventListener('visibilitychange', () => {
    ticking = document.visibilityState === 'visible'
    if (ticking) schedule()
  })
}

// ── Cursor lift (paper leans toward the hand) ────────────────────
export function initLift(): void {
  if (reducedMotion || !finePointer) return
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-lift]'))
  if (!els.length) return

  let mx = -9999
  let my = -9999
  let dirty = false
  let running = true
  let tickPending = false
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX
    my = e.clientY
    dirty = true
  }, { passive: true })
  window.addEventListener('scroll', () => { dirty = true }, { passive: true })

  const scheduleTick = () => {
    if (tickPending) return
    tickPending = true
    requestAnimationFrame(tick)
  }
  const tick = () => {
    tickPending = false
    if (motionKilled) return
    if (dirty) {
      dirty = false
      for (const el of els) {
        const r = el.getBoundingClientRect()
        if (r.bottom < -80 || r.top > window.innerHeight + 80) continue
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const dx = mx - cx
        const dy = my - cy
        const dist = Math.hypot(dx, dy)
        const reach = Math.max(r.width, r.height) * 1.1
        const k = Math.max(0, 1 - dist / reach) * 6
        el.style.setProperty('--lx', `${((dx / (dist || 1)) * k).toFixed(2)}px`)
        el.style.setProperty('--ly', `${((dy / (dist || 1)) * k).toFixed(2)}px`)
      }
    }
    if (running) scheduleTick()
  }
  scheduleTick()
  restarts.push(scheduleTick)
  document.addEventListener('visibilitychange', () => {
    running = document.visibilityState === 'visible'
    if (running) scheduleTick()
  })
}

// ── SVG stroke drawing for the cave diagram ──────────────────────
export function initCaveDraw(): void {
  const cave = document.querySelector<SVGSVGElement>('.cave-svg')
  if (!cave) return
  const strokes = cave.querySelectorAll<SVGGeometryElement>('.cave-line, .cave-ray')
  strokes.forEach((p, i) => {
    const len = Math.ceil(p.getTotalLength()) + 2
    p.style.strokeDasharray = String(len)
    if (reducedMotion) return
    p.style.strokeDashoffset = String(len)
    p.style.transition = `stroke-dashoffset 0.9s cubic-bezier(0.165, 0.84, 0.44, 1) ${0.05 * i}s`
  })
  if (reducedMotion) return
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        strokes.forEach((p) => (p.style.strokeDashoffset = '0'))
        io.disconnect()
      }
    },
    { threshold: 0.35 }
  )
  io.observe(cave)
}

// ── Masthead chapter indicator ───────────────────────────────────
export function initMasthead(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.masthead-nav a'))
  const map = new Map(links.map((a) => [a.dataset.nav!, a]))
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          links.forEach((a) => a.removeAttribute('aria-current'))
          map.get(e.target.id)?.setAttribute('aria-current', 'true')
        }
      }
    },
    { rootMargin: '-30% 0px -55% 0px' }
  )
  document.querySelectorAll('.chapter, #index, #opening, #colophon').forEach((c) => io.observe(c))

  // solid bar once content scrolls beneath it — no muddy see-through collisions
  const masthead = document.querySelector('.masthead')
  if (masthead) {
    const onScroll = () => masthead.classList.toggle('is-solid', window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  // if the user flips the motion preference mid-session, settle or re-arm in place
  // (no reload either way: board pins and sorter progress must survive an OS toggle)
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    if (e.matches) {
      motionKilled = true
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'))
      document.querySelectorAll<HTMLElement>('[data-scene]').forEach((el) =>
        el.style.setProperty('--p', el.dataset.scene === 'opening' ? '0' : '1')
      )
      document.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => el.style.setProperty('--py', '0px'))
      document.querySelectorAll<HTMLElement>('[data-lift]').forEach((el) => {
        el.style.setProperty('--lx', '0px')
        el.style.setProperty('--ly', '0px')
      })
    } else if (motionKilled) {
      // preference returned to no-preference: restart the loops that were killed
      // (only possible when the page loaded with motion allowed, so loops exist)
      motionKilled = false
      restarts.forEach((r) => r())
    }
  })
}
