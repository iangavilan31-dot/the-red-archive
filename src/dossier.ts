/** Chapter III wings: the ledger wall, the mechanism room, the Sankara case log.
 *  Everything is walked through by scrolling; nothing hides behind a tab. */
import { DOSSIER, MECHANISMS, SANKARA_LOG } from './data/content'

export function initSystemWing(): void {
  const ledger = document.getElementById('ledger')
  if (ledger) {
    ledger.innerHTML = DOSSIER.map(
      (row, i) => `
      <section class="ledger-row" data-row="${row.id}">
        <p class="lr-layer"><span class="lr-num">${String(i + 1).padStart(2, '0')}</span>${row.label}</p>
        <div class="lr-side" data-side="communism">
          <h3 class="lr-name">COMMUNISM</h3>
          ${row.communism.map((p) => `<p class="lr-line">${p}</p>`).join('')}
        </div>
        <div class="lr-side" data-side="capitalism">
          <h3 class="lr-name">CAPITALISM</h3>
          ${row.capitalism.map((p) => `<p class="lr-line">${p}</p>`).join('')}
        </div>
      </section>`
    ).join('')
  }

  const mechs = document.getElementById('mechs')
  if (mechs) {
    mechs.innerHTML = MECHANISMS.map(
      (m) => `
      <article class="mech" id="${m.id}">
        <p class="mech-num" aria-hidden="true">${m.num}</p>
        <h4 class="mech-title">${m.title}</h4>
        <p class="mech-stand">${m.standfirst}</p>
        <div class="mech-body">${m.body.map((p) => `<p>${p}</p>`).join('')}</div>
        ${
          m.figure
            ? `<div class="mech-figure"><span class="mf-big">${m.figure.big}</span><span class="mf-small">${m.figure.small}</span></div>`
            : ''
        }
        <p class="mech-src">${m.source}</p>
      </article>`
    ).join('')
  }

  const log = document.getElementById('case-log')
  if (log) {
    log.innerHTML = SANKARA_LOG.map(
      (e) => `<li class="case-entry"><span class="ce-year">${e.year}</span><span class="ce-text">${e.text}</span></li>`
    ).join('')
  }
}
