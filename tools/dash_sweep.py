"""One-time copy edit: remove em dashes from editorial prose (house rule).
Verbatim quotations keep their original punctuation."""
import io

P = r"C:\Projects with Code\websites\the-red-archive\src\data\content.ts"
s = io.open(P, encoding="utf-8").read()

PAIRS = [
  # cite lines -> interpunct separators
  ("NIETZSCHE, THE GAY SCIENCE §270 (1882), TR. THOMAS COMMON, 1910", "NIETZSCHE · THE GAY SCIENCE §270, 1882 · TR. COMMON, 1910"),
  ("C. G. JUNG, PSYCHOLOGY AND ALCHEMY, CW 12 §126 (TR. HULL)", "C. G. JUNG · PSYCHOLOGY AND ALCHEMY · CW 12 §126 · TR. HULL"),
  ("C. G. JUNG, CW 9i §221 (TR. HULL)", "C. G. JUNG · CW 9i §221 · TR. HULL"),
  ("THE GENUINE LINE: C. G. JUNG, AION, CW 9ii §126 (TR. HULL)", "THE GENUINE LINE · C. G. JUNG · AION, CW 9ii §126 · TR. HULL"),
  ("NIETZSCHE, BEYOND GOOD AND EVIL §146 (1886), TR. HELEN ZIMMERN, 1906", "NIETZSCHE · BEYOND GOOD AND EVIL §146, 1886 · TR. ZIMMERN, 1906"),
  ("PLATO, REPUBLIC VII, 515c, TR. BENJAMIN JOWETT (PUBLIC DOMAIN)", "PLATO · REPUBLIC VII, 515c · TR. JOWETT"),
  ("MARX & ENGELS, MANIFESTO OF THE COMMUNIST PARTY, 1848 (TR. MOORE, 1888)", "MARX & ENGELS · MANIFESTO, 1848 · TR. MOORE, 1888"),
  ("ADAM SMITH, WEALTH OF NATIONS I.x, 1776 (PUBLIC DOMAIN)", "ADAM SMITH · WEALTH OF NATIONS I.x, 1776"),
  # prose
  ("The line most people know — <em>become who you are</em> — is a modern translation.",
   "The line most people know, <em>become who you are</em>, is a modern translation."),
  ("what you will not look at, you will meet outside — in the people you inexplicably hate, in the causes you join too fast.",
   "what you will not look at, you will meet outside: in the people you inexplicably hate, in the causes you join too fast."),
  ("The version on posters — <em>until you make the unconscious conscious, it will direct your life and you will call it fate</em> — appears nowhere",
   "The poster version, <em>until you make the unconscious conscious, it will direct your life and you will call it fate</em>, appears nowhere"),
  ("a red leather folio he called <em>Liber Novus</em> — the Red Book.",
   "a red leather folio he called <em>Liber Novus</em>: the Red Book."),
  ("Every argument about dangerous knowledge since — the apple, the forbidden book, the leaked file — runs on rails this story laid down first.",
   "Every argument about dangerous knowledge since (the apple, the forbidden book, the leaked file) runs on rails this story laid down first."),
  ("blinded twice: first by the light, then — on returning — by the laughter",
   "blinded twice: first by the light, then, on returning, by the laughter"),
  ("Joseph Campbell catalogued one loop of it — departure, initiation, return — as the \"monomyth\" in 1949",
   "Joseph Campbell catalogued one loop of it (departure, initiation, return) as the \"monomyth\" in 1949"),
  ("They were built to make terror survivable — to give loss a shape, and a community one story to stand inside.",
   "They were built to make terror survivable: to give loss a shape, and a community one story to stand inside."),
  ("and it still runs — in national origin stories, in brand legends, in the hero arcs",
   "and it still runs: in national origin stories, in brand legends, in the hero arcs"),
  ("footnoted the very first noun — <em>that is, all written history</em> — quietly narrowing the claim",
   "footnoted the very first noun (<em>that is, all written history</em>), quietly narrowing the claim"),
  ("what he called the commodity's \"fetish\" — the way prices hide the human arrangements behind them.",
   "what he called the commodity's \"fetish,\" his name for the way prices hide the human arrangements behind them."),
  ("Smith's butcher-and-baker line — self-interest, not benevolence, puts dinner on the table — is quoted as a blank check for markets.",
   "Smith's butcher-and-baker line, the one about self-interest rather than benevolence putting dinner on the table, is quoted as a blank check for markets."),
  ("one-party states with planned economies — rapid industrialization and mass literacy on one page; engineered famines, purges, shortages, and censorship on the next.",
   "one-party states with planned economies: rapid industrialization and mass literacy on one page; engineered famines, purges, shortages, and censorship on the next."),
  ("Two centuries of unprecedented wealth and longevity gains — and the same ledger holds child labor, colonial extraction, crashes (1929, 2008), and inequalities",
   "Two centuries of unprecedented wealth and longevity gains. The same ledger holds child labor, colonial extraction, crashes (1929, 2008), and inequalities"),
  ("judge each system by its full file — promise, practice, and the gap — not by its poster or its enemy's poster.",
   "judge each system by its full file (promise, practice, and the gap), not by its poster or its enemy's poster."),
  ("They are proof the message was <em>engineered</em> — which is exactly when the archive asks to see the evidence separately.",
   "They are proof the message was <em>engineered</em>, which is exactly when the archive asks to see the evidence separately."),
  ("The famous zinger — capitalism as <em>the nastiest of men doing the nastiest of things for the greatest good of everyone</em> — is pinned to John Maynard Keynes",
   "The famous zinger, capitalism as <em>the nastiest of men doing the nastiest of things for the greatest good of everyone</em>, is pinned to John Maynard Keynes"),
  ("the earliest known attribution is a 1951 book quoting Keynes <em>without citation</em>.",
   "the earliest known attribution is a 1951 book quoting Keynes <em>without citation</em>."),
  ("capitalism \"succeeds in using the nastiest motives of nasty people for the ultimate benefit of society\" — itself prefaced with <em>it has been said</em>.",
   "capitalism \"succeeds in using the nastiest motives of nasty people for the ultimate benefit of society,\" itself prefaced with <em>it has been said</em>."),
  ("had discovered life on the Moon — bipedal beavers, unicorns, and winged humanoids",
   "had discovered life on the Moon: bipedal beavers, unicorns, and winged humanoids"),
  ("(Leman & Cinnirella, 2007 — the same assassination story draws more conspiracy belief",
   "(Leman & Cinnirella, 2007: the same assassination story draws more conspiracy belief"),
  ("and repetition alone raises believability — the illusory-truth effect, first demonstrated in 1977",
   "And repetition alone raises believability: the illusory-truth effect, first demonstrated in 1977"),
  ("The program surfaced anyway — through the 1975 Church Committee, and ~20,000 pages that survived",
   "The program surfaced anyway: through the 1975 Church Committee, and ~20,000 pages that survived"),
  ("The memo was declassified in 1997 — signed, dated, real.",
   "The memo was declassified in 1997: signed, dated, real."),
  ("the boring things: documents, hearings, testimony under oath — the same standard that dissolves the fake ones.",
   "the boring things: documents, hearings, testimony under oath. The same standard dissolves the fake ones."),
  ("The 1967 dispatch exists — but the phrase does not start there.",
   "The 1967 dispatch exists, but the phrase does not start there."),
  ("spread without checking the language's actual history — the archive files this one with quiet satisfaction.",
   "spread without checking the language's actual history. The archive files this one with quiet satisfaction."),
  # evidence board
  ("Five retroreflector arrays sit on the Moon — three placed by Apollo 11, 14 and 15 crews.",
   "Five retroreflector arrays sit on the Moon, three of them placed by Apollo 11, 14 and 15 crews."),
  ("studied by 500+ scientists in 15+ countries over five decades — including labs with every incentive to find fraud.",
   "studied by 500+ scientists in 15+ countries over five decades, including labs with every incentive to find fraud."),
  ("The USSR — mid-space-race, with every reason to cry fraud — monitored the missions",
   "The USSR, mid-race and with every reason to cry fraud, monitored the missions"),
  ("India's Chandrayaan-2 — a different nation's hardware — has imaged them independently.",
   "India's Chandrayaan-2, a different nation's hardware, has imaged them independently."),
  ("The flag moves only while astronauts handle the pole — and in vacuum there is no air to damp the motion",
   "The flag moves only while astronauts handle the pole, and in vacuum there is no air to damp the motion"),
  ("Surface photos were exposed for brilliant daylight — fast shutter, small aperture.",
   "Surface photos were exposed for brilliant daylight: fast shutter, small aperture."),
  ("the silence is not neutral — it is evidence the other way.",
   "the silence is not neutral; it is evidence the other way."),
  ("cosmic-ray exposure ages of millions of years and formed without water — properties no 1960s lab could fabricate at scale",
   "cosmic-ray exposure ages of millions of years and formed without water: properties no 1960s lab could fabricate at scale"),
  ("downstream of Vietnam and Watergate — real deceptions that made \"they lied about this too\" feel cheap to believe.",
   "downstream of Vietnam and Watergate, real deceptions that made \"they lied about this too\" feel cheap to believe."),
  # dossier
  ("the means of production — land, factories, capital — are owned in common.",
   "the means of production (land, factories, capital) are owned in common."),
  ("Delivered rapid industrialization and mass literacy — alongside engineered famines, purges, shortages, and censorship.",
   "Delivered rapid industrialization and mass literacy, alongside engineered famines, purges, shortages, and censorship."),
  ("Two centuries of unmatched wealth and longevity gains, unevenly shared.",
   "Two centuries of unmatched wealth and longevity gains, unevenly shared."),
  ("the Nordic model taxes markets heavily to fund universal safety nets.",
   "the Nordic model taxes markets heavily to fund universal safety nets."),
  ("Without market prices, planners fly blind — the \"calculation problem\" (Mises, Hayek).",
   "Without market prices, planners fly blind: the \"calculation problem\" (Mises, Hayek)."),
  ("Marxism-Leninism, Trotskyism, Maoism — rival heirs, each claiming the true reading.",
   "Marxism-Leninism, Trotskyism, Maoism: rival heirs, each claiming the true reading."),
  ("Marx's charge: workers produce the value, owners keep the surplus — freedom of contract masking unequal power.",
   "Marx's charge: workers produce the value, owners keep the surplus, and freedom of contract masks unequal power."),
  # colophon separators
  ("Nietzsche — The Gay Science", "Nietzsche · The Gay Science"),
  ("Jung — CW 9i §221; CW 9ii §126; CW 12 §126; CW 13 §335", "Jung · CW 9i §221; CW 9ii §126; CW 12 §126; CW 13 §335"),
  ("Marx & Engels — Manifesto of the Communist Party", "Marx & Engels · Manifesto of the Communist Party"),
  ("Adam Smith — Wealth of Nations, 1776 (I.ii, I.x)", "Adam Smith · Wealth of Nations, 1776 (I.ii, I.x)"),
  ("Plato — Republic VII, 514a–520a (tr. Jowett, 1888). Hesiod — Theogony 507–616 (tr. Evelyn-White, 1914).",
   "Plato · Republic VII, 514a–520a (tr. Jowett, 1888). Hesiod · Theogony 507–616 (tr. Evelyn-White, 1914)."),
  ("Friedrich Nietzsche — photograph by Gustav Schultze, Naumburg, 1882.", "Friedrich Nietzsche · photograph by Gustav Schultze, Naumburg, 1882."),
  ("C. G. Jung — portrait, ETH-Bibliothek Zürich, Bildarchiv (Portr_14163).", "C. G. Jung · portrait, ETH-Bibliothek Zürich, Bildarchiv (Portr_14163)."),
  ("Karl Marx — photograph by John Jabez Edwin Mayall, 1875.", "Karl Marx · photograph by John Jabez Edwin Mayall, 1875."),
  ("Adam Smith — posthumous engraved portrait.", "Adam Smith · posthumous engraved portrait."),
  ("Zeus of Otricoli — photograph by Marie-Lan Nguyen (Jastrow).", "Zeus of Otricoli · photograph by Marie-Lan Nguyen (Jastrow)."),
  ("Buzz Aldrin on the Moon — NASA photograph AS11-40-5903 (Neil Armstrong), 1969.", "Buzz Aldrin on the Moon · NASA photograph AS11-40-5903 (Neil Armstrong), 1969."),
  ("Apollo 11 bootprint — NASA photograph AS11-40-5877 (Buzz Aldrin), 1969.", "Apollo 11 bootprint · NASA photograph AS11-40-5877 (Buzz Aldrin), 1969."),
  ("\"Lunar animals\" lithograph — New York Sun, 1835.", "\"Lunar animals\" lithograph · New York Sun, 1835."),
  ("Prometheus Brings Fire — Heinrich Füger, 1817.", "Prometheus Brings Fire · Heinrich Füger, 1817."),
  ("Medusa — Caravaggio, c. 1597, Uffizi Gallery.", "Medusa · Caravaggio, c. 1597, Uffizi Gallery."),
]

missed = []
for old, new in PAIRS:
    if old in s:
        s = s.replace(old, new)
    elif old != new:
        missed.append(old[:70])

io.open(P, "w", encoding="utf-8", newline="\n").write(s)

import re
left = re.findall(r".{35}\u2014.{35}", s)
print(f"replaced {len(PAIRS) - len(missed)} / {len(PAIRS)}")
if missed:
    print("MISSED:")
    for m in missed:
        print("  ", m)
print(f"\nremaining em dashes: {len(left)}")
for l in left:
    print("  …" + l + "…")
