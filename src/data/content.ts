/**
 * All editorial content for The Red Archive.
 * Every quotation and factual claim here was verified against sources (Aug 2026).
 * Credibility tags are part of the content model: the archive labels what it knows.
 */

export type Cred = 'documented' | 'interpretation' | 'disputed' | 'misattributed'

export interface Doc {
  id: string
  group: 'self' | 'myth' | 'system' | 'rumor'
  kicker: string
  title: string
  teaser: string
  tag: Cred
  quote?: { text: string; cite: string }
  body: string[]
  sources: string[]
}

export const DOCS: Doc[] = [
  // ─── FILE 01 · THE SELF ───────────────────────────────────────────────
  {
    id: 'self-becoming',
    group: 'self',
    kicker: 'CLIPPING 01-A · TEXT',
    title: 'BECOME WHAT THOU ART',
    teaser: 'One sentence, three owners: Pindar, Nietzsche, and every translator since.',
    tag: 'documented',
    quote: {
      text: '“What saith thy conscience? — ‘Thou shalt become what thou art.’”',
      cite: 'NIETZSCHE · THE GAY SCIENCE §270, 1882 · TR. COMMON, 1910',
    },
    body: [
      'The line most people know, <em>become who you are</em>, is a modern translation. The 1910 rendering above is stiffer, closer in cadence to the German original: <em>Du sollst der werden, der du bist.</em>',
      'Nietzsche was quoting, too. The formula echoes the Greek poet Pindar, five centuries before Christ. Even the command to be yourself arrives secondhand.',
      'He did not mean self-acceptance. He meant the self as a task: something you make, not something you find intact under the opinions other people installed.',
    ],
    sources: [
      'Friedrich Nietzsche, The Gay Science (Die fröhliche Wissenschaft), §270, 1882. Public-domain translation: Thomas Common, The Joyful Wisdom, 1910 (Project Gutenberg #52881).',
      'The formula echoes Pindar, Pythian Odes 2.72 (5th c. BC).',
    ],
  },
  {
    id: 'self-shadow',
    group: 'self',
    kicker: 'CLIPPING 01-B · CONCEPT',
    title: 'THE SHADOW',
    teaser: 'The half of you that was filed away so the rest could be approved of.',
    tag: 'interpretation',
    quote: {
      text: '“People will do anything, no matter how absurd, in order to avoid facing their own souls.”',
      cite: 'C. G. JUNG · PSYCHOLOGY AND ALCHEMY · CW 12 §126 · TR. HULL',
    },
    body: [
      'Jung used <em>shadow</em> for everything a person refuses to be: impulses, weaknesses, and talents that didn’t fit the family, the school, the congregation. Nothing filed there disappears. It votes from the basement.',
      'His claim was practical, not mystical. What you will not look at, you will meet outside: in the people you inexplicably hate, in the causes you join too fast.',
      'His harder version, from the alchemy studies: <em>"One does not become enlightened by imagining figures of light, but by making the darkness conscious."</em> A line so quotable it is routinely miscited to the wrong volume; the archive files it where it lives, CW 13, §335.',
      'This is why the archive starts with the self. Before asking who wrote your beliefs, ask which parts of you were edited out to make room for them.',
    ],
    sources: [
      'C. G. Jung, Psychology and Alchemy, Collected Works vol. 12, par. 126, trans. R. F. C. Hull (excerpt).',
      'C. G. Jung, "The Philosophical Tree," Alchemical Studies, Collected Works vol. 13, par. 335, trans. R. F. C. Hull (excerpt; commonly miscited to CW 12).',
      'C. G. Jung, Aion, Collected Works vol. 9ii (the shadow as archetype).',
    ],
  },
  {
    id: 'self-persona',
    group: 'self',
    kicker: 'CLIPPING 01-C · CONCEPT',
    title: 'THE PERSONA',
    teaser: 'The face you were issued for public use.',
    tag: 'interpretation',
    quote: {
      text: '“One could say, with a little exaggeration, that the persona is that which in reality one is not, but which oneself as well as others think one is.”',
      cite: 'C. G. JUNG · CW 9i §221 · TR. HULL',
    },
    body: [
      '<em>Persona</em> was the Latin word for a stage mask. Jung borrowed it for the character you play so smoothly you forget it was ever cast: the reliable one, the funny one, the strong one.',
      'The persona is not a lie. It is a contract with the people around you. The danger Jung documented is simpler: signing it so early, and so completely, that you mistake the contract for the signature.',
    ],
    sources: [
      'C. G. Jung, "Concerning Rebirth," The Archetypes and the Collective Unconscious, Collected Works vol. 9i, par. 221, trans. R. F. C. Hull (excerpt).',
    ],
  },
  {
    id: 'self-misquote',
    group: 'self',
    kicker: 'CASE 01-D · ATTRIBUTION',
    title: 'THE QUOTE JUNG NEVER WROTE',
    teaser: '“Until you make the unconscious conscious, it will direct your life and you will call it fate.”',
    tag: 'misattributed',
    quote: {
      text: '“…when an inner situation is not made conscious, it happens outside, as fate.”',
      cite: 'THE GENUINE LINE · C. G. JUNG · AION, CW 9ii §126 · TR. HULL',
    },
    body: [
      'The poster version, <em>until you make the unconscious conscious, it will direct your life and you will call it fate</em>, appears nowhere in Jung’s works. It is a modern paraphrase, polished by repetition.',
      'The genuine sentence, from <em>Aion</em> (1951), is quieter and stranger. The paraphrase turned an observation into a self-help command.',
      'This card is the archive’s method in miniature: the more perfectly a quote fits on a poster, the more it deserves a source check. File it next to everything else you were sure about.',
    ],
    sources: [
      'C. G. Jung, Aion: Researches into the Phenomenology of the Self, Collected Works vol. 9ii, par. 126, trans. R. F. C. Hull (excerpt).',
      'The popular wording has no citation in the Collected Works; verified against CW indexes.',
    ],
  },
  {
    id: 'self-redbook',
    group: 'self',
    kicker: 'ARTIFACT 01-E · OBJECT',
    title: 'THE OTHER RED BOOK',
    teaser: 'For 16 years, the century’s most famous psychologist kept a secret red folio.',
    tag: 'documented',
    body: [
      'From about 1914 to 1930, Jung recorded and painted his own confrontation with the unconscious in a red leather folio he called <em>Liber Novus</em>: the Red Book. He showed it to almost no one.',
      'His heirs kept it in a bank vault. It was finally published on 7 October 2009, seventy-nine years after he set it aside.',
      'The archive keeps this card as a reminder: even the people who map belief have a sealed drawer of their own.',
    ],
    sources: [
      'C. G. Jung, The Red Book: Liber Novus, ed. Sonu Shamdasani, W. W. Norton, 2009 (ISBN 9780393065671).',
      'Philemon Foundation, philemonfoundation.org/works/red-book.',
    ],
  },
  {
    id: 'self-abyss',
    group: 'self',
    kicker: 'CLIPPING 01-F · WARNING',
    title: 'THE ABYSS CLAUSE',
    teaser: 'Nietzsche’s warning label for everyone who fights ideas for a living.',
    tag: 'documented',
    quote: {
      text: '“He who fights with monsters should be careful lest he thereby become a monster. And if thou gaze long into an abyss, the abyss will also gaze into thee.”',
      cite: 'NIETZSCHE · BEYOND GOOD AND EVIL §146, 1886 · TR. ZIMMERN, 1906',
    },
    body: [
      'Written for moralists, it reads today like a warning for anyone who spends their days debunking, exposing, and unmasking: the fight against a belief system is itself a belief system waiting to happen.',
      'Keep this card in hand through File 04. The tools in this archive point in every direction, including backward.',
    ],
    sources: [
      'Friedrich Nietzsche, Beyond Good and Evil, ch. IV, §146, 1886. Public-domain translation: Helen Zimmern, 1906 (Project Gutenberg #4363).',
    ],
  },

  // ─── FILE 02 · THE MYTH ───────────────────────────────────────────────
  {
    id: 'myth-prometheus',
    group: 'myth',
    kicker: 'CLIPPING 02-A · MYTH',
    title: 'THE STOLEN FIRE',
    teaser: 'The first story about forbidden knowledge, and its price.',
    tag: 'documented',
    body: [
      'In Hesiod’s telling (c. 700 BC), Prometheus steals fire from Zeus in a hollow fennel stalk and hands it to humanity. The punishment is engineered to be eternal: chained to a rock, an eagle eating his liver, the liver growing back each night.',
      'In <em>Prometheus Bound</em> (attributed to Aeschylus) the thief becomes a hero: the rebel who chose human progress over divine order and paid for it.',
      'Every argument about dangerous knowledge since (the apple, the forbidden book, the leaked file) runs on rails this story laid down first.',
    ],
    sources: [
      'Hesiod, Theogony 507–616; Works and Days 42–105 (trans. Evelyn-White, 1914, public domain).',
      'Prometheus Bound, attributed to Aeschylus (authorship debated), trans. Smyth, 1926.',
    ],
  },
  {
    id: 'myth-cave',
    group: 'myth',
    kicker: 'CLIPPING 02-B · ALLEGORY',
    title: 'THE CAVE',
    teaser: 'Prisoners, a fire, a wall of shadows. The oldest diagram of media.',
    tag: 'documented',
    quote: {
      text: '“To them, I said, the truth would be literally nothing but the shadows of the images.”',
      cite: 'PLATO · REPUBLIC VII, 515c · TR. JOWETT',
    },
    body: [
      'Plato’s prisoners have watched shadows their whole lives, so shadows are their reality. The one who escapes is blinded twice: first by the light, then, on returning, by the laughter of everyone still chained.',
      'Socrates adds the detail people forget: the prisoners would kill the one who came back to free them.',
      'The cave is not about ignorance. It is about the comfort of a shared picture, and the social price of doubting it. It is the oldest entry in this archive’s catalog, and the most current.',
    ],
    sources: [
      'Plato, Republic, Book VII, 514a–520a (Stephanus pagination); the return and its danger at 516e–517a.',
      'Translation: Benjamin Jowett, 3rd ed., 1888 (public domain).',
    ],
  },
  {
    id: 'myth-archetypes',
    group: 'myth',
    kicker: 'CLIPPING 02-C · CONCEPT',
    title: 'THE RECURRING CAST',
    teaser: 'Why the same characters keep showing up in stories that never met.',
    tag: 'interpretation',
    body: [
      'Jung noticed that certain figures recur in myths, dreams, and fairy tales across cultures that had no contact: the great mother, the trickster, the wise old man, the shadow, the divine child. He called these recurring patterns <em>archetypes</em> and located them in a shared substrate he named the collective unconscious.',
      'Whether that substrate is biology, culture, or metaphor is still argued; the archive files the theory as an interpretation, not a finding.',
      'What is documented: the recurrence itself. Joseph Campbell catalogued one loop of it (departure, initiation, return) as the "monomyth" in 1949, and Hollywood has been photocopying the diagram ever since.',
    ],
    sources: [
      'C. G. Jung, "Archetypes of the Collective Unconscious," Collected Works vol. 9i (1934/1954).',
      'Joseph Campbell, The Hero with a Thousand Faces, 1949 (the term "monomyth" borrowed from Joyce’s Finnegans Wake).',
    ],
  },
  {
    id: 'myth-working-answer',
    group: 'myth',
    kicker: 'CLIPPING 02-D · READING',
    title: 'MYTH IS NOT A FAILED FACT',
    teaser: 'The seasons were never an astronomy error.',
    tag: 'interpretation',
    body: [
      'Read as science, myth loses every time: thunder is not a grudge, winter is not a mother’s grief. But myths were not built to predict weather. They were built to make terror survivable: to give loss a shape, and a community one story to stand inside.',
      'That is why myth belongs in an archive about belief. It is the original technology for turning chaos into meaning, and it still runs: in national origin stories, in brand legends, in the hero arcs people write about their own lives.',
      'The question the archive asks is not <em>did it happen?</em> It is: <em>what work is this story doing, and for whom?</em>',
    ],
    sources: [
      'Mircea Eliade, Myth and Reality (1963), on myth as lived meaning rather than proto-science.',
      'Homeric Hymn to Demeter (7th–6th c. BC) as the frame for the seasons story.',
      'This card is labeled interpretation: it is a reading, not a measurement.',
    ],
  },
  {
    id: 'myth-stones',
    group: 'myth',
    kicker: 'ARTIFACT 02-E · PROVENANCE',
    title: 'TWO STONES',
    teaser: 'The faces in this file are copies of copies — which is the point.',
    tag: 'documented',
    body: [
      'The thundering head is the <em>Zeus of Otricoli</em>: a colossal Roman marble copy, unearthed in the papal excavations begun in 1775, after a lost Greek original of the 4th century BC. Attribution debated.',
      'The bearded man is Plato: a Roman copy of a bronze portrait by Silanion, made around 370 BC for the Academy. Every "Plato" you have ever seen descends from it.',
      'No one alive has seen either original. The images survived the way beliefs do: by being copied, with drift, by people who trusted the previous copy.',
    ],
    sources: [
      'Zeus of Otricoli: Vatican Museums, Museo Pio-Clementino, Sala Rotonda, inv. 257.',
      'Plato: Roman copy after Silanion (c. 370 BC); Capitoline Museums MC1377; dedication noted in Diogenes Laertius 3.25.',
    ],
  },

  // ─── FILE 03 · THE SYSTEM ─────────────────────────────────────────────
  {
    id: 'sys-manifesto',
    group: 'system',
    kicker: 'CLIPPING 03-A · TEXT',
    title: 'THE PAMPHLET',
    teaser: '23 pages, February 1848. Few documents have moved more people or more armies.',
    tag: 'documented',
    quote: {
      text: '“The history of all hitherto existing society is the history of class struggles.”',
      cite: 'MARX & ENGELS · MANIFESTO, 1848 · TR. MOORE, 1888',
    },
    body: [
      'The Manifesto’s opening thesis compresses all of history into one engine: groups with property and groups without, permanently at war. It is among the most quoted sentences Marx ever signed.',
      'The archive notes what the posters omit: in the authorized 1888 edition, Engels footnoted the very first noun (<em>that is, all written history</em>), quietly narrowing the claim after anthropology complicated it. Even manifestos get errata.',
      'Marx’s deeper work, <em>Capital</em> (1867), traded the trumpet for an autopsy: value, labor, and what he called the commodity’s "fetish," his name for the way prices hide the human arrangements behind them.',
    ],
    sources: [
      'Marx & Engels, Manifesto of the Communist Party, 21 Feb 1848; English trans. Samuel Moore with Engels, 1888 (public domain), incl. Engels’s 1888 footnote.',
      'Karl Marx, Das Kapital vol. I, Hamburg, 1867.',
    ],
  },
  {
    id: 'sys-smith',
    group: 'system',
    kicker: 'CLIPPING 03-B · TEXT',
    title: 'THE BUTCHER’S BARGAIN',
    teaser: 'The most misused sentence in economics belongs to a moral philosopher.',
    tag: 'documented',
    quote: {
      text: '“People of the same trade seldom meet together, even for merriment and diversion, but the conversation ends in a conspiracy against the public, or in some contrivance to raise prices.”',
      cite: 'ADAM SMITH · WEALTH OF NATIONS I.x, 1776',
    },
    body: [
      'Smith’s butcher-and-baker line, the one about self-interest rather than benevolence putting dinner on the table, is quoted as a blank check for markets. The same book contains the sentence above: Smith assumed merchants would collude against the public the moment they could.',
      'He was a professor of moral philosophy first; <em>The Theory of Moral Sentiments</em> (1759) opens with sympathy, not profit. The slogan version of Smith is a cutout; the archive files the whole man.',
    ],
    sources: [
      'Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations, 1776: Book I ch. II (butcher, brewer, baker); Book I ch. X (conspiracy against the public). Public domain.',
      'Adam Smith, The Theory of Moral Sentiments, 1759.',
    ],
  },
  {
    id: 'sys-practice',
    group: 'system',
    kicker: 'CLIPPING 03-C · RECORD',
    title: 'WHAT THE FILES SHOW',
    teaser: 'Neither system ever ran as written. The archive keeps both ledgers.',
    tag: 'documented',
    body: [
      'Communism in practice: the USSR (formally founded 30 Dec 1922, dissolved 26 Dec 1991), Mao’s China, and their satellites built one-party states with planned economies: rapid industrialization and mass literacy on one page; man-made famines, purges, shortages, and censorship on the next (how deliberate the famines were is still argued by historians). No state ever reached the stateless, classless end-point the theory promised.',
      'Capitalism in practice: two centuries of unprecedented wealth and longevity gains. The same ledger holds child labor, colonial extraction, crashes (1929, 2008), and inequalities wide enough to strain the democracies hosting it. In December 1978, Communist China itself adopted market reforms under Deng Xiaoping; the hybrid now underwrites much of the world economy.',

      'The archive’s rule: judge each system by its full file (promise, practice, and the gap), not by its poster or its enemy’s poster.',
    ],
    sources: [
      'Treaty on the Creation of the USSR, 30 Dec 1922; dissolution 26 Dec 1991.',
      'Third Plenary Session of the 11th CPC Central Committee, Dec 1978 (start of reform era).',
      'Standard economic histories of industrialization, the Great Depression (1929) and the 2008 crisis.',
    ],
  },
  {
    id: 'sys-propaganda',
    group: 'system',
    kicker: 'CLIPPING 03-D · METHOD',
    title: 'HOW SYSTEMS ADVERTISE',
    teaser: 'Seven devices, catalogued in 1937. Still in daily use on every side.',
    tag: 'documented',
    body: [
      'In 1937 the Institute for Propaganda Analysis, a group of American educators, published a field guide to persuasion’s moving parts: <em>name-calling, glittering generalities, transfer, testimonial, plain folks, card stacking, band wagon</em>.',
      'Every ideology in this file used the full kit. Workers’ paradise and land of opportunity are both glittering generalities; enemy-of-the-people and un-American are both name-calling; every leader photographed in a factory or a diner is playing plain folks.',
      'The devices are not proof a message is false. They are proof the message was <em>engineered</em>, which is exactly when the archive asks to see the evidence separately.',
    ],
    sources: [
      'Institute for Propaganda Analysis, "How to Detect Propaganda," Propaganda Analysis vol. 1, no. 2, 1937 (the seven devices).',
    ],
  },
  {
    id: 'sys-misquote',
    group: 'system',
    kicker: 'CASE 03-E · ATTRIBUTION',
    title: 'THE QUOTE KEYNES NEVER WROTE',
    teaser: '“Capitalism is the extraordinary belief that the nastiest of men…” — says who?',
    tag: 'misattributed',
    body: [
      'The famous zinger, capitalism as <em>the nastiest of men doing the nastiest of things for the greatest good of everyone</em>, is pinned to John Maynard Keynes on a thousand slides. It appears nowhere in his works.',
      'The trail, run by Quote Investigator: the earliest known attribution is a 1951 book quoting Keynes <em>without citation</em>. The nearest genuine ancestor is economist E. A. G. Robinson, 1941, writing that capitalism "succeeds in using the nastiest motives of nasty people for the ultimate benefit of society," itself prefaced with <em>it has been said</em>.',
      'A quote with no source is not evidence about Keynes. It is evidence about what someone wanted Keynes to have said. Both ideologies in this file run on such ghost citations; the archive stamps them all the same color.',
    ],
    sources: [
      'Quote Investigator, "Capitalism: The Nastiest of Men…" (2011); earliest attribution: George Schuster, Christianity and Human Relations in Industry, 1951.',
      'E. A. G. Robinson, Monopoly, 1941 (the sourced ancestor sentence).',
    ],
  },

  // ─── FILE 04 · THE RUMOR ──────────────────────────────────────────────
  {
    id: 'rumor-1835',
    group: 'rumor',
    kicker: 'CLIPPING 04-A · CASE',
    title: 'THE MAN‑BATS OF 1835',
    teaser: 'The penny press’s first great mass hoax sold unicorns on the Moon.',
    tag: 'documented',
    body: [
      'On 25 August 1835 the New York Sun began a six-part series: the astronomer Sir John Herschel, it said, had discovered life on the Moon: bipedal beavers, unicorns, and winged humanoids the paper named <em>Vespertilio-homo</em>. The articles cited a scientific journal that had, conveniently, ceased publication.',
      'Herschel, working in South Africa, knew nothing. Circulation reportedly soared. The Sun never printed a formal retraction. Reporter Richard Adams Locke admitted authorship in 1840; historians read the series as a satire that escaped its author.',
      'Every mechanism this file studies is already present in 1835: an unreachable authority, an uncheckable source, a delighted audience, and a publisher with no incentive to stop.',
    ],
    sources: [
      'New York Sun, 25–31 Aug 1835 (public domain); the Sun’s hoax-allegations column, 16 Sept 1835.',
      'Locke’s authorship admission, New World, 1840; Museum of Hoaxes case file; Britannica, "Great Moon Hoax."',
    ],
  },
  {
    id: 'rumor-why',
    group: 'rumor',
    kicker: 'CLIPPING 04-B · PSYCHOLOGY',
    title: 'WHY WE WANT TO BELIEVE',
    teaser: 'Conspiracy belief is not stupidity. It is three needs wearing a trench coat.',
    tag: 'documented',
    body: [
      'The research synthesis (Douglas, Sutton & Cichocka, 2017) sorts the motives into three drawers. <strong>Epistemic:</strong> a conspiracy explains everything at once, with no loose ends; randomness explains nothing. <strong>Existential:</strong> a world run by plotters is at least run by someone; that beats chaos. <strong>Social:</strong> knowing the hidden truth makes your group special and your enemies villains.',
      'Two lab-documented tilts do the heavy lifting: we assume big events must have big causes (Leman & Cinnirella, 2007: the same assassination story draws more conspiracy belief when the president dies than when he survives), and we find patterns in genuine noise (van Prooijen, Douglas & De Inocencio, 2018).',
      'And repetition alone raises believability: the illusory-truth effect, first demonstrated in 1977. A rumor does not need to be convincing. It needs to be <em>frequent</em>.',
    ],
    sources: [
      'Douglas, Sutton & Cichocka, "The Psychology of Conspiracy Theories," Current Directions in Psychological Science 26(6), 2017.',
      'Leman & Cinnirella, Social Psychological Review 9(2), 2007. · van Prooijen, Douglas & De Inocencio, European Journal of Social Psychology 48(3), 2018.',
      'Hasher, Goldstein & Toppino, Journal of Verbal Learning and Verbal Behavior 16(1), 1977.',
    ],
  },
  {
    id: 'rumor-spread',
    group: 'rumor',
    kicker: 'CLIPPING 04-C · MEASUREMENT',
    title: 'THE SPEED OF LIES',
    teaser: '126,000 stories, ten years of Twitter, one result: falsehood wins the race.',
    tag: 'documented',
    body: [
      'The largest study of its kind (Science, 2018) traced ~126,000 verified true and false stories shared by ~3 million people. Falsehood diffused "significantly farther, faster, deeper, and more broadly than the truth in all categories of information."',
      'False stories were about 70% more likely to be retweeted. True stories rarely reached more than 1,000 people; the top 1% of false ones routinely reached 1,000 to 100,000.',
      'The researchers’ most uncomfortable finding: removing bots barely changed the result. Humans, not machines, preferred the false stories: they were simply more novel, and novelty is what we share.',
    ],
    sources: [
      'Vosoughi, Roy & Aral, "The spread of true and false news online," Science 359(6380), 9 Mar 2018, pp. 1146–1151.',
    ],
  },
  {
    id: 'rumor-real',
    group: 'rumor',
    kicker: 'CLIPPING 04-D · COUNTERWEIGHT',
    title: 'SOMETIMES THE FILES ARE REAL',
    teaser: 'MKUltra was dismissed as paranoia, until the misfiled boxes surfaced.',
    tag: 'documented',
    body: [
      'In 1953 the CIA began MKUltra: covert experiments in mind control and interrogation, including dosing unwitting people with LSD. In January 1973 the director ordered the files destroyed. The program surfaced anyway: through the 1975 Church Committee, and ~20,000 documents that survived by being misfiled with financial records, pried loose by a 1977 FOIA request.',
      'In 1962 the Joint Chiefs proposed Operation Northwoods: staged attacks, to be blamed on Cuba, as pretext for invasion. The civilian leadership refused. The memo was declassified in 1997: signed, dated, real.',
      'This card is why the archive never says <em>conspiracies aren’t real</em>. Some are. They were proven by the boring things: documents, hearings, testimony under oath. The same standard dissolves the fake ones. The method is loyal to no side.',
    ],
    sources: [
      'Senate hearing, "Project MKULTRA, the CIA’s Program of Research in Behavioral Modification," 3 Aug 1977; Church Committee reports, 1975–76.',
      'Joint Chiefs of Staff memo, "Justification for US Military Intervention in Cuba," 13 Mar 1962; declassified 18 Nov 1997 (National Security Archive).',
    ],
  },
  {
    id: 'rumor-term',
    group: 'rumor',
    kicker: 'CASE 04-E · ATTRIBUTION',
    title: 'WHO INVENTED “CONSPIRACY THEORY”?',
    teaser: 'The story that the CIA coined the phrase is itself a conspiracy theory.',
    tag: 'misattributed',
    body: [
      'A popular claim says the CIA invented the term "conspiracy theory" in 1967 to smear critics of the Warren Report. The 1967 dispatch exists, but the phrase does not start there.',
      'The Oxford English Dictionary’s earliest citation is an 1863 letter printed in the New York Times, using the phrase as a plain descriptive label in a political argument, some eighty years before the CIA existed.',
      'A story about weaponized language, spread without checking the language’s actual history. The archive files this one with quiet satisfaction.',
    ],
    sources: [
      'Oxford English Dictionary, s.v. "conspiracy theory" (earliest citation 1863, New York Times).',
      'CIA dispatch 1035-960 (1967): real document, wrong origin story.',
    ],
  },
  {
    id: 'rumor-confession',
    group: 'rumor',
    kicker: 'CASE 04-F · OPEN QUESTION',
    title: 'DID THE SUN EVER CONFESS?',
    teaser: 'The one file in this drawer that history has not closed.',
    tag: 'disputed',
    body: [
      'On 16 September 1835 the Sun addressed the hoax accusations in print, declining to confirm or deny the series and deferring to the verdict of the British press. Some histories read the column as a wink to the audience; others as plain stonewalling. The paper never printed a formal retraction.',
      'Locke admitted authorship in 1840. But what the Sun’s editors knew while the series ran, and how deliberately the paper played its readers, is still argued by historians of the penny press.',
      'This card is stamped DISPUTED because the record itself is: the primary sources exist, and careful readers still disagree about what they mean.',
    ],
    sources: [
      'New York Sun, 16 Sept 1835 (response to the hoax allegations).',
      'Richard Adams Locke, authorship admission, New World, 1840.',
      'Museum of Hoaxes, "The Great Moon Hoax" case file (on the contested reading).',
    ],
  },
]

// ─── Evidence board ─────────────────────────────────────────────────────

export type EvidenceKind = 'verified' | 'interpretation' | 'missing' | 'contradiction' | 'unsupported'

export interface Evidence {
  id: string
  kind: EvidenceKind
  title: string
  body: string
  /** contribution to the claim's standing when pinned; negative = weakens the hoax claim */
  weight: number
  source: string
}

export const KIND_LABEL: Record<EvidenceKind, string> = {
  verified: 'VERIFIED FACT',
  interpretation: 'PLAUSIBLE INTERPRETATION',
  missing: 'MISSING EVIDENCE',
  contradiction: 'CONTRADICTION',
  unsupported: 'UNSUPPORTED CLAIM',
}

export const EVIDENCE: Evidence[] = [
  {
    id: 'ev-reflect',
    kind: 'verified',
    title: 'THE MIRRORS STILL ANSWER',
    body: 'Five retroreflector arrays sit on the Moon, three of them placed by Apollo 11, 14 and 15 crews. Observatories in New Mexico and France still bounce lasers off them today. Anyone with the equipment can repeat the experiment.',
    weight: -3,
    source: 'NASA JPL, "The Apollo Experiment That Keeps on Giving."',
  },
  {
    id: 'ev-rocks',
    kind: 'verified',
    title: '382 KG OF MOON, OPEN TO INSPECTION',
    body: '2,200 samples from six sites, studied by 500+ scientists in 15+ countries over five decades, including labs with every incentive to find fraud. None did.',
    weight: -3,
    source: 'NASA JSC Astromaterials Curation records.',
  },
  {
    id: 'ev-rivals',
    kind: 'verified',
    title: 'THE RIVAL WAS LISTENING',
    body: 'Jodrell Bank in the UK tracked the Eagle lander’s descent while also tracking Luna 15, the Soviet probe racing it. The USSR, mid-race and with every reason to cry fraud, monitored the missions and never disputed the landings.',
    weight: -3,
    source: 'Jodrell Bank Observatory records, July 1969.',
  },
  {
    id: 'ev-photos',
    kind: 'verified',
    title: 'PHOTOGRAPHED FROM ORBIT, TWICE',
    body: 'NASA’s Lunar Reconnaissance Orbiter imaged all six landing sites (2011 passes resolved descent stages and astronaut tracks). India’s Chandrayaan-2, a different nation’s hardware, independently imaged the Apollo 11 and 12 sites in 2021.',
    weight: -3,
    source: 'NASA/LROC image releases, Sept 2011; ISRO Chandrayaan-2.',
  },
  {
    id: 'ev-flag',
    kind: 'unsupported',
    title: '“THE FLAG WAVES”',
    body: 'The observation is real; the inference is not. In vacuum there is no air to damp a disturbed flag, so it keeps swinging, and a horizontal top rod holds it "unfurled." Nothing in the motion requires wind, so nothing in it supports a studio.',
    weight: 0,
    source: 'Standard physics explanation; Britannica hoax explainer.',
  },
  {
    id: 'ev-stars',
    kind: 'unsupported',
    title: '“NO STARS IN THE PHOTOS”',
    body: 'Surface photos were exposed for brilliant daylight: fast shutter, small aperture. Faint stars cannot register at those settings, on the Moon or in your own daytime photos. An empty sky is what correct exposure looks like; it points to nothing.',
    weight: 0,
    source: 'Standard photographic explanation; NASA outreach.',
  },
  {
    id: 'ev-whistle',
    kind: 'missing',
    title: 'THE MISSING WHISTLE',
    body: 'A staged program needed ~400,000 workers at peak to stay silent for 50+ years: no leaked memo, no deathbed archive, no defector with a film canister. For a claim this size, the silence is not neutral; it is evidence the other way.',
    weight: -2,
    source: 'NASA History Office peak-employment records.',
  },
  {
    id: 'ev-geology',
    kind: 'contradiction',
    title: 'THE ROCKS CONTRADICT THE SET',
    body: 'Lunar samples carry cosmic-ray exposure ages of millions of years and are drier than any terrestrial rock: properties no 1960s lab could fabricate at scale, and every independent lab finds the same ones. The claim requires props that outperform the science of their era.',
    weight: -2,
    source: 'Lunar sample analyses, published worldwide since 1969.',
  },
  {
    id: 'ev-why',
    kind: 'interpretation',
    title: 'WHY THIS ONE SURVIVES',
    body: 'The hoax belief spread in the 1970s, downstream of Vietnam and Watergate, real deceptions that made "they lied about this too" feel cheap to believe. Proportionality bias helps: an achievement that big attracts suspicion that big. This explains the belief’s appeal. It says nothing about the Moon.',
    weight: 0,
    source: 'Douglas et al. 2017; Leman & Cinnirella 2007 (interpretive frame).',
  },
]

// ─── Ideology dossier ───────────────────────────────────────────────────

export interface DossierRow {
  id: string
  label: string
  communism: string[]
  capitalism: string[]
}

export const DOSSIER: DossierRow[] = [
  {
    id: 'definition',
    label: 'DEFINITION',
    communism: [
      'A classless, stateless society in which the means of production (land, factories, capital) are owned in common.',
      'Distribution by the formula Marx popularized in 1875: from each according to his ability, to each according to his needs.',
    ],
    capitalism: [
      'An economy in which capital is privately owned and production is coordinated by markets: prices, competition, and profit.',
      'Profit signals where investment should flow; ownership entitles the owner to the surplus.',
    ],
  },
  {
    id: 'promise',
    label: 'THE PROMISE',
    communism: [
      'The end of exploitation: no owner class living from another class’s labor.',
      'Security as a birthright: work, housing, education held in common.',
      'History with a destination: class conflict resolved, the state withering away.',
    ],
    capitalism: [
      'Liberty as an economy: choose your work, your price, your risk.',
      'Prosperity through competition: the baker serves you breakfast out of self-interest, not virtue.',
      'Innovation rewarded, and the rising tide reaching every boat eventually.',
    ],
  },
  {
    id: 'practice',
    label: 'IN PRACTICE',
    communism: [
      'USSR (1922–1991), Mao’s China, and satellites: one-party states with planned economies.',
      'Delivered rapid industrialization and mass literacy, alongside man-made famines, purges, shortages, and censorship.',
      'No state ever reached the stateless, classless end-point. The transitional state stayed.',
      'Post-1978 China, one-party rule over market mechanics, is filed in both ledgers.',
    ],
    capitalism: [
      'Two centuries of unmatched wealth and longevity gains, unevenly shared.',
      'The same ledger: child labor eras, colonial extraction, crashes in 1929 and 2008, widening inequality.',
      'Since 1978, Communist China runs market mechanics under party control: the century’s strangest hybrid, filed in both ledgers.',
    ],
  },
  {
    id: 'criticism',
    label: 'THE CRITICISM',
    communism: [
      'Power concentrates in the party that was supposed to dissolve; dissent becomes counter-revolution.',
      'Without market prices, planners fly blind: the "calculation problem" (Mises, Hayek).',
      'The promise of equality arrived, in practice, as equality of queueing.',
    ],
    capitalism: [
      'Wealth concentrates; money buys politics, then buys the referee.',
      'Marx’s charge: workers produce the value, owners keep the surplus, and freedom of contract masks unequal power.',
      'Costs are exported to whoever isn’t at the table: the environment, the colony, the next generation.',
    ],
  },
  {
    id: 'variations',
    label: 'THE VARIATIONS',
    communism: [
      'Marxism-Leninism, Trotskyism, Maoism: rival heirs, each claiming the true reading.',
      'Market socialism (Yugoslavia’s experiment), council communism, anarcho-communism: state-skeptical branches.',
      'European democratic socialism shares ancestors but runs on ballots and mixed economies.',
    ],
    capitalism: [
      'Laissez-faire vs. welfare capitalism: the Nordic model taxes markets heavily to fund universal safety nets.',
      'State capitalism: governments as dominant shareholders (variously applied to Singapore, Gulf states, China — label contested).',
      'Neoliberalism, ordoliberalism, stakeholder capitalism: ongoing arguments about the referee’s job description.',
    ],
  },
]

// ─── Belief cards (finale) ──────────────────────────────────────────────

export interface Belief { id: string; text: string }

export const BELIEFS: Belief[] = [
  { id: 'b1', text: 'Hard work is always rewarded.' },
  { id: 'b2', text: 'People get the leaders they deserve.' },
  { id: 'b3', text: 'Money is a measure of merit.' },
  { id: 'b4', text: 'Human nature never really changes.' },
  { id: 'b5', text: 'Everything happens for a reason.' },
  { id: 'b6', text: 'My country tells its history honestly.' },
  { id: 'b7', text: 'Progress is inevitable.' },
  { id: 'b8', text: 'Some people are born to lead.' },
  { id: 'b9', text: 'The truth always comes out eventually.' },
  { id: 'b10', text: 'In the end, you can only rely on yourself.' },
]

export const BINS = [
  { id: 'inherited', label: 'INHERITED', hint: 'I was given this before I could question it.' },
  { id: 'examined', label: 'EXAMINED', hint: 'I have tested this against evidence I chose.' },
  { id: 'uncertain', label: 'STILL UNCERTAIN', hint: 'Filed open. The honest drawer.' },
] as const

// ─── Colophon ───────────────────────────────────────────────────────────

export interface SourceGroup { heading: string; items: string[] }

export const COLOPHON: SourceGroup[] = [
  {
    heading: 'TEXTS',
    items: [
      'Nietzsche · The Gay Science §270 (tr. Common, 1910); Beyond Good and Evil §146 (tr. Zimmern, 1906).',
      'Jung · CW 9i §221; CW 9ii §126; CW 12 §126; CW 13 §335 (tr. Hull, brief excerpts); The Red Book (Norton, 2009).',
      'Marx & Engels · Manifesto of the Communist Party, 1848 (tr. Moore, 1888); Das Kapital I, 1867.',
      'Adam Smith · Wealth of Nations, 1776 (I.ii, I.x); Theory of Moral Sentiments, 1759.',
      'Plato · Republic VII, 514a–520a (tr. Jowett, 1888). Hesiod · Theogony 507–616 (tr. Evelyn-White, 1914).',
    ],
  },
  {
    heading: 'STUDIES & RECORDS',
    items: [
      'Vosoughi, Roy & Aral, Science 359, 2018 (spread of false news).',
      'Douglas, Sutton & Cichocka, Current Directions in Psychological Science 26, 2017 (conspiracy motives).',
      'Leman & Cinnirella 2007; van Prooijen, Douglas & De Inocencio 2018; Hasher, Goldstein & Toppino 1977.',
      'Senate MKUltra hearing, 3 Aug 1977; Church Committee reports 1975–76; JCS Northwoods memo, 13 Mar 1962 (decl. 1997).',
      'New York Sun, Aug 1835 (Great Moon Hoax); OED s.v. "conspiracy theory" (1863).',
      'NASA JPL & JSC curation records; LROC image releases 2011; Jodrell Bank Observatory records 1969.',
      'Institute for Propaganda Analysis, "How to Detect Propaganda," 1937. Quote Investigator (Keynes case, 2011).',
    ],
  },
  {
    heading: 'IMAGES',
    items: [
      'Friedrich Nietzsche · photograph by Gustav Schultze, Naumburg, 1882. Public domain, via Wikimedia Commons.',
      'C. G. Jung · portrait, ETH-Bibliothek Zürich, Bildarchiv (Portr_14163). Public domain mark, via Wikimedia Commons.',
      'Karl Marx · photograph by John Jabez Edwin Mayall, 1875. Public domain, via Wikimedia Commons.',
      'Adam Smith · posthumous engraved portrait. Public domain, via Wikimedia Commons.',
      'Zeus of Otricoli · photograph by Marie-Lan Nguyen (Jastrow). Public domain dedication, via Wikimedia Commons.',
      'Bust of Plato after Silanion, Capitoline Museums · photograph © Marie-Lan Nguyen, CC BY 2.5, via Wikimedia Commons.',
      'Buzz Aldrin on the Moon · NASA photograph AS11-40-5903 (Neil Armstrong), 1969. Public domain.',
      'Apollo 11 bootprint · NASA photograph AS11-40-5877 (Buzz Aldrin), 1969. Public domain.',
      '"Lunar animals" lithograph · New York Sun, 1835. Public domain, via Wikimedia Commons.',
      'Prometheus Brings Fire · Heinrich Füger, 1817. Public domain, via Wikimedia Commons.',
      'Medusa · Caravaggio, c. 1597, Uffizi Gallery. Public domain, via Wikimedia Commons.',
    ],
  },
]
