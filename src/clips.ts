/** Render clipping buttons for each chapter from the content data. */
import { DOCS } from './data/content'
import { tagStamp } from './panel'

export function initClips(openPanel: (id: string, opener?: HTMLElement) => void): void {
  document.querySelectorAll<HTMLElement>('[data-clip-group]').forEach((row) => {
    const group = row.dataset.clipGroup
    const docs = DOCS.filter((d) => d.group === group)
    for (const doc of docs) {
      const btn = document.createElement('button')
      btn.className = 'clip paper'
      btn.type = 'button'
      btn.setAttribute('aria-haspopup', 'dialog')
      btn.innerHTML = `
        <span class="clip-kicker">${doc.kicker}</span>
        <span class="clip-title">${doc.title}</span>
        <span class="clip-teaser">${doc.teaser}</span>
        <span class="clip-foot">
          <span class="clip-open">OPEN FILE</span>
          ${tagStamp(doc.tag)}
        </span>`
      btn.addEventListener('click', () => openPanel(doc.id, btn))
      row.appendChild(btn)
    }
  })
}
