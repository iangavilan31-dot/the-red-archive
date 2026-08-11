# DESIGN — The Red Archive

## Scene sentence
A visitor alone at night in a sealed records room: charcoal darkness, one desk lamp, cream folders and torn clippings pinned under red thread. Dark stage, lit paper props.

## Color (Full palette, named roles)
- `--ink-room`  oklch(0.16 0.008 60)  ≈ #1a1714 — the dark room (never pure black)
- `--ink`       oklch(0.22 0.01 50) — charcoal ink on paper
- `--paper`     oklch(0.92 0.025 85) ≈ #ece1cb — aged cream paper
- `--paper-dim` oklch(0.86 0.03 80) — shadowed paper
- `--dirty`     oklch(0.80 0.015 75) — dirty white
- `--blood`     oklch(0.45 0.17 25) ≈ #8d1420 — deep blood red (large fields, thread)
- `--blood-hot` oklch(0.55 0.21 27) ≈ #c02231 — stamp/alert red (small, active)
- `--gold`      oklch(0.68 0.08 85) — faded gold (sparing: seals, verified stamps)
- `--slate`     oklch(0.55 0.05 240) — muted blue (sparing: interpretation labels, annotations)

Rule: red carries identity; gold and slate never exceed a few percent of any viewport.

## Typography
- Headlines: Archivo Black, uppercase, tracking -0.03em, leading 0.85, clamp(3rem, 11vw, 15rem). May fill the viewport, may interleave behind/in front of portraits.
- Body: Inter 400/600, 16–19px, max 62ch, generous leading.
- Archival serif: Old Standard TT (newspaper clippings, quotations).
- Labels/catalog: IBM Plex Mono, ≥11px, uppercase, tracking 0.08em — legible, never decorative dust.
- Annotations: Caveat, red or slate ink, sparing (2–3 per chapter).

## Materials
Grayscale cutout portraits (BiRefNet), torn-edge masks, halftone on oversized background portraits only, photocopier grain at low opacity, redaction bars, archival stamps (rotated 2–4deg, blood-hot), fold lines, film dust. Negative space is preserved; texture never covers a full viewport.

## Depth & motion
- rAF parallax on [data-depth] layers, transform-only, lerped
- Red thread: SVG stroke-dash draw on scroll
- Tilt ≤3deg on inspected cards; cursor-lift ≤6px on fragments
- Chapter transitions read as opening files; ease-out-quart/expo everywhere; nothing bounces
- prefers-reduced-motion: parallax off, threads pre-drawn, fades only

## Bans (from impeccable + house rules)
No border-left accent stripes, no gradient text, no glassmorphism, no identical card grids, no modals-as-reflex (reading panel is a deliberate dossier, keyboard-trapped dialog), no scanlines, no border-radius except none/2px on paper.
