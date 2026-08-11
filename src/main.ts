import './styles/fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/chapters.css'
import './styles/motion.css'

import { initReveals, initThreads, initParallax, initLift, initCaveDraw, initMasthead } from './motion/engine'
import { initPanel } from './panel'
import { initClips } from './clips'
import { initDossier } from './dossier'
import { initBoard } from './board'
import { initSorter } from './sorter'
import { COLOPHON } from './data/content'

const panel = initPanel()
initClips(panel.open)
initDossier()
initBoard()
initSorter()

// colophon
const cols = document.getElementById('colophon-cols')!
cols.innerHTML = COLOPHON.map(
  (g) => `
  <div class="colophon-group">
    <h3>${g.heading}</h3>
    <ul>${g.items.map((i) => `<li>${i}</li>`).join('')}</ul>
  </div>`
).join('')

// motion last: reveals need the rendered DOM
initReveals()
initThreads()
initParallax()
initLift()
initCaveDraw()
initMasthead()
