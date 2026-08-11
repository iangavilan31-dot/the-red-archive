/** Chapter III wings: the ledger wall, the mechanism room, the Sankara case log.
 *  Everything is walked through by scrolling; nothing hides behind a tab. */
import { DOSSIER, MECHANISMS, SANKARA_LOG } from './data/content'

export function initSystemWing(): void {
  const ledger = document.getElementById('ledger')
  if (ledger) {
    // each layer is a room, not a table row: the leading side alternates, the
    // walls are named once at the door, and the sides are never equal width
    ledger.innerHTML = DOSSIER.map((row, i) => {
      const redLeads = i % 2 === 0
      const sides = [
        `<div class="lr-side" data-side="communism">
           ${row.communism.map((p) => `<p class="lr-line">${p}</p>`).join('')}
         </div>`,
        `<div class="lr-side" data-side="capitalism">
           ${row.capitalism.map((p) => `<p class="lr-line">${p}</p>`).join('')}
         </div>`,
      ]
      return `
      <section class="ledger-room ${redLeads ? 'is-red-lead' : 'is-black-lead'}" data-row="${row.id}">
        <h3 class="lr-layer"><span class="lr-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${row.label}</h3>
        ${redLeads ? sides.join('') : sides.reverse().join('')}
      </section>`
    }).join('')
  }

  const mechs = document.getElementById('mechs')
  if (mechs) {
    mechs.innerHTML = MECHANISMS.map(
      (m) => `
      <article class="mech" id="${m.id}" data-mark="${m.num}">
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
