import './styles/fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/chapters.css'
import './styles/motion.css'

import { initReveals, initThreads, initParallax, initLift, initCaveDraw, initMasthead } from './motion/engine'
import { initPanel } from './panel'
import { initClips } from './clips'
import { initSystemWing } from './dossier'
import { initBoard } from './board'
import { initSorter } from './sorter'
import { COLOPHON, DOCS } from './data/content'

const panel = initPanel()
initClips(panel.open)
initSystemWing()
initBoard()
initSorter()

// colophon: every entry carries an accession code, like everything else in the archive
const cols = document.getElementById('colophon-cols')!
cols.innerHTML = COLOPHON.map(
  (g) => `
  <div class="colophon-group">
    <h3>${g.heading}</h3>
    <ul>${g.items
      .map(
        (i, n) =>
          `<li><span class="col-code" aria-hidden="true">SRC ${g.heading[0]}-${String(n + 1).padStart(2, '0')}</span>${i.replace(/Wikimedia Commons/g, 'Wikimedia Commons')}</li>`
      )
      .join('')}</ul>
  </div>`
).join('')

// motion last: reveals need the rendered DOM
initReveals()
initThreads()
initParallax()
initLift()
initCaveDraw()
initMasthead()

// Search the same records shown in the reading panel, including their source notes.
const input = document.querySelector<HTMLInputElement>('#search-docs')!
const kind = document.querySelector<HTMLSelectElement>('#select-tag')!
const results = document.getElementById('search-list')!
const count = document.getElementById('search-count')!
const clean = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const cards = DOCS.map(doc => ({
  doc,
  text: clean([doc.kicker, doc.title, doc.teaser, doc.quote?.text, doc.quote?.cite,
               ...doc.sources, ...doc.body].join(' ').replace(/<[^>]+>/g, ' '))
}))

function search() {
  const words = clean(input.value.trim()).split(/\s+/).filter(Boolean)
  results.replaceChildren()
  results.hidden = !kind.value && !words.length
  if (results.hidden) {
    count.textContent = ''
    return
  }
  for (const {doc,text} of cards) {
    if ((kind.value && doc.tag !== kind.value) || !words.every(w => text.includes(w))) continue
    const item = document.createElement('li')
    const open = document.createElement('button')
    open.type = 'button'
    open.textContent = doc.title
    const tag = document.createElement('span')
    tag.textContent = doc.tag
    open.append(tag)
    open.addEventListener('click', () => panel.open(doc.id, open))
    item.append(open)
    results.append(item)
  }
  const n = results.childElementCount
  count.textContent = n ? n + (n === 1 ? ' clipping' : ' clippings') : 'No matches. Try a different term or reset the filters.'
}
input.addEventListener('input', search)
kind.addEventListener('change', search)
document.getElementById('clear-docs')!.addEventListener('click', () => {
  input.value = kind.value = ''
  search()
  input.focus()
})
search()
