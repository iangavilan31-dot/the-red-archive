/** Ideology comparison dossier: folder tabs over a two-column sheet. */
import { DOSSIER } from './data/content'

export function initDossier(): void {
  const tablist = document.querySelector<HTMLElement>('.dossier-tabs')
  const panelC = document.getElementById('dossier-panel-communism')!
  const panelK = document.getElementById('dossier-panel-capitalism')!
  if (!tablist) return

  let active = DOSSIER[0].id
  const tabs = new Map<string, HTMLButtonElement>()

  const render = (rowId: string, instant = false) => {
    const row = DOSSIER.find((r) => r.id === rowId)!
    const fill = () => {
      panelC.innerHTML = row.communism.map((p) => `<p>${p}</p>`).join('')
      panelK.innerHTML = row.capitalism.map((p) => `<p>${p}</p>`).join('')
      panelC.classList.remove('is-swapping')
      panelK.classList.remove('is-swapping')
    }
    if (instant) {
      fill()
      return
    }
    panelC.classList.add('is-swapping')
    panelK.classList.add('is-swapping')
    window.setTimeout(fill, 220)
  }

  DOSSIER.forEach((row, i) => {
    const tab = document.createElement('button')
    tab.className = 'dossier-tab'
    tab.type = 'button'
    tab.role = 'tab'
    tab.id = `dossier-tab-${row.id}`
    tab.textContent = row.label
    tab.setAttribute('aria-selected', String(i === 0))
    tab.tabIndex = i === 0 ? 0 : -1
    tab.addEventListener('click', () => select(row.id))
    tab.addEventListener('keydown', (e) => {
      const idx = DOSSIER.findIndex((r) => r.id === active)
      let next = -1
      if (e.key === 'ArrowRight') next = (idx + 1) % DOSSIER.length
      if (e.key === 'ArrowLeft') next = (idx - 1 + DOSSIER.length) % DOSSIER.length
      if (e.key === 'Home') next = 0
      if (e.key === 'End') next = DOSSIER.length - 1
      if (next >= 0) {
        e.preventDefault()
        select(DOSSIER[next].id)
        tabs.get(DOSSIER[next].id)!.focus()
      }
    })
    tabs.set(row.id, tab)
    tablist.appendChild(tab)
  })

  const select = (rowId: string) => {
    if (rowId === active) return
    active = rowId
    tabs.forEach((tab, id) => {
      tab.setAttribute('aria-selected', String(id === rowId))
      tab.tabIndex = id === rowId ? 0 : -1
    })
    render(rowId)
  }

  panelC.setAttribute('aria-labelledby', 'dossier-tab-definition')
  panelK.setAttribute('aria-labelledby', 'dossier-tab-definition')
  render(active, true)
}
