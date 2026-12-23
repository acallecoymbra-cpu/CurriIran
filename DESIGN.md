---
name: CV web de Rob Iran
description: Copper Heritage, portafolio técnico premium con identidad minera de Corocoro
colors:
  espresso: "#241713"
  deep: "#1a100d"
  brown: "#3b211b"
  copper: "#c47a43"
  light: "#da9b64"
  copper-ink: "#8a4a21"
  ivory: "#f5f0ea"
  ivory-2: "#ece3d9"
  soft: "#dccfc3"
  petrol: "#123f3b"
  petrol-2: "#24655b"
  ink: "#241f1d"
  ink-2: "#57493f"
typography:
  display:
    fontFamily: "Playfair Variable, Georgia, serif"
  body:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "17px"
    lineHeight: 1.65
---

# Copper Heritage V2, Executive Premium

Los tokens y estilos viven en `src/index.css`.

## Principios

- Tecnología, herencia minera y elegancia editorial. Playfair para títulos y frases, Manrope para el resto.
- Los planos alternan: espresso, marfil, marrón con foto, marfil con verde petróleo, foto, espresso.
- Desde 1240px, la mina y el panel de Formación entran en diagonal, con el mismo ángulo que el corte del retrato. Por debajo, todo se apila.
- El texto nunca debe llegar a la diagonal: si crece un dato, hay que revisar «Datos» a 1280 y 1440px.
- Esquinas rectas y líneas finas de cobre; sin sombras decorativas en tarjetas.

## Fotografía

Solo fotos reales de Corocoro, con autor y licencia en el pie; el tono cálido ya está en los archivos. El retrato es la foto del CV: solo cambió el fondo y se oscureció el borde inferior. No se retocan rostro ni ropa.

## Efectos

- Portada: el nombre sube por líneas, el retrato entra y el filo de cobre se dibuja.
- Desplazamiento: `[data-fx]` aparece una vez (`use-reveal.ts`); la línea de tiempo y la cordillera se trazan; las fotos se mueven con profundidad donde el navegador admite `animation-timeline`.
- Puntero: luz en las tarjetas, inclinación del mineral y reflejo en el botón de cobre.
- Con movimiento reducido no se añade `.fx` y todo se ve terminado. Ningún efecto debe ocultar contenido sin `.fx`.
- Una imagen dentro de un recorte animado no puede usar `loading="lazy"`: el navegador no la carga mientras está oculta.

## Datos

Todo el contenido sale de `src/data/cv.ts`. Corocoro es lugar de trabajo disponible, no residencia.
