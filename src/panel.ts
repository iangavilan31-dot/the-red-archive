/** Reading panel: a focused dossier view for one clipping. */
import { DOCS, type Cred } from './data/content'

const TAG_STYLE: Record<Cred, { cls: string; label: string; gloss: string }> = {
  documented: { cls: 'stamp-gold', label: 'DOCUMENTED', gloss: 'Attribution and facts verified against primary sources.' },
  interpretation: { cls: 'stamp-slate', label: 'INTERPRETATION', gloss: 'A reading. Filed as theory, not finding.' },
  disputed: { cls: 'stamp-red', label: 'DISPUTED', gloss: 'Serious sources disagree. Filed open.' },
  misattributed: { cls: 'stamp-red', label: 'MISATTRIBUTED', gloss: 'The famous version fails its source check.' },
}

export function tagStamp(tag: Cred): string {
  const t = TAG_STYLE[tag]
  return `<span class="stamp ${t.cls}">${t.label}</span>`
}

export function tagGloss(tag: Cred): string {
  return TAG_STYLE[tag].gloss
}

export function initPanel(): { open: (docId: string, opener?: HTMLElement) => void } {
  const panel = document.getElementById('panel') as HTMLDialogElement
  const kicker = document.getElementById('panel-kicker')!
  const title = document.getElementById('panel-title')!
  const body = document.getElementById('panel-body')!
  const closeBtn = document.getElementById('panel-close')!

  let currentOpener: HTMLElement | null = null

  closeBtn.addEventListener('click', () => panel.close())

  panel.addEventListener('click', (e) => {
    if (e.target === panel) panel.close()
  })

  panel.addEventListener('close', () => {
    currentOpener?.classList.remove('is-open-source')
    currentOpener = null
  })

  const open = (docId: string, opener?: HTMLElement) => {
    currentOpener = opener ?? null
    opener?.classList.add('is-open-source')
    const doc = DOCS.find((d) => d.id === docId)
    if (!doc) {
      currentOpener?.classList.remove('is-open-source')
      currentOpener = null
      return
    }
    kicker.textContent = doc.kicker
    title.textContent = doc.title
    const quote = doc.quote
      ? `<blockquote class="panel-quote">${doc.quote.text}<footer>${doc.quote.cite}</footer></blockquote>`
      : ''
    body.innerHTML = `
      <p class="panel-tag">${tagStamp(doc.tag)}<span class="panel-tag-gloss">${tagGloss(doc.tag)}</span></p>
      ${quote}
      ${doc.body.map((p) => `<p>${p}</p>`).join('')}
      <div class="panel-sources">
        <h4>SOURCES</h4>
        <ul>${doc.sources.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>`
    panel.showModal()
    panel.scrollTop = 0
    body.parentElement!.scrollTop = 0
  }

  return { open }
}
