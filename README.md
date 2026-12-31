# MARAMA Website

Static website for **MARAMA** — metalworking, welding and custom fabrication in San Isidro, Buenos Aires, Argentina.

## Project Overview

- **Type**: Small-business marketing website (single page)
- **Primary conversion**: WhatsApp enquiries
- **Target market**: Residential and commercial customers in San Isidro and nearby areas
- **Stack**: HTML5, CSS3, Vanilla JavaScript — no framework, no backend
- **Design direction**: Industrial, dark, elegant
- **Language**: Argentine Spanish (voseo)

## Quick Start

No build step required. Serve locally with Python:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Project Structure

```
index.html
css/        variables.css (tokens), reset.css, style.css
js/main.js  menú, visor de fotos, pedido con dibujo, botón flotante
assets/
  imagenes/ fotos originales (no modificar)
  web/      copias WebP que usa la página
  marca/    logo e ícono en SVG
  fuentes/  Archivo (licencia OFL)
MARCA.md    guía de marca
PRODUCT.md  datos confirmados del negocio
DESIGN.md   resumen del sistema visual
```

## Development

See [PLAN.md](PLAN.md) for the full implementation plan and phases.
See [AGENTS.md](AGENTS.md) for agent operating rules.
See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for current progress.

## Deployment

Static hosting on Vercel or Netlify (configured after owner approval).

## Owner-Provided Assets Required

Before deployment, the following must be supplied and approved:

1. WhatsApp number (with country/area code)
2. Project photographs (organized by category)
3. Logo/brand preference or files
4. Verified contact details (phone, email, social, address if public)
5. Approved copy for all sections
6. Domain name (if purchased)

## License

Proprietary — all rights reserved by MARAMA.