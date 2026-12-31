# Implementation Status

## Fase actual: fase 6, publicado el 2026-12-30 en https://nicodile.github.io/
GitHub Pages publica la rama `main` (raíz). Cada push a `main` actualiza el sitio.
Comprobado en línea: carga, fuentes, fotos, enlace de WhatsApp y consola sin errores.

### Hecho
- Sitio rediseñado entero: `index.html`, `css/`, `js/main.js`. Reemplaza la paleta y las tipografías sugeridas en PLAN.md §3.
- Marca: `MARCA.md`, logo e ícono en `assets/marca/`.
- "Marcá lo que necesitás": elige pieza y medidas, dibuja y arma el mensaje de WhatsApp. No calcula precios.
- Fotos optimizadas en `assets/web/`; originales intactas. Tipografía local, sin pedidos externos.
- `css/responsive.css` eliminado: las reglas viven junto a cada componente.

- Segunda vuelta, por pedido del dueño del proyecto: colores nuevos (hollín, acero, brasa), letra de plantilla, fondos lisos, máscara, cordón que se suelda y óxido para amolar.
- Pedido centrado en la charla: "Contanos la idea" va antes que las medidas y se pide una vez si queda vacío. Las medidas solo se mandan si se tocaron.

### Textos quitados por no estar confirmados
MIG/TIG/electrodo, acero inoxidable, vidrio, escalera caracol, "materiales de primera", cumplimiento de plazos, forma de pago, presupuesto por escrito.

### Controles (2026-12-30)
- Sin desborde horizontal a 320, 360, 390, 768, 900, 1024 y 1440 px.
- Mensaje de WhatsApp correcto para las 7 piezas; límites y campos vacíos probados.
- Menú (Escape), visor y foco probados. Sin errores de consola, imágenes o anclas rotas.
- Pendiente: teléfono real, lector de pantalla y envío real por WhatsApp.

### Falta del dueño
1. Aprobar textos, logo y fotos (se ve a una persona trabajando y una casa).
2. Confirmar qué servicios quitados se ofrecen de verdad.
3. Fotos de portones y estructuras; repetir la de la reja (es una captura chica).
4. Dominio propio (si quiere), redes, email.

### Pendiente técnico
- URL completa en `og:image` y canonical, para la vista previa al compartir el enlace.

### Próxima tarea
Revisar el sitio publicado con el dueño y corregir los textos.
