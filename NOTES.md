# Pending items

## Station directory — back, with a map and a player

`/estaciones/` publishes **35 stations across 28 cities and 12 states**: frequency, call sign,
programming, and a way to listen. Every count on the page is derived from `src/data/stations.json`,
so adding a station moves all of them. Three things are worth knowing before touching it.

**The map is generated, not hand-drawn.** `src/data/mexico-map.ts` holds 32 state outlines from
Natural Earth 10m admin-1 (public domain), projected with a Lambert conformal conic and simplified
to 2.6k points; `x`/`y` on every city in `src/data/stations.json` are GeoNames coordinates
(CC BY 4.0) through the same projection, which is why dots and outlines cannot drift apart. Both
files are committed and neither is edited by hand — `scripts/resolve-cities.py` and
`scripts/make-map.py` rebuild them, and their headers carry the two download commands. They do not
run in the build: the inputs are a 40 MB boundary file and a GeoNames dump.

**Seventeen of the 35 play in the page.** Each of those carries an `audio` field: a direct HTTPS
stream, found by reading the station's own player page and verified twice — once with `curl` for
`audio/mpeg` or `audio/aac`, once by opening it in a browser and waiting for the `playing` event.
HTTPS is not optional: the site is served over TLS, so a plain `http://` stream is blocked as
mixed content, which is the only thing standing between XHFL (Guanajuato) and the other sixteen.

**They are levelled, because broadcasters are not.** Measured with ffmpeg's EBU R128 meter,
the seventeen streams span **18 dB** — Radio Impacto arrives at −2.7 LUFS and loudly clipped,
KE BUENA Pichucalco at −23.1 — so stepping from one to the next without correction is a shout
followed by a whisper. Every playable station carries a `gain` in `src/data/stations.json`: the
attenuation that brings it to −18 LUFS, applied to the audio element along with the visitor's own
volume setting, which is remembered. `scripts/measure-loudness.py` produces those numbers; it
samples each stream three times and keeps the median, because a single sample of live radio
disagreed with itself by 6 dB between two runs. The gain never exceeds 1.0 — an audio element can
lower a signal but not raise it — so the quietest station sets the ceiling, and re-running the
script is worth it whenever a station sounds out of step.

Sixteen more link out to the station, and two publish nothing at all — Radio Cachanía in Santa
Rosalía and XEZH in Salamanca — so their cards say *Sólo al aire* rather than offer a button that
goes nowhere. **Seven of the sixteen links are dead**, carried over from the old WordPress site and
never re-checked:

| Station | City | Link | Status |
| :------ | :--- | :--- | :----- |
| RADIANTE 89.1 (XHPSJC) | San José del Cabo | `loscabos.radiante.fm` | host does not resolve |
| La Mera Ley (XHMDA) | Monclova | `grmradio.com.mx` | host does not resolve |
| La Poderosa (XERY) | Arcelia | `radioarcelia1450.com` | host does not resolve |
| XEXY "LA Y" | Ciudad Altamirano | `radioxexy780.com` | host does not resolve |
| La 98.5 (XHZHO) | Ixtapa Zihuatanejo | `beatfm.mx` | host does not resolve |
| FM Globo (XHUH) | Tuxtepec | `fmglobo.com/tuxtepec/` | 404 |
| La Mejor FM (XHXP) | Tuxtepec | `lamejor.com.mx/tuxtepec/` | 404 |

The other four resolve: the two Radiante signals and Radiante 98.3 share `radiante.fm`, which only
publishes an HLS **video** stream, and Radio Variedades and F.L. Radio load but expose no stream a
page can use directly.

**The list was reconciled against Firmesa's published 2025 rate sheet** (kept out of this repo,
with the rest of the commercial material). That sheet carries 33 stations; the site had 28. Seven
of its stations were missing here and are now in — XHVSD in Ciudad Constitución, XESR/XHESR in
Santa Rosalía, XEZH in Salamanca, XHAR and XHERP in Tampico, XHTXA in Tuxpan and XHPB in Boca del
Río, the last four being the whole of Tamaulipas and Veracruz. The sheet also corrected XHXP in
Tuxtepec, which the old site had on 96.9 FM, the same frequency as XHUH next door; it is 106.5.

Two questions are left for Firmesa, both unanswerable from here:

- **XHMDA (Monclova) and XHZHO (Ixtapa Zihuatanejo) are on the site but not on the rate sheet**, and
  both are among the seven with dead websites. Dropped, or just missing from the sheet?
- The sheet is dated **October 2024**, so a freshness pass is still owed: names, frequencies and
  links all drift. It also lists transmitter power per station, which the site does not show.

A station that gains an HTTPS stream only needs its `audio` field filled in, and a `gain` from
`scripts/measure-loudness.py`; nothing else changes.

## Contact details

- **Phone numbers and email are confirmed** and published: `55 5250 7788`, `55 5254 5937`,
  `nacho@firmesa.com.mx`. They live in `site.phones` and `site.emails`, and `/contacto` plus the
  `Base.astro` structured data (`email`, two `ContactPoint`s) read from there.
- **No street address** (client feedback, December 2026: "Eliminar nuestra dirección física").
  `site.location` and the Ubicación row on `/contacto` are gone, and the structured data keeps
  only the city. The address was Av. Ejército Nacional 552, Polanco, CDMX; note that the 2027 rate
  sheet still prints it in its footer.
- Only **one address** was confirmed, where the site live today shows two `@firmesa.com.mx`
  addresses. If the second should also be published, add it to `site.emails` — the page renders
  the list, so nothing else changes. The first entry is also what the contact form's mail-client
  fallback sends to.
- **Social profiles:** the `@firmesaoficial` Facebook page the old site linked is **not Firmesa's**,
  so it is gone from `/contacto` and from the `sameAs` key of the `Base.astro` structured data —
  `sameAs` is what tells a search engine a profile belongs to the organisation, which is precisely
  the claim that was wrong. `site.social` is an empty list waiting for the real accounts.
- **WhatsApp** is a labelled field in the deck but was left blank there, and no number exists in
  any earlier material. `site.whatsapp` is empty and nothing renders. Provide a number and it can
  be added to the contact page.

## Media

- The deck shows **play buttons** over several cards (Territorio, and the digital service tiles),
  implying video. No video files were provided, so those render as still images. The markup is
  ready to take `<video>` or an embed when the files exist.
- **Client logos:** the home page now names the twelve brands the credentials deck lists, as
  text. Their logos are in that deck and would be stronger, but they are third-party trademarks,
  so swapping names for marks is a decision to take with Firmesa rather than in the markup — see
  the private notes.
- Six extracted images went unused and were removed to keep the repo lean: the FIRMESA outline
  band, a control room, a neon-mic frame, the bus hero, and two brand mockups (parabús and
  building). All are recoverable from the PDF with `pdfimages`.

## Typography — settled by the identity manual

**Nunito Sans is Firmesa's typeface. It is not a stand-in for one.** The *Manual de identidad
FIRMESA* names it outright — "tipografía sans serif de carácter moderno, limpio y accesible",
shown in Light, Regular, Italic, Semibold, Bold, Extra Bold and Black — which is exactly the set
`Base.astro` loads from Google Fonts.

**Avenir Next Heavy is specified for the logotype only.** The manual is explicit that the face was
chosen for the word FIRMESA itself, for "su trazo geométrico, limpio y de gran peso visual". The
logotype ships as artwork (`public/img/logo-firmesa*.png`), so the site never needs the font, and
the webfont licence this section used to treat as an open question is **not** on the critical
path. It only matters if someone wants to typeset new headings in Avenir, which the manual does
not ask for.

`src/pages/medios-masivos.astro` places the logo file where it used to render the word "FIRMESA"
in Nunito Sans at weight 900, for that reason: a Nunito "FIRMESA" is a second wordmark, and the
manual's "usos incorrectos" page rules out that kind of substitution.

**The home hero is a deliberate exception.** It keeps the outlined Nunito wordmark
(`Wordmark.astro`), which the deck uses and the manual does not sanction — a chosen departure,
not an oversight. The manual-conformant version, which places the stacked logo artwork there
instead, is on `identidad/manual-2026`; swapping back is one element. Worth re-reading the
"usos correctos e incorrectos" page with Firmesa before this ships, since it is their rule being
set aside.

**Outlined display type is SVG, not CSS.** `-webkit-text-stroke` centres its stroke on the glyph
contour, so at Nunito Sans 900 the inner halves cross wherever two contours meet at a tight angle
— A's apex, R's leg, M's middle vertex — and leave visible stubs inside the letter. `Outline.astro`
strokes in SVG at twice the width and masks the glyph's own interior away, so only the clean outer
half survives; `Wordmark.astro` is that component with the word fixed. The `.text-outline` utility
that used the CSS property is gone. The one cost: SVG text does not wrap, so every call site
passes its own line breaks and sizes the type to fit the longest line — which is why "Medios en
movimiento" is stacked at every width.

### What the brand presentation used, for the record

`pdffonts present\ página\ web.pdf` reports nine embedded (subset) TrueType faces:

| Face                  | Role in the deck                                        |
| :-------------------- | :------------------------------------------------------ |
| `Avenir-Light`        | Long body copy, the lighter half of alternating lists     |
| `Avenir-Book`         | Default body weight                                       |
| `Avenir-Roman`        | Body copy, second cut                                     |
| `Avenir-Medium`       | Subheads, card captions                                   |
| `Avenir-Heavy`        | Section statements, emphasis                              |
| `Avenir-Black`        | Display lines — "LA INTEGRAMOS", "FIRMESA"                |
| `Avenir-HeavyOblique` | The italic accents on the Enfoque slides                  |
| `AvenirNext-Heavy`    | A handful of headings (mixed in with Avenir proper)       |
| `Archivo-SemiBold`    | A minor role, a few labels                                |

The deck predates the manual and set everything in Avenir. Avenir is an Adrian Frutiger design
owned by Monotype; it is not on Google Fonts and has no free webfont licence, so shipping it would
mean buying one. The manual settles the question in Nunito Sans's favour, so that purchase is no
longer implied by the design.

### If Avenir is licensed anyway

Still a contained change: drop `.woff2` files into `public/fonts/`, add one `@font-face` per
weight in `src/styles/global.css`, repoint `--font-sans`, and delete the Google Fonts `<link>`
and its two `preconnect` hints in `src/layouts/Base.astro`. Nothing else in the codebase names a
typeface. Re-check `.statement` and `.pill` tracking afterwards: Avenir's metrics differ from
Nunito Sans's. Before any of that, confirm with Monotype that the licence covers **web** use at
Firmesa's pageview volume — it is priced separately from the desktop licence the designers hold.

Doing it would now be a deliberate departure from the manual, not a correction of one.

## Form endpoint

`site.formEndpoint` is empty, so the contact form falls back to opening the visitor's mail client.
That works, but it loses submissions from anyone without a configured mail client. A Formspree or
Web3Forms endpoint is a one-line change.

## Analytics — not wired, but a contained change

There is no analytics on the site. Adding Google Analytics 4 is roughly a fifteen-minute change,
because every page (the five in `nav`, plus the 404) renders through `src/layouts/Base.astro` —
one snippet in that `<head>` covers the whole site. GA4 is entirely client-side, so nothing about
static hosting on GitHub Pages gets in the way.

### How it would be wired

Add the measurement ID to `src/data/site.ts`, following the empty-means-off convention already
used by `formEndpoint`:

```ts
/** GA4 measurement ID ("G-XXXXXXXXXX"). Empty => analytics off. */
analyticsId: '',
```

Then in `Base.astro`, above the JSON-LD block:

```astro
{site.analyticsId && (
  <>
    <script is:inline async src={`https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`}></script>
    <script is:inline define:vars={{ id: site.analyticsId }}>
      window.dataLayer = window.dataLayer || [];
      function gtag(){ dataLayer.push(arguments); }
      gtag('js', new Date());
      gtag('config', id);
    </script>
  </>
)}
```

`is:inline` matters — it tells Astro to leave the tag alone rather than bundling it. The
empty-string guard means the tag never fires in `astro dev`, so local browsing does not pollute
the property.

### Three things to settle first

- **Whose property it is.** Firmesa should create the GA4 property in **their own** Google account
  and hand over the ID — the same reasoning that applies to the domain and the repository. A
  property created under the developer's account makes the developer a permanent dependency for
  the one thing a client most wants to keep looking at afterwards.
- **What is actually measured.** GA4 enhanced measurement gives pageviews and scroll depth for
  free, but the signals that matter here are conversions: clicks on the `tel:` links, the two
  `mailto:` addresses, and contact-form submissions. Those need explicit `gtag('event', …)` calls
  on the relevant elements. It is the difference between a decorative dashboard and one that
  answers whether the site brought in business.
- **The privacy notice.** GA sets cookies, which under the LFPDPPP means the site needs an aviso
  de privacidad. There is none today and no page for it in `nav`. The legal text is Firmesa's to
  supply, not the developer's to write.

A cookieless alternative (Plausible, Umami) sidesteps the third point but is paid or self-hosted;
GA4 is free and is what a client is most likely to already know how to read.

## Identity manual — the rules this build follows

Reference, not a pending item. Source: *Manual de identidad FIRMESA* (24 pp., September 2026),
kept outside the repo in `Manual y Credenciales/`.

**Palette.** The manual publishes eight swatches in two rows. Six are brand tones and are in
`src/styles/global.css` unaltered, ordered by luminosity, with the manual's *principal* at the
500 step — which is why the workhorse token is `brand-500` and not `brand-600`:

| Token       | Hex       | Manual's own label      |
| :---------- | :-------- | :---------------------- |
| `brand-400` | `#c12f56` | degradado, extremo claro |
| `brand-500` | `#951936` | **principal**            |
| `brand-600` | `#820035` | paleta principal          |
| `brand-700` | `#610b1a` | paleta principal          |
| `brand-800` | `#4c0a1b` | degradado                 |
| `brand-900` | `#380712` | degradado                 |

The eighth swatch, `#f4f4f5`, is the light neutral and is `--color-field`. Tones 50–300 are **not**
in the manual: they are mixes of the principal with that neutral, added for light surfaces and for
accent text on dark, which the manual does not cover.

`--color-ink-*` stays a neutral grey ramp for body text and borders, but no section is laid on it
any more: dark surfaces are `brand-900`, as every dark page in the manual and in the credentials
deck is. **The ramp is kept whole on purpose, `ink-900` included.** Going back is a prefix swap,
not a colour decision: every dark section was `bg-ink-900` and every tint over a photograph was
`bg-ink-900/NN`, so `grep -rn 'brand-900' src` finds all of them and nothing else changed.

**Logo.** Two lockups, both in `public/img/`: the primary stacked one
(`logo-firmesa-vertical*.png`, mark over wordmark, equal widths) and the secondary horizontal one
(`logo-firmesa*.png`). Both were derived from the artwork already in the repo, separated by
connected component because the mark and the wordmark overlap horizontally. The manual's "usos
correctos" allows full crimson on light and solid white on dark, and rules out recolouring,
lighter pink gradients, and any substitute wordmark.

**Texture — not adopted.** The manual's "cadena para textura" page shows the mark's own
silhouette, stroked thin. It was built: `Cadena.astro` plus two traced SVGs, on the
`identidad/manual-2026` branch. This branch keeps `Loops.astro`, the looser arc motif, which is
what the credentials deck's own cover uses. To look at the chain version again:

```sh
git checkout identidad/manual-2026 -- src/components/Cadena.astro public/img/cadena-*.svg
```

**Gradient.** `.band` follows the manual's *degradado* strip: dark at both ends, the principal
through the middle, and a brief rise into `brand-400` before it closes.

## Credentials deck — what came across, and what needs confirming

Source: *CREDENCIALES FIRMESA 2026* (12 slides, October 2026), kept outside the repo in
`Manual y Credenciales/`. What it adds to the site, slide by slide:

| Slide                      | Where it landed                                              |
| :------------------------- | :----------------------------------------------------------- |
| Claim de portada           | `site.slogan`, under the logo in the home hero                 |
| ¿De dónde venimos?         | The 54-years line in the ¿Quiénes somos? heading band          |
| No somos una agencia       | Opens the home page's positioning section                      |
| Nuestros medios            | The six-item list on Medios Masivos                            |
| Radio                      | The +35 emisoras section, with the five-step buying process    |
| Medios en movimiento       | Aerolíneas and autobuses formats, on Medios Masivos            |
| Producimos                 | Built, then cut from Firmesa Digital — see below                |
| Espacios de producción     | The three studio photos and four capabilities, on Firmesa Digital |
| Una sola visión            | Built, then cut from Inicio — see below                         |
| Experiencia                | The twelve client names, replacing the generic sector pills    |

**Cut on this branch.** From Inicio: the "una sola visión" four-column section (estrategia,
creatividad, producción, medios) with its "de una idea, a un mayor impacto" band, the `territory`
cards that predate the deck, and the "la integramos" band. From ¿Quiénes somos?: the Modelo 360°
section — and with it the `model360` list, since Inicio's "la integramos" was its other consumer
and nothing reads it any more — plus the "es experiencia con dirección" closing band, which leaves
the page ending on "construimos posicionamiento". From Firmesa Digital: the "cómo trabajamos"
five-pill flow with its `process` list, the deck's "de la idea a la pantalla" pipeline with its
`productionFlow` list, and the two-photo "enfoque" pair — which together were everything on that
page describing *how* the work is done, leaving services, best sellers and the production spaces.
Every one of them is intact on `credenciales/contenido-2026` with its data export, so any can come
back whole:

```sh
git checkout credenciales/contenido-2026 -- src/pages/index.astro src/pages/quienes-somos.astro \
  src/pages/firmesa-digital.astro src/data/content.ts
```

That checkout restores the whole file, so take it as a starting point and cut back to the one
section you want. The photographs stay on disk either way: `territorio-*.jpg`, `integramos.jpg`,
`modelo-360.jpg` and the two `enfoque-*.jpg` are now unreferenced but not deleted.

The four columns are the deck's clearest statement of what Firmesa sells end to end, so if any
page wants them later, ¿Quiénes somos? is the natural home — the 360° list they overlapped with
is no longer there to compete with them.

**The radio steps lost their numerals.** The deck numbers them 01–05; on the page they arrive in
sequence instead, staggered as the section is scrolled to. The list is still an `<ol>`, so the
order survives for a screen reader and for anyone whose browser never runs the reveal — the
hidden state is attached by script, never written into the markup, so a failure leaves all five
steps visible rather than none. Restoring the numerals is the one `<span>` in
`src/pages/medios-masivos.astro` that git still has.

**«Nuestros medios» jumps to the rest of the page.** Each of the six is a link to the section
that develops it — `media` in `content.ts` carries the anchor next to the name, and three
sections carry the matching `id`: `#radio` (both radio entries), `#medios-en-movimiento` and
`#exterior-impresos`. Several media share a target, which is why the anchor is data rather than
derived from the name. `scroll-behavior: smooth` is already global, and each target carries
`scroll-mt-24` — 96 px against an 87 px sticky header, measured, so the heading never lands
underneath it.

**«Nuestros medios» is a list, not a mosaic.** The deck shows the six media as photographic
tiles; the page now sets them as the *Servicios* list at the foot of the same page, inverted —
same rule, rhythm and alternating weights, crimson on white instead of white on a photograph.
The tiles' six `<h2>`s went with them, so the section is labelled only by its pill, exactly as
*Servicios* is. `media` in `content.ts` is a plain list of names now, which leaves
`medio-radio.jpg`, `medio-suplementos.jpg`, `medio-digital-radio.jpg` and `medio-impresos.jpg`
unreferenced on disk. The other two are still in use: *Medios en movimiento* reads them.

**The staggered reveal is site-wide.** `.reveal` lives in `global.css` and one observer in
`Base.astro` drives every group on every page: put the class on a container, `--i` on each child,
and `--stagger`/`--rise` on the container to change the pace or the distance. Four groups use it
on Medios Masivos — the media list, the radio steps and the format list inside each moving-media
card — and one on Firmesa Digital, the production capabilities. Containers never move; only what
is listed in them arrives in turn.

Two properties make it safe to scatter. The hidden state is attached by the script, never written
into the markup, so a page whose JavaScript fails shows everything rather than nothing. And
`prefers-reduced-motion` drops the reveal entirely rather than running it instantly — the
override is unlayered, so it beats the `@layer components` rule without `!important`.

**Needs confirming before this goes live.** Three of those are commercial calls rather than
build questions — a figure to re-count, a clearance to obtain, and an image set to review — so
they sit with the rest of the client paperwork, outside this public repository, in
`pendientes-antes-de-publicar.md`. They are open; this file simply is not where they belong.

One is a build note and stays here:

- **Suplementos and Digital radio** now appear as media Firmesa sells. Neither had a page section
  before. If either has formats worth spelling out, Medios Masivos is where they go.
