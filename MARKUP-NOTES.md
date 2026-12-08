# Markup notes

Why the markup is the way it is, page by page. The comments that used to carry these notes
have been lifted out of the templates: an HTML comment in an `.astro` template ships to the
browser, so every one of them was a few hundred bytes of reasoning sitting in the page source
for anyone who opens the inspector.

**The rule, from here on: no comments inside the markup.** Neither `<!-- … -->`, which is
served, nor `{/* … */}`, which is not — both belong here, where they can be read together
instead of hunted file by file. Comments in a component's frontmatter (`---`) stay where they
are: they document props and data for the editor and the typechecker, and they never reach
the browser.

Each entry names the section and the opening tag it belongs to, so it can be found by
searching the file for that tag. Classes drift; if an anchor no longer matches, the tag name
and the section still place it.

## `src/pages/index.astro`

**Sections, in order:** Hero · Positioning statement · Lo mejor de dos mundos · Clientes · Cierre

### Hero — `<Wordmark class="mt-10 select-none text-[3.5rem] font-black tracking-[0.02em]…`

Outlined wordmark, as in the deck

### Clientes — `<ul class="mt-10 flex flex-wrap justify-center gap-3">`

Nombres, no logotipos: las marcas de terceros necesitan su permiso.


### Marcas — `<ul class="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">`

Logotipos, no nombres, desde que la casa autorizó usarlos (diciembre de 2026; Afore XXI
Banorte fuera, a petición suya). Cada uno en su propia ficha de alto fijo, con el logo
contenido en ella: llegan de once fuentes con proporciones muy distintas, y la ficha es lo
que los hace leer como una sola fila. Flex en lugar de rejilla para que el último renglón,
que nunca sale completo con once, quede centrado. Las fichas oscuras son las de Barcel, cuya
palabra es blanca, y Sonora Grill, cuyo toro también lo es.

## `src/pages/quienes-somos.astro`

**Sections, in order:** Nuestra historia · Evolución · Qué nos define

### Nuestra historia — `<div class="relative overflow-hidden bg-brand-800">`

Heading band: the page's dark entry point, carried over from the old intro.

### Nuestra historia — `<img src={url('/img/historia.jpg')}`

The only in-flow image without a fixed height: the intrinsic size reserves its space so the
column does not jump on load.


### Evolución — `<div class="grid grid-cols-2 gap-3">`

The client asked for two photographs, an old radio and a modern digital one, to show the
house's transition. Both come from one composite (`FOTO RADIO.jpeg`, December 2026) cut at
its seam, so each frame holds half a radio: side by side with a narrow gap they read as one
object across two eras, which is the point. `aspect-[11/20]` is the cut's own ratio.

On a phone each caption has under 140 px, and "El origen" at the pill's full padding and
tracking broke into two lines; below `sm` the pill tightens both.

## `src/pages/firmesa-digital.astro`

**Sections, in order:** Hero · ¿Qué hacemos? · Best sellers · Espacios de producción · Cierre

### Best sellers — `<div class="wrapper flex flex-wrap justify-center gap-4 … xl:max-w-[88rem]">`

The five cards are one row from `xl`, so they are narrow. The row runs 8rem wider than
`.wrapper` and each image is 3:4 instead of a fixed `26rem`, so a card shows the framing
of the photo rather than a sliver of it: the podcast card's two microphones sit half its
photo's width apart and need a frame at least ~0.72 wide to its height. Below `xl` the
cards are three, two or one to a row and already wide, so they keep the fixed height.

Five at 1024 px were too narrow for their own labels: "Jingles e identidad sonora" broke
into three lines inside its pill. And five never split evenly, so the cards are a centred
flex row with computed widths rather than a grid: the last row — two of three, or one of
two — sits in the middle instead of hanging off the left edge. The
podcast image is kept at its full 4:3; the other four are cut to 2:3 portraits.

The title pills carry a `bg-black/40` tint: they sit at the top of the card, where the
gradient is lightest, and a photo's bright patch (a lamp, the stage lights) would otherwise
show straight through the outline and wash out the small white type.

### Espacios de producción — `<div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">`

Four photographs of the studios: one row on desktop, two by two on tablets, so no row is
left with a single orphan as three columns would leave the fourth.

### Espacios de producción — `<ul class="reveal mt-10 flex flex-wrap gap-3">`

The capabilities arrive one after another, as the radio steps and the moving-media formats
do. Reading order here is left to right and then down, which is the order the stagger
follows.


## `src/pages/planeacion-de-medios.astro`

**Sections, in order:** Hero · Radio · Medios en movimiento · Exterior y suplementos · Best sellers masivos · Servicios · Cierre

The page was "Medios Masivos" until the December 2026 client feedback, which renamed it and
asked for Radio to carry more weight on it. Radio therefore opens the page, straight under the
hero. The "Nuestros medios" index that followed it was removed at the client's request in
December 2026: the sections below it name the same media.

### Radio — `<div class="mt-10 flex flex-wrap gap-4">`

Las dos cosas que pide quien llega aquí: dónde se oye y cuánto cuesta, más la radio digital
que el cliente pidió sumar a la oferta. La tarifa se descarga; el navegador que no respete
`download` la abrirá en una pestaña, que tampoco está mal.

### Radio — `<ol class="reveal grid gap-3 sm:grid-cols-2">`

How a radio buy is run, in the order the deck lists it. The sequence is carried by the
staggered reveal instead of printed numerals, and by the <ol> itself for anyone who never
sees it run.

### Medios en movimiento — `<h2 class="text-[2.5rem] font-black uppercase tracking-tight text-brand-500 s…`

Same outlined display heading as Radio, in crimson: the white outline of the Radio version
would vanish on this light field.

Two lines at every width: one line of this length would run past the gutter from md down.
The extra step below sm keeps the longer of the two inside the narrowest phones, where SVG
text would overflow rather than wrap.

### Medios en movimiento — `<div class="mt-12 grid gap-6 md:grid-cols-2">`

Each medium carries its own photograph. Both are bright and busy, so the card goes dark and
the type turns over it: the flat tint carries the luminance contrast, and `on-photo` below
carries the edges, which is the half a photograph's own texture takes away.

El velo es gris —`ink-900`, el oscuro neutro—, no guinda. Las dos fotografías tienen bastante
color propio, y el guinda encima se lo discutía; en gris se leen como son. Es el mismo velo que
cierra Firmesa Digital y Contacto, así que no es un gris de paso sino el que ya usa la casa
sobre fotografía. El tono de la tarjeta va igual, porque la imagen entra al 55% y lo que queda
debajo también tiñe.

Each list reveals its own formats in turn, at the same pace as the radio steps. The two are
separate groups, so each starts when its own card is reached rather than both firing off the
first one.

### Exterior y suplementos — `<article class="@container group relative overflow-hidden rounded-3xl">`

The outlined titles are SVG, which does not wrap or shrink (see `Outline.astro`), and
"Suplementos" is eleven heavy capitals: at a fixed `text-4xl`/`text-5xl` it ran out of the
card and was cut at every width below 1024 px. The size is now a share of the card's own
width (`9.5cqi`, capped at `3rem`), so it fits whatever the column count.

### Cierre — `<img src={url('/img/logo-firmesa.png')}`

El logotipo va en su archivo de marca: el manual lo fija en Avenir Next Heavy, no en la
tipografía del sitio.


## `src/pages/radio.astro`

**Sections, in order:** Cobertura · Filtros · Directorio · Radio digital · Cierre

Fue "Estaciones" hasta los comentarios del cliente de diciembre de 2026, que la renombraron
Radio y la subieron en el menú, detrás de ¿Quiénes somos?. La lista de emisoras sigue a la
tarifa publicada 2027 (`TARPUB2027.xlsx`): las que no aparecen en ella salieron del sitio y
las que sólo están ahí entraron. Los nombres siguen los del sitio anterior salvo XHUH
Tuxtepec, que pasó de «FM Globo» a «Universal FM», como la llaman las tarifas 2025 y 2027
(la página de FM Globo en Tuxtepec ya no existe).

### Cobertura — `<Loops class="text-white" opacity={0.12} tilt={-34} zoom={0.82} offset="410px -300px" />`

It is moved with `offset`, not with `position`, and the two are not interchangeable. `position`
slides the drawing inside its own box, and the box is what paints it: with `mask-size: contain`
the drawing comes out exactly as wide as the band, so sliding it sideways by *n* loses *n* of it
off one edge and leaves *n* blank on the other. At `650px` less than half the trace survived.
`offset` moves the box and the drawing together, so the whole trace arrives at its new place —
as far as the section, which does clip, allows.

Up and to the right as it now sits, the section does cut it: the trace reaches both the top
edge and the right one, and 0.46% of the band is inked against 0.58% with the drawing whole.
That is the cost of this framing, not a mistake — there is no room above the band to move into.

The two values are written with a space, as in `position`; `Loops` puts in the comma that
`translate()` needs. Without it the declaration is invalid and the browser drops the whole
thing — `scale` and `rotate` included — in silence.

### Cobertura — `<div class="mt-10 flex flex-wrap gap-4">`

El cliente pidió que la tarifa dejara de estar escondida. La hoja completa se descarga desde
aquí, antes del mapa, y cada ficha trae además la suya.

### Cobertura — `<div class="mt-14 max-w-4xl max-md:hidden">`

El mapa no crece con la página: pasado cierto ancho deja de leerse mejor y sólo empuja el
directorio fuera de la pantalla.

Y por debajo de 768 px no se dibuja. El trazado mide 40 rem, y con el margen de la página
eso no cabe entero hasta los 680 px; más estrecho habría que encogerlo —y las plazas del
centro se amontonan hasta volverse intocables— o dejarlo correr de lado. El directorio de
abajo dice lo mismo y se lee mejor en un teléfono.

### Directorio — `<div class="bg-wine">`

El directorio va sobre un vino oscuro, `#42131e`, que no está entre los tonos de la marca:
se pidió así en diciembre de 2026. Vive en el tema como `--color-wine` (`bg-wine`), para que
la barra y el directorio lo tomen del mismo lugar. Las fichas siguen blancas y resaltan sobre él;
los encabezados de estado pasaron a blanco, porque el carmesí de antes no se lee en este
fondo, y el aviso de «sin resultados» también se aclara.

La barra de filtros, pegada encima, lleva el mismo vino al 95 % con el desenfoque de
siempre, así que barra y directorio se leen como una sola pieza. Los campos siguen blancos;
el conteo y «Limpiar» pasan a claro, y el anillo de foco de los campos a blanco.

### Filtros — `<section id="directorio"`

La barra se pega bajo la cabecera (`sm:top-header`, el alto que fija `--spacing-header`) sólo
desde `sm`. En un teléfono ocupa tres renglones —búsqueda, estado, conteo— y, sumada a la
cabecera, se comía un tercio de la pantalla en cada desplazamiento; ahí se queda en su lugar
y el directorio se lee a pantalla completa.

### Directorio — `<ul class="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">`

Un solo tablero por estado, con la ciudad en cada ficha. Cada ficha es un `StationCard`; sus
notas están bajo ese componente. Casi todas las ciudades tienen una
sola emisora: encabezarlas por separado dejaba una tarjeta sola por
renglón y estiraba la página tres veces de más.

### Radio digital — `<section id="radio-digital"`

La oferta de radio por internet que el cliente pidió sumar, con el enlace para escucharla.
El logotipo y la consola salen recortados de su lámina `DIGITAL RADIO.png`. `scroll-mt-44`
deja libre la barra de filtros, que sigue pegada arriba hasta el final de la página.

## `src/pages/contacto.astro`

**Sections, in order:** Hero · Atención directa · Formulario · Hablemos

### Atención directa — `<div class="self-start rounded-3xl border border-ink-200 bg-field/50 p-6 sm:…`

Datos directos. Misma caja que el formulario de al lado: el mismo borde, el mismo fondo y el
mismo acolchado. Así los dos títulos arrancan a la misma altura por construcción y no por un
número puesto a mano, que se desalinearía en cuanto cambie el acolchado de uno de los dos.

`self-start` para que no se estire hasta el alto del formulario: tres datos no llenan ocho
campos, y la rejilla dejaría media tarjeta vacía.

### Atención directa — `<dl class="mt-8 space-y-9">`

Los tres datos pesan lo mismo: `text-xs` en la etiqueta y `text-xl font-bold` en el valor (`text-lg` en teléfonos, donde el correo no cabría entero en la caja).
Un teléfono más grande que un correo sugiere que uno importa más que el otro, y aquí los
tres son la misma invitación.

### Formulario — `<div class="rounded-3xl border border-ink-200 bg-field/50 p-6 sm:p-8 md:p-10">`

Form. Field names stay in Spanish: they label the submissions Firmesa staff read.

### Hablemos — `<div class="band absolute inset-x-0 top-0 h-1.5"></div>`

El mismo filete de la cabecera, arriba y abajo, para cerrar la página con la marca.


## `src/pages/aviso-de-privacidad.astro`

**Sections, in order:** Hero · Aviso

Borrador del aviso de privacidad integral, escrito para cuando el sitio viva en firmesa.mx y
no en GitHub Pages: nombra a los proveedores (correo, alojamiento) por su función, no por su
marca, para que el aviso no cambie si la casa cambia de proveedor. El único `<mark>` amarillo
es el domicilio, que sólo Firmesa puede dar. El plazo de conservación (un año) y quién atiende
las solicitudes ARCO (el buzón de contacto, con el asunto «Datos personales») son valores
propuestos que la casa confirma o cambia. La fecha sale de `updated` en el frontmatter y se
escribe al publicar; mientras esté vacía, la página dice «borrador». Mientras `draft` sea
verdadero la página lleva `noindex`. El texto final lo revisa el abogado de la casa.

Las secciones 4 y 8 describen el sitio tal como está: el formulario abre el correo del
visitante y no guarda nada, no hay cookies ni analítica, las tipografías vienen de Google
Fonts y el reproductor guarda el volumen en el navegador. Si cualquiera de esas cosas cambia
(un servicio de formularios, analítica, tipografías propias), el aviso cambia con ella.

### Aviso — `<div class="wrapper max-w-3xl py-16 md:py-24">`

Una columna de lectura, sin la caja de las demás páginas: es un texto para leerse de corrido.
Las clases de títulos, párrafos y listas viven en constantes del frontmatter para que las
diez secciones no repitan la misma cadena.


## `src/components/StationCard.astro`

Una ficha del directorio de Radio. Salió de la página para que ésta sólo arme el directorio
—estados, filtros, reproductor— y la ficha cambie sin tocar lo demás.

### `<dl class="mt-5 grid grid-cols-2 gap-4 border-t border-brand-500/10 pt-4">`

Potencia y cobertura, que el cliente pidió en cada ficha. La potencia viene de la tarifa
2027, una cifra por banda cuando la emisora sale en AM y en FM. La cobertura es la plaza
—ciudad y estado— porque ninguna fuente que tenemos (la tarifa 2025, la de 2027, el sitio
anterior) da otra cosa: ni municipios, ni población, ni radio en kilómetros. Si la casa
manda ese dato, es un campo más en `stations.json` y esta celda lo muestra en lugar de la
plaza.

### `<div class="-ml-3 mt-3 flex flex-wrap items-center gap-x-1">`

Veinte de las treinta y cinco tienen un flujo en HTTPS y suenan aquí mismo. Toda ficha con
sitio lo enlaza además como «Sitio oficial», que el cliente pidió aparte de escuchar en la
página; cuando no hay flujo, ese mismo enlace es la forma de escucharla y lo dice. Las que no
publican sitio dicen «Sólo al aire» en lugar de ofrecer un botón que no lleva a nada. Sin
JavaScript, el botón de escuchar cede el lugar a un enlace al sitio.

### `<details class="tarifas mt-4">`

La tarifa de cada emisora, dentro de su ficha: un botón sólido, que es lo que el cliente
pidió («un botón visible dentro de la ficha»), y una tabla que se abre sin JavaScript. Abrir
una ficha alarga su renglón entero —la rejilla iguala las alturas—, que es preferible a
renglones disparejos con todas cerradas.

## `src/components/RadioPlayer.astro`

### `<div id="reproductor"`

Barra de reproducción. Aparece sólo mientras algo suena: la señal sigue al visitante por la
página, que es como se oye el radio.


El botón de cada ficha sólo lleva datos; este componente es el único que sabe reproducir. Así
la ficha y el reproductor se cambian por separado y se hablan por `data-*`, nada más.

## `src/components/Bullets.astro`

### `<ul class={className}>`

La lista con punto redondo de la presentación: las dos de Nuestra historia y los formatos de
Medios en movimiento. El punto lleva `mt-2.5` para quedar en el primer renglón aunque el
texto ocupe varios. La lista de Medios en movimiento lleva `.on-photo`, por eso esa regla es
global en su página: el estilo con alcance de una página no entra a un componente hijo.

## `src/components/ClosingCta.astro`

### `<section class:list={['relative overflow-hidden', className]}>`

El cierre de Inicio y de Firmesa Digital: una frase sobre foto teñida y el botón a Contacto.
Cambia la foto, el velo y el fondo; la forma es la misma, así que vive una sola vez.

## `src/components/FormField.astro`

### `<label for={id} class="field-label">`

La etiqueta y el asterisco de cada campo del formulario de Contacto. El asterisco es adorno
(`aria-hidden`): lo que cuenta es `required` en el control, que el lector de pantalla anuncia.

## `src/layouts/Base.astro`

### `<link rel="icon" href={url('/favicon.ico')} sizes="16x16 32x32 48x48" />`

El .ico lo pide el navegador por su cuenta, pero en un subdirectorio lo buscaría en la raíz
del dominio, así que se declara con `base`.


## `src/components/Header.astro`

### `<div class="band h-1.5"></div>`

Thin brand rule, as in the deck


## `src/components/Outline.astro`

### `<mask id={maskId}>`

White shows the stroke, black hides it: the filled glyphs knock out the inner half, taking
the crossing artefacts with them.


## `src/components/CoverageMap.astro`

### `<div class="overflow-x-auto">`

El mapa no se encoge: se desplaza. Un contorno de México a lo ancho de un teléfono deja las
plazas del centro una encima de otra, y son justo las que hay que poder tocar. La página
sólo lo dibuja donde cabe entero, así que este desplazamiento es una red por si acaso.

### `<g fill="none" class="stroke-white/15" stroke-width="1" stroke-linejoin="roun…`

El resto del país, como referencia de la forma.

### `<circle cx={city.x}`

Un disco translúcido amplía el blanco de 7 px a un objetivo que un dedo acierta, sin
agrandar el punto que se ve. Arcelia y Ciudad Altamirano están a 12.9 px una de otra: pasado
ese radio, el disco de una taparía el centro de la otra y la dejaría fuera de alcance.

El halo responde al enlace entero, no al disco: el punto blanco va encima, y con `hover:`
propio el halo se apagaba justo al llegar al centro, que es donde se apunta.

### `<p class="mt-6 text-xs leading-relaxed text-white/45">`

Natural Earth es de dominio público; GeoNames pide atribución (CC BY).
