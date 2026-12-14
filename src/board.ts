/** Conspiracy evidence board: pin evidence, watch the claim's standing move. */
import { EVIDENCE, KIND_LABEL } from './data/content'
import { reducedMotion } from './motion/engine'

export function initBoard(): void {
  const board = document.querySelector<HTMLElement>('.board')
  const grid = document.getElementById('board-grid')!
  const needle = document.getElementById('bm-needle')!
  const verdict = document.getElementById('board-verdict')!
  const lampBtn = document.getElementById('lamp-toggle')!
  const claimEl = board?.querySelector<HTMLElement>('.board-claim')
  if (!board || !claimEl) return

  const pinned = new Set<string>()

  const reset = document.getElementById('reset-board') as HTMLButtonElement
  reset.addEventListener('click', () => {
    for (const id of pinned) {
      const card = cards.get(id)!
      card.classList.remove('is-pinned')
      card.setAttribute('aria-pressed', 'false')
      card.querySelector('.ev-pin-label')!.textContent = 'PIN TO BOARD'
    }
    pinned.clear()
    update()
    lampBtn.focus({ preventScroll: true })
  })

  // thread overlay
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.classList.add('board-threads')
  svg.setAttribute('aria-hidden', 'true')
  board.appendChild(svg)

  const cards = new Map<string, HTMLButtonElement>()

  for (const ev of EVIDENCE) {
    const card = document.createElement('button')
    card.className = 'ev-card paper'
    card.type = 'button'
    card.dataset.kind = ev.kind
    card.setAttribute('aria-pressed', 'false')
    card.innerHTML = `
      <span class="ev-kind">${KIND_LABEL[ev.kind]}</span>
      <span class="ev-title">${ev.title}</span>
      <span class="ev-body">${ev.body}</span>
      <span class="ev-src">${ev.source}</span>
      <span class="ev-foot">
        <span class="ev-pin-label">PIN TO BOARD</span>
        <span class="ev-weight">${ev.weight === 0 ? 'ADDS NOTHING' : `CLAIM STRENGTH ${ev.weight > 0 ? '+' : ''}${ev.weight}`}</span>
      </span>`
    card.addEventListener('click', () => toggle(ev.id))
    cards.set(ev.id, card)
    grid.appendChild(card)
  }

  const drawThreads = () => {
    svg.innerHTML = ''
    const boardRect = board.getBoundingClientRect()
    const claimRect = claimEl.getBoundingClientRect()
    const cx = claimRect.left - boardRect.left + claimRect.width / 2
    const cy = claimRect.bottom - boardRect.top
    svg.setAttribute('viewBox', `0 0 ${boardRect.width} ${boardRect.height}`)
    svg.setAttribute('width', String(boardRect.width))
    svg.setAttribute('height', String(boardRect.height))
    for (const id of pinned) {
      const card = cards.get(id)!
      const r = card.getBoundingClientRect()
      const x = r.left - boardRect.left + r.width / 2
      const y = r.top - boardRect.top + 10
      const midY = Math.min(cy, y) - Math.max(60, Math.abs(y - cy) * 0.25)
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('d', `M ${cx} ${cy} C ${cx} ${midY}, ${x} ${midY}, ${x} ${y}`)
      svg.appendChild(path)
      const len = Math.ceil(path.getTotalLength()) + 2
      path.style.setProperty('--len', String(len))
      if (reducedMotion) path.style.strokeDashoffset = '0'
    }
  }

  const update = () => {
    let score = 0
    for (const id of pinned) score += EVIDENCE.find((e) => e.id === id)!.weight
    const pinnedCount = pinned.size
    reset.disabled = pinnedCount === 0

    // score range is 0 … -16 for this case; map to needle position
    const min = EVIDENCE.reduce((a, e) => a + Math.min(0, e.weight), 0)
    const t = min === 0 ? 0.5 : 0.5 + (score / Math.abs(min)) * 0.5 // 0.5 center → 0 left
    needle.style.left = `${(t * 100).toFixed(1)}%`
    needle.style.background = score < -6 ? 'var(--blood-hot)' : 'var(--gold)'

    if (pinnedCount === 0) {
      verdict.textContent = 'Pin evidence to weigh the claim.'
    } else if (score === 0) {
      verdict.innerHTML =
        'Standing: <strong>0</strong>. These items give no independent support to the claim.'
    } else if (score > -6) {
      verdict.innerHTML = `Standing: <strong>${score}</strong>. The claim is losing to its own evidence.`
    } else if (pinnedCount < EVIDENCE.length) {
      verdict.innerHTML = `Standing: <strong>${score}</strong>. Verified facts contradict the claim from every side.`
    } else {
      verdict.innerHTML =
        `Standing: <strong>${score} · CLAIM COLLAPSES</strong>. ` +
        'All nine pieces are pinned. None supports the claim. The weights illustrate how the sources compare.'
    }
    drawThreads()
  }

  const toggle = (id: string) => {
    const card = cards.get(id)!
    if (pinned.has(id)) {
      pinned.delete(id)
      card.classList.remove('is-pinned')
      card.setAttribute('aria-pressed', 'false')
      card.querySelector('.ev-pin-label')!.textContent = 'PIN TO BOARD'
    } else {
      pinned.add(id)
      card.classList.add('is-pinned')
      card.setAttribute('aria-pressed', 'true')
      card.querySelector('.ev-pin-label')!.textContent = 'UNPIN'
    }
    update()
  }

  window.addEventListener('resize', () => drawThreads(), { passive: true })

  // UV lamp
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const hint = board.querySelector('.board-hint')
  lampBtn.addEventListener('click', () => {
    const on = lampBtn.getAttribute('aria-pressed') !== 'true'
    lampBtn.setAttribute('aria-pressed', String(on))
    board.classList.toggle('is-lamp-on', on)
    board.classList.toggle('has-pointer', on && finePointer && !reducedMotion)
    lampBtn.textContent = on ? 'UV LAMP ON · SWEEP THE BOARD' : 'UV LAMP · INSPECT THE BOARD'
    if (hint) {
      hint.textContent = on
        ? 'Sweep the lamp. The archive keeps its notes in invisible ink.'
        : 'Pin each piece of evidence. Watch what the claim can actually hold.'
    }
  })
  if (finePointer) {
    board.addEventListener('pointermove', (e) => {
      const r = board.getBoundingClientRect()
      board.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(2)}%`)
      board.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(2)}%`)
    }, { passive: true })
  }
}
