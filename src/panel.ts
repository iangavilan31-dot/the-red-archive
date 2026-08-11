/** Reading panel: a focused dossier view for one clipping. */
import { DOCS, type Cred } from './data/content'

const TAG_STYLE: Record<Cred, { cls: string; label: string }> = {
  documented: { cls: 'stamp-gold', label: 'DOCUMENTED' },
  interpretation: { cls: 'stamp-slate', label: 'INTERPRETATION' },
  disputed: { cls: 'stamp-red', label: 'DISPUTED' },
  misattributed: { cls: 'stamp-red', label: 'MISATTRIBUTED' },
}

export function tagStamp(tag: Cred): string {
  const t = TAG_STYLE[tag]
  return `<span class="stamp ${t.cls}">${t.label}</span>`
}

export function initPanel(): { open: (docId: string) => void } {
  const panel = document.getElementById('panel') as HTMLDialogElement
  const kicker = document.getElementById('panel-kicker')!
  const title = document.getElementById('panel-title')!
  const body = document.getElementById('panel-body')!
  const closeBtn = document.getElementById('panel-close')!

  closeBtn.addEventListener('click', () => panel.close())

  panel.addEventListener('click', (e) => {
    if (e.target === panel) panel.close()
  })

  const open = (docId: string) => {
    const doc = DOCS.find((d) => d.id === docId)
    if (!doc) return
    kicker.textContent = doc.kicker
    title.textContent = doc.title
    const quote = doc.quote
      ? `<blockquote class="panel-quote">${doc.quote.text}<footer>${doc.quote.cite}</footer></blockquote>`
      : ''
    body.innerHTML = `
      <p class="panel-tag">${tagStamp(doc.tag)}</p>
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
