---
name: MARAMA
description: Taller de soldador. Hollín, chapa, tiza, óxido y brasa.
colors:
  hollin: "#161514"
  hollin-claro: "#262422"
  hollin-linea: "#56514c"
  chapa-oscura: "#232221"
  acero: "#c8cbca"
  tiza: "#f4f1ea"
  tiza-suave: "#bdb7ae"
  brasa: "#ff6b1a"
  brasa-clara: "#ff8f45"
  arco: "#c9bcff"
typography:
  display: { fontFamily: Saira Stencil One, fontWeight: 400 }
  body: { fontFamily: Archivo, fontWeight: 400, fontSize: 1.0625rem }
rounded:
  none: 0
---

# Sistema visual
La guía completa está en [MARCA.md](MARCA.md) y los valores en `css/variables.css`.

- Fondos lisos, sin texturas detrás del texto.
- Secciones como chapas de distinto material, unidas por un cordón de soldadura.
- Brasa para actuar, medir y un solo bloque entero. Esquinas rectas. Sin tarjetas ni etiquetas sobre los títulos.
- Curiosidades: máscara, cordón, amoladora y dibujo a tiza. Con `prefers-reduced-motion` no hay chispas ni animación, y todo sigue funcionando.
