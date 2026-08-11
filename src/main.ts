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
import { COLOPHON } from './data/content'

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
