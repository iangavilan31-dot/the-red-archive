/** Belief sorter: file each belief under Inherited / Examined / Still uncertain.
 *  Reflective, not a quiz. Nothing leaves the page — state lives in memory only. */
import { BELIEFS, BINS, type Belief } from './data/content'

export function initSorter(): void {
  const deck = document.getElementById('sorter-deck')!
  const binsHost = document.getElementById('sorter-bins')!
  const status = document.getElementById('sorter-status')!
  const resetBtn = document.getElementById('sorter-reset') as HTMLButtonElement

  let queue: Belief[] = []
  let filed: Record<string, Belief[]> = {}

  const binEls = new Map<string, HTMLButtonElement>()

  for (const bin of BINS) {
    const el = document.createElement('button')
    el.className = 'sorter-bin'
    el.type = 'button'
    el.innerHTML = `
      <span class="bin-label">${bin.label}<span class="bin-count" data-count>0</span></span>
      <span class="bin-hint">${bin.hint}</span>
      <span class="bin-slips" data-slips aria-hidden="true"></span>`
    el.addEventListener('click', () => file(bin.id))
    el.addEventListener('dragover', (e) => {
      e.preventDefault()
      el.classList.add('is-drop-target')
    })
    el.addEventListener('dragleave', () => el.classList.remove('is-drop-target'))
    el.addEventListener('drop', (e) => {
      e.preventDefault()
      el.classList.remove('is-drop-target')
      file(bin.id)
    })
    binEls.set(bin.id, el)
    binsHost.appendChild(el)
  }

  const renderDeck = () => {
    deck.innerHTML = ''
    const top = queue.slice(0, 3)
    top.forEach((belief, i) => {
      const card = document.createElement('div')
      card.className = 'belief-card paper'
      card.dataset.pos = String(i)
      card.style.zIndex = String(10 - i)
      if (i === 0) {
        card.setAttribute('draggable', 'true')
        card.addEventListener('dragstart', (e) => {
          e.dataTransfer?.setData('text/plain', belief.id)
          if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
        })
      } else {
        card.setAttribute('aria-hidden', 'true')
      }
      card.innerHTML = `
        <span class="belief-kicker">BELIEF ${String(BELIEFS.indexOf(belief) + 1).padStart(2, '0')} / ${BELIEFS.length}${i === 0 ? ' · FILE IT' : ''}</span>
        <span class="belief-text">${belief.text}</span>`
      deck.appendChild(card)
    })
    if (!queue.length) {
      const counts = BINS.map((b) => `${filed[b.id].length} ${b.label.toLowerCase()}`).join(' · ')
      deck.innerHTML = `
        <div class="belief-card paper">
          <span class="belief-kicker">FILE 05 · CLOSED</span>
          <span class="belief-text">Ten beliefs filed: ${counts}.<br />
          The uncertain drawer is not a failure. It is the only one that stays open on purpose.</span>
        </div>`
    }
  }

  const updateBins = () => {
    for (const bin of BINS) {
      const el = binEls.get(bin.id)!
      el.querySelector('[data-count]')!.textContent = String(filed[bin.id].length)
      const slips = el.querySelector('[data-slips]')!
      slips.innerHTML = filed[bin.id]
        .map((b, i) => {
          const short = b.text.length > 26 ? b.text.slice(0, 24).trimEnd() + '…' : b.text
          return `<span class="bin-slip" style="--slip-rot:${((i * 47) % 7) - 3}deg">${short}</span>`
        })
        .join('')
      el.setAttribute(
        'aria-label',
        `File the current belief under ${bin.label}. ${bin.hint} Currently holds ${filed[bin.id].length}.`
      )
    }
  }

  // number keys 1/2/3 file the top card while the sorter is on screen
  let sorterVisible = false
  const vis = new IntersectionObserver((es) => {
    sorterVisible = es.some((e) => e.isIntersecting)
  }, { threshold: 0.2 })
  vis.observe(deck.closest('.sorter') as Element)
  document.addEventListener('keydown', (e) => {
    if (!sorterVisible || e.metaKey || e.ctrlKey || e.altKey) return
    const idx = ['1', '2', '3'].indexOf(e.key)
    if (idx >= 0 && queue.length) file(BINS[idx].id)
  })

  const file = (binId: string) => {
    const belief = queue[0]
    if (!belief) return
    const topCard = deck.querySelector<HTMLElement>('.belief-card[data-pos="0"]')
    filed[binId].push(belief)
    queue = queue.slice(1)
    const binLabel = BINS.find((b) => b.id === binId)!.label
    status.textContent = queue.length
      ? `Filed “${belief.text}” under ${binLabel}. ${queue.length} remaining.`
      : `Filed “${belief.text}” under ${binLabel}. All ten filed.`
    if (topCard) {
      topCard.classList.add('is-leaving')
      window.setTimeout(() => {
        renderDeck()
        updateBins()
      }, 240)
    } else {
      renderDeck()
      updateBins()
    }
    if (!queue.length) resetBtn.hidden = false
  }

  const reset = () => {
    queue = [...BELIEFS]
    filed = Object.fromEntries(BINS.map((b) => [b.id, []]))
    status.textContent = ''
    resetBtn.hidden = true
    renderDeck()
    updateBins()
  }

  resetBtn.addEventListener('click', reset)
  reset()
}
