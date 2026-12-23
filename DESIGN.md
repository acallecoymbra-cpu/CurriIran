---
name: CV web de Rob Iran
description: Un CV que ocurre en Corocoro, pueblo minero de cobre
colors:
  copper: "#d07a3f"
  copper-light: "#e29358"
  rock: "#4b211b"
  rock-deep: "#34140f"
  patina: "#1f6a5e"
  patina-pale: "#b9d6cc"
  salt: "#f1f3f2"
  ink: "#1d1513"
  ink-soft: "#55474a"
  rule: "#c9c9c6"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "min(6.7vw, 8rem)"
    fontWeight: 750
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 122"
  display-compact:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "min(10.4vw, 5.5rem)"
    fontWeight: 750
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 122"
  display-contact:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  statement:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.3vw, 3.125rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.028em"
    fontVariation: "'wdth' 112"
  role:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.9vw, 3rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  role-compact:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 2rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  title-large:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 108"
  contact-link:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.7vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.4
  running-list:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.6vw, 1.4375rem)"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.6
  note:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0"
  control: "2px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 5rem)"
  section: "clamp(4.5rem, 9vw, 8.5rem)"
  column-gap: "clamp(2rem, 6vw, 6rem)"
  row: "1.75rem"
  row-compact: "1.375rem"
  row-dense: "0.625rem"
  actions: "0.75rem"
components:
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 1.375rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.copper-light}"
    textColor: "{colors.ink}"
  button-quiet:
    backgroundColor: "{colors.rock}"
    textColor: "{colors.salt}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 1.375rem"
    height: "3.25rem"
  button-quiet-hover:
    backgroundColor: "{colors.rock-deep}"
    textColor: "{colors.salt}"
  input:
    backgroundColor: "{colors.salt}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.875rem 1rem"
    width: "100%"
  navigation:
    backgroundColor: "{colors.rock}"
    textColor: "{colors.salt}"
    padding: "0 clamp(1.25rem, 5vw, 5rem)"
  place-caption:
    backgroundColor: "{colors.rock}"
    textColor: "{colors.salt}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  education-plane:
    backgroundColor: "{colors.patina}"
    textColor: "{colors.salt}"
    rounded: "{rounded.none}"
---

# Design System: CV web de Rob Iran

## Overview

**Creative North Star: "El cobre de Corocoro"**

El cobre que sale de Corocoro es el mismo metal que lleva la corriente dentro de una computadora. El sistema toma esa verdad como lugar: óxido, cobre, pátina y blanco de salar en planos enteros, junto a fotografía documental del pueblo, la mina y el andarivel. La página se siente situada y humana, con el retrato apoyado sobre el paisaje.

La densidad es baja y la lectura, directa. Una sola familia tipográfica ancha hace de voz fuerte en los títulos y de voz tranquila en el texto. Los datos se ordenan en filas separadas por filetes finos, como un registro; lo personal se dice en frases.

El movimiento es escaso y tiene origen en el lugar: una vagoneta recorre el cable de la cabecera según el avance de lectura, y la foto de portada se asienta una vez al cargar.

**Key Characteristics:**
- Planos de color enteros y a sangre.
- Fotografía real de Corocoro, sin marcos ni filtros de color.
- Archivo expandida para títulos; la misma familia en ancho normal para leer.
- Datos en filas con filetes de un píxel.
- Esquinas rectas en fotos y planos; apenas suavizadas en controles.
- La vagoneta en su cable de cobre como firma.

## Colors

Paleta mineral y cálida, tomada de la roca, el metal, su pátina y el salar; la temperatura la ponen el óxido y el cobre, y el salar deja descansar la lectura.

### Primary
- **Cobre** (`copper`): acción principal, plano completo de la sección personal, cable del andarivel, subrayado de enlaces, contorno de foco en los campos y selección de texto. El texto encima es siempre tinta.
- **Cobre claro** (`copper-light`): solo hover, como fondo del botón de cobre y como color de los enlaces de contacto y del pie.

### Secondary
- **Óxido** (`rock`): cabecera con su franja de andarivel, franja de portada, rótulo de lugar y contacto. Es la superficie oscura principal.
- **Óxido profundo** (`rock-deep`): pie de página y hover del botón discreto.

### Tertiary
- **Pátina** (`patina`): plano completo de Formación, con texto salar; y, sobre salar, términos de la lista de conocimientos y fechas.
- **Pátina pálida** (`patina-pale`): borde del botón discreto, nota del formulario y texto del pie, siempre sobre óxido u óxido profundo.

### Neutral
- **Blanco de salar** (`salt`): fondo de lectura, texto sobre óxido y sobre pátina, fondo de los campos y vagoneta.
- **Tinta** (`ink`): texto principal, texto sobre cobre y, con transparencia, velo de la portada.
- **Tinta suave** (`ink-soft`): descripciones y pies de foto sobre salar.
- **Filete** (`rule`): líneas entre filas sobre salar. Sobre cobre, el filete es tinta al 40 %; sobre pátina, salar al 45 %.

### Named Rules
**La regla del plano entero.** El color llena la sección o la columna completa, hasta sus bordes. No se reparte en tarjetas ni recuadros.

**La regla de la tinta sobre cobre.** Sobre cobre se escribe con tinta, nunca con salar.

**La regla de las dos pátinas.** La pátina se encuentra con el salar, como texto sobre él o como plano debajo de él. La pátina pálida va solo sobre óxido.

## Typography

**Display Font:** Archivo Variable (con Archivo, system-ui, sans-serif)
**Body Font:** Archivo Variable, la misma familia en ancho normal

**Character:** Una sola familia con eje de ancho. Expandida suena a rótulo industrial; en ancho normal es clara y cercana. El código aplica el ancho con `font-stretch`; los tokens lo registran como eje `wdth`.

### Hierarchy
- **Display** (750, ancho 122 %, `min(6.7vw, 8rem)`, 0.98): el nombre sobre el cielo de la portada, en una sola línea desde 1024px. Por debajo va en dos líneas (`display-compact`, `min(10.4vw, 5.5rem)`).
- **Display de contacto** (700, 118 %, `clamp(2.75rem, 6vw, 5.5rem)`, 1.05): el título de cierre sobre óxido.
- **Headline** (700, 118 %, `clamp(2rem, 3.6vw, 3.25rem)`, 1.05): título de sección.
- **Statement** (600, 112 %, `clamp(1.75rem, 3.3vw, 3.125rem)`, 1.12): frase en primera persona sobre cobre, máximo 24em.
- **Cargo** (650, 112 %, `clamp(1.625rem, 2.9vw, 3rem)`, 1.15): el oficio en la franja de portada, segunda voz de la página. Por debajo de 1024px baja a `clamp(1.375rem, 2.2vw, 2rem)` (`role-compact`).
- **Title grande** (650, 112 %, `clamp(1.375rem, 2vw, 1.75rem)`, 1.2): términos de la lista de conocimientos.
- **Title** (650, 108 %, 1.375rem, 1.25): puestos, estudios y subtítulos.
- **Enlace de contacto** (600, `clamp(1.0625rem, 1.7vw, 1.5rem)`, 1.4): teléfono, correo y ciudad.
- **Lista corrida** (400, `clamp(1.1875rem, 1.6vw, 1.4375rem)`, 1.5): habilidades blandas en una frase, máximo 24em.
- **Lead** (400, 1.1875rem, 1.6): entrada de contacto, máximo 30em.
- **Body** (400, 1.0625rem, 1.6): lectura, enlaces de navegación y campos. El resumen se limita a 36em.
- **Label** (650, 1.0625rem): botones, fechas y valores de datos; las fechas usan cifras tabulares. Nombres de empresa y etiquetas de campo bajan a 600.
- **Note** (400, 0.9375rem, 1.5): pie de foto; la nota del formulario y el pie de página usan el mismo tamaño con interlínea 1.6.
- **Caption** (400, 0.875rem, 1.6): rótulo de lugar y créditos de fotos. Es el tamaño mínimo del sistema.

### Named Rules
**La regla del ancho.** La jerarquía se marca con ancho, peso y tamaño dentro de Archivo. Cuanto más alto el nivel, más ancha la letra; el texto corrido queda en ancho normal.

**La regla de la frase normal.** Títulos, botones y etiquetas se escriben en mayúscula inicial, sin versalitas ni mayúsculas sostenidas.

## Layout

Las secciones van a sangre y comparten un margen lateral fluido (`gutter`) y un aire vertical amplio (`section`). No hay contenedor central con ancho máximo: el texto se limita por su propia medida.

Desde 1024px las secciones usan dos columnas: 4/8 en conocimientos, 8/4 entre experiencia y el plano de Formación, 7/5 entre texto y foto en la sección personal, y 1/1 en contacto. En la franja de portada, el retrato ocupa `clamp(13rem, 24vw, 22rem)`, el texto toma el espacio libre y las acciones, su ancho natural; texto y acciones se centran en altura. La introducción de conocimientos queda fija mientras se recorre su lista.

En móvil las secciones pasan a una columna. En la portada, el retrato conserva su lugar a la izquierda, junto al cargo; resumen y acciones ocupan después todo el ancho. Desde 640px el resumen sube junto al retrato y las filas separan término y descripción, o fecha y puesto (12.5rem para la fecha). Desde 768px la navegación deja el botón de menú y se muestra completa.

La cabecera queda fija, así que cada ancla reserva 5.5rem por encima. El enlace a contacto lleva al bloque con los datos y el formulario, no a la foto que lo precede.

El ritmo alterna planos: óxido, salar, cobre con foto, salar con pátina, foto a sangre, óxido y óxido profundo. Las filas usan 1.75rem de aire vertical en experiencia y formación, 1.375rem en conocimientos y 0.625rem en datos.

## Elevation & Depth

El sistema es plano: no hay sombras proyectadas. La profundidad viene del cambio de plano de color y de un único solape, el retrato que sube desde la franja óxido sobre la foto del pueblo (5rem en móvil, 9rem en escritorio).

La foto de portada lleva un velo de tinta en degradado: 62 % arriba, 53 % al 38 % de la altura y nada desde el 64 %. Existe para que el nombre se lea sobre el cielo.

### Named Rules
**La regla del solape.** La profundidad se consigue poniendo una pieza real sobre otra, no con sombras.

**La regla del velo útil.** Una foto solo se oscurece donde lleva texto encima, y el velo termina antes de tapar el paisaje.

## Shapes

Geometría recta. Fotos, planos y rótulos tienen esquinas vivas; botones y campos llevan un suavizado mínimo (2px). Los filetes son de 1px y el borde del botón discreto, de 1,5px hacia dentro.

Las fotos se recortan en rectángulo y llegan al borde de su sección o columna. El retrato es vertical (4:5). La excepción es el cobre nativo, recortado por su silueta y puesto directamente sobre el salar, como una muestra de mineral.

La vagoneta es el único dibujo ilustrado: una silueta salar con trazo de 1.5px y uniones redondas, colgada de un cable de cobre de 1.5px.

## Components

### Buttons
Firmes y fáciles de tocar.
- **Shape:** casi recta (2px), altura mínima de 3.25rem, relleno lateral de 1.375rem, texto en una línea.
- **Primary:** cobre con tinta. Llamar y enviar.
- **Quiet:** transparente sobre óxido, borde interior de pátina pálida y texto salar. Descargar el CV.
- **Icon:** trazo lineal de 1.25rem a la izquierda del texto, con 0.625rem de separación. Es opcional y siempre acompaña a un texto.
- **Hover:** el primario pasa a cobre claro; el discreto se llena de óxido profundo. Solo con puntero fino.
- **Focus:** contorno de 3px separado 3px; en el primario, color salar.
- **Active:** se encoge a 0.97 en 160ms. Con movimiento reducido no hay transición ni escala.

### Lists
Las filas con filete sustituyen a las tarjetas.
- **Style:** filas a todo el ancho de su columna, con filete superior de 1px. La lista de conocimientos cierra también con filete inferior.
- **Conocimientos:** término grande en pátina y descripción en tinta suave, alineados por línea base desde 640px.
- **Experiencia:** fecha en pátina, puesto en tinta, empresa en seminegrita y tareas en tinta suave.
- **Datos sobre cobre:** etiqueta en peso normal y valor en 650, con filete de tinta al 40 %.
- **Formación sobre pátina:** título y detalle en salar, con filete salar al 45 %.
- **Habilidades blandas:** no son filas. Se leen como una frase corrida sobre cobre, sin filetes ni etiquetas.

### Inputs / Fields
- **Style:** campo salar sin borde sobre óxido, 2px de radio, relleno de 0.875rem por 1rem. La etiqueta va siempre visible encima, en peso 600.
- **Focus:** contorno de cobre de 3px, cursor de texto óxido.
- **Error:** la validación es la del navegador; no hay estilo de error propio.

### Navigation
- **Style:** barra óxido fija arriba, nombre a la izquierda en 650 y ancho 110 %, enlaces en texto normal. Debajo, dentro de la misma barra, corre la franja del andarivel (2.25rem).
- **Hover:** aparece un subrayado de cobre de 2px en 160ms.
- **Mobile:** un botón de texto alterna «Menú» y «Cerrar», y despliega los enlaces en columna dentro de la misma barra.

### Links
- **Contacto:** texto grande en 600 con subrayado de cobre de 2px; pasa a cobre claro en hover.
- **Pie:** subrayado simple en pátina pálida; pasa a cobre claro en hover.

### Fotografía
Imágenes documentales de Corocoro, en su color original. Cada una lleva texto alternativo que describe el lugar, y los créditos con autor y licencia aparecen en el pie.

### Vagoneta de andarivel
La firma del sistema. Tiene su propia franja óxido de 2.25rem en la cabecera, así que nunca tapa el contenido. Un cable de cobre la cruza de lado a lado y la vagoneta salar avanza por él de izquierda a derecha según el scroll. Es decorativa: no recibe clics y se oculta a lectores de pantalla. Si el navegador no admite animación por scroll, o la persona pide menos movimiento, la vagoneta queda quieta al inicio del cable.

La foto de portada tiene el otro movimiento del sistema: se asienta de escala 1.05 a 1 en 1400ms, una sola vez, y se omite con movimiento reducido.

## Do's and Don'ts

### Do:
- **Do** llenar cada sección o columna con un solo plano de color, o una foto, hasta sus bordes.
- **Do** usar tinta sobre cobre, y salar sobre óxido o pátina.
- **Do** ordenar los datos en filas con filete de 1px, y dejar en frase corrida lo que se lee como descripción personal.
- **Do** usar fotografía real de Corocoro y acreditar autor y licencia en el pie.
- **Do** mantener la acción principal en cobre, con 3.25rem de altura mínima.
- **Do** ofrecer una versión quieta de cualquier movimiento, sin que desaparezca la pieza.

### Don't:
- **Don't** usar brillos, sombras proyectadas ni cuadrículas de tarjetas con iconos: el usuario rechazó que parezca plantilla.
- **Don't** añadir una segunda familia tipográfica; Archivo cubre todos los niveles con su eje de ancho.
- **Don't** redondear fotos ni planos; el radio de 2px es solo para controles.
- **Don't** usar grises fríos o azules como color de interfaz: el usuario rechazó que se sienta frío. El azul del cielo entra por la fotografía.
- **Don't** poner texto de lectura sobre una foto; allí van solo el nombre, con velo, y el rótulo de lugar, sobre su plano óxido.
- **Don't** presentar Corocoro como residencia o lugar de trabajo de Rob Iran mientras no sea un dato confirmado.
