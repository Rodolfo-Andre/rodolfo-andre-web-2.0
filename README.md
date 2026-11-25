<div align="center">

# Portafolio · Rodolfo Caballero

Sitio estático en **Astro**. Sin frameworks de UI, con animaciones de scroll hechas en CSS y un único script de cliente.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)
![Playwright](https://img.shields.io/badge/QA-Playwright-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A5%2022.23.4-5FA04E?logo=nodedotjs&logoColor=white)

<img src=".github/assets/hero.webp" alt="Hero del portafolio con el nombre en tipografía grande y una mancha amarilla" width="860">

</div>

## Vista previa

| Experiencia | Proyectos | Móvil |
|:---:|:---:|:---:|
| <img src=".github/assets/experiencia.webp" alt="Sección Experiencia con introducción y línea de tiempo" width="400"> | <img src=".github/assets/proyectos.webp" alt="Rejilla de proyectos con capturas" width="400"> | <img src=".github/assets/movil.webp" alt="Vista móvil del hero" width="150"> |

## Stack

| Área | Herramienta |
|---|---|
| Framework | [Astro](https://astro.build) 7 (sitio estático) |
| Lenguaje | TypeScript estricto |
| Estilos | CSS nativo con variables, estilos acotados por componente |
| Tipografías | Bricolage Grotesque e IBM Plex Mono (Fontsource) |
| Calidad | ESLint 10, `@astrojs/check`, Playwright |

## Empezar

Requisitos: **Node.js ≥ 22.23.4** y npm.

```bash
npm install
npm run dev
```

El sitio queda en http://localhost:4321.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila el sitio a `dist/` |
| `npm run preview` | Sirve `dist/` en local |
| `npm run lint` | Analiza el código con ESLint (`lint:fix` corrige lo automático) |
| `npm run check` | Diagnóstico de tipos y de archivos `.astro` |
| `npm run qa` | Pruebas de Playwright a 360, 768 y 1280 px, con reducir movimiento y 404 |
| `npm run og` | Regenera `public/og.png` desde el sitio compilado (ejecuta antes `npm run build`) |

Antes de subir cambios: `npm run lint && npm run check && npm run build`.

## Estructura

```
src/
├── assets/projects/      capturas .webp optimizadas con astro:assets
├── components/           Header, Hero, Experiencia, Proyectos,
│                         Tecnologias, Contacto, Footer
├── data/site.ts          todo el contenido y sus tipos
├── layouts/Layout.astro  head, SEO, fuentes, salto al contenido
├── pages/                index.astro, 404.astro, robots.txt.ts
├── scripts/reveal.ts     único script de cliente
└── styles/global.css     variables y estilos base
public/                   CV.pdf, og.png, favicon.svg
scripts/generate-og.mjs   captura el hero compilado para la imagen social
tests/visual.spec.ts      pruebas visuales y de movimiento
eslint.config.mjs         configuración de ESLint
```

## Pruebas

`npm run qa` abre el sitio compilado con Playwright, que usa el navegador instalado en el sistema (no descarga uno). Por defecto usa Microsoft Edge; en otros sistemas:

```bash
PW_CHANNEL=chrome npm run qa
```

En PowerShell: `$env:PW_CHANNEL="chrome"; npm run qa`. Las capturas de revisión quedan en `test-results/` (no se versiona).

## Publicación

```bash
npm run build
```

Sube `dist/` a cualquier hosting estático. La URL pública (canonical, Open Graph, sitemap y robots) se detecta sola en Vercel, Netlify y Cloudflare Pages. En otros proveedores define `SITE_URL`:

```bash
SITE_URL=https://tu-dominio.com npm run build
```

En PowerShell: `$env:SITE_URL="https://tu-dominio.com"; npm run build`. Sin variables, el build usa `http://localhost:4321`, válido para desarrollo pero no para publicar.

## Compatibilidad de las animaciones

Las animaciones de scroll usan `animation-timeline`, disponible en navegadores basados en Chromium; el soporte en otros motores varía. Se aplican con `@supports`: si faltan, el sitio sigue siendo completamente legible.

## Autor

**Rodolfo Andre Caballero Vilela** · Lima, Perú

[GitHub](https://github.com/Rodolfo-Andre) · [LinkedIn](https://www.linkedin.com/in/rodolfo-andre-caballero-vilela-82780a238/)
