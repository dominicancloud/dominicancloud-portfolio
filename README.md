# Portafolio Público — Dominican Cloud

Catálogo público de sitios web diseñados, desarrollados y administrados por **Dominican Cloud** (Bolívar Quiñones).

🌐 **Demo en vivo (GitHub Pages):** https://dominicancloud.github.io/dominicancloud-portfolio/

## Contenido del catálogo (30 sitios activos)

- **27 sitios alojados en Hestia VPS (Dominican Cloud):** periódicos digitales, agencias de viajes, servicios financieros y fiscales, e-commerce, spas, firma legal, gastronomía, automotriz y web apps a medida.
- **3 sitios externos / delegados (Hostinger y terceros):** `notisdom.com`, `allaboutshows.com`, `elsiintimate.com`.
- **28 capturas reales** (`public/assets/thumbs/*.jpg`) integradas en las tarjetas del catálogo.
- Filtros interactivos por infraestructura (`Hestia VPS`, `Hostinger / Externo`), tecnología (`WordPress`, `Personalizado / Web App`) y buscador en vivo.

## Desarrollo local

```bash
npm ci
npm run dev
npm run build
```

## Despliegue

Automatizado vía GitHub Actions (`.github/workflows/deploy.yml`) hacia GitHub Pages en cada push a `main`.
