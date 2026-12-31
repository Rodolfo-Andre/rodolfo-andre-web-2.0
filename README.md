<div align="center">

# Portafolio · Rodolfo Caballero

Sitio estático bilingüe en **Astro** (español en `/esp/` e inglés en `/eng/`). Sin frameworks de UI, con animaciones de scroll hechas en CSS y un único script de cliente.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)
![Playwright](https://img.shields.io/badge/QA-Playwright-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A5%2022.23.4-5FA04E?logo=nodedotjs&logoColor=white)

<img src=".github/assets/hero.webp" alt="Hero del portafolio con el nombre en tipografía grande y un núcleo orbital" width="860">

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
| Idiomas | Rutas estáticas `/esp/` y `/eng/`, diccionarios TypeScript tipados, selector nativo `<details>` |
| Calidad | ESLint 10, `@astrojs/check`, Playwright |

## Empezar

Requisitos: **Node.js ≥ 22.23.4** y npm.

```bash
npm install
npm run dev
```

El sitio queda en http://localhost:4321 y la raíz redirige a `/esp/`.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila el sitio a `dist/` |
| `npm run preview` | Sirve `dist/` en local |
| `npm run lint` | Analiza el código con ESLint (`lint:fix` corrige lo automático) |
| `npm run check` | Diagnóstico de tipos y de archivos `.astro` |
| `npm run qa` | Pruebas de Playwright a 360, 768 y 1280 px, en ambos idiomas, con selector, riel de Proyectos, clic en «Código», teclado, copiar correo, reducir movimiento, sin JavaScript y 404 |
| `npm run og` | Regenera `public/og.png` desde el sitio compilado (ejecuta antes `npm run build`) |

Antes de subir cambios: `npm run lint && npm run check && npm run build`.

## Estructura

```
src/
├── assets/projects/      capturas .webp optimizadas con astro:assets
├── components/           HomeHeader, HomeLanguageSelector, LocaleIcon, Hero,
│                         SignalStrip, Experience, Projects, Technologies,
│                         Contact, SiteFooter
├── data/site.ts          datos estructurales, locales y tipos
├── data/locales/         es.ts y en.ts: interfaz y contenido traducido
├── layouts/Layout.astro  head, SEO localizado, fuentes, salto al contenido
├── pages/                [lang]/index.astro, 404.astro (mismo diseño), robots.txt.ts
├── scripts/reveal.ts     único script de cliente
├── styles/global.css     reset, tipografía base y utilidades
└── styles/home.css       tokens y escenas de portada y 404 «Sistema en marcha»
public/                   CV.pdf, CV_EN.pdf, og.png, favicon.svg, _redirects
vercel.json               redirección permanente de / a /esp/
scripts/generate-og.mjs   captura el hero compilado para la imagen social
tests/visual.spec.ts      pruebas visuales, de idiomas, SEO y movimiento
eslint.config.mjs         configuración de ESLint
```

## Idiomas y rutas

- `/esp/` es la versión por defecto (español, `lang="es"`, `og:locale="es_PE"`).
- `/eng/` es la versión en inglés (`lang="en"`, `og:locale="en_US"`).
- `/` redirige permanentemente a `/esp/`. En Vercel lo resuelve `vercel.json` (308); en Netlify y Cloudflare Pages, `public/_redirects` (301). En un hosting sin configuración de redirecciones, `dist/index.html` aplica una redirección por meta refresh con `canonical` y `noindex`.
- El selector del encabezado usa `<details>`/`<summary>` (sin JavaScript), con banderas SVG en línea y nombres localizados: «Español / Inglés» en español y «Spanish / English» en inglés.
- Ambas páginas comparten la misma plantilla y la misma imagen Open Graph; cada idioma descarga su CV (`/CV.pdf` en español y `/CV_EN.pdf` en inglés). El texto editorial vive en `src/data/locales/es.ts`; su traducción, en `en.ts`. Fechas, empresas, proyectos, stack, niveles, enlaces y datos de contacto se definen una sola vez en `src/data/site.ts`.
- La **404** es un único `404.html` con ambos idiomas y el mismo lenguaje visual «Sistema en marcha»: muestra inglés si la ruta empieza por `/eng/` y español en el resto (también sin JavaScript). El idioma elegido actualiza `lang`, título, descripción, encabezado, contenido, enlace de vuelta y salto al contenido.
- Canonical, `hreflang` (`es`, `en` y `x-default` → `/esp/`), `og:locale` y el sitemap con enlaces alternos se generan en el build.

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

La redirección de la raíz viaja con el sitio: `vercel.json` para Vercel y `dist/_redirects` (copiado desde `public/_redirects`) para Netlify y Cloudflare Pages. Si el hosting no interpreta ninguno de los dos, mantiene la redirección por meta refresh de `dist/index.html`. Tras publicar, comprueba `/`, `/esp/`, `/eng/`, los `hreflang`, `sitemap-index.xml`, `robots.txt` y `og.png`.

## Compatibilidad de las animaciones

Las animaciones de scroll usan `animation-timeline`, disponible en navegadores basados en Chromium; el soporte en otros motores varía. Se aplican con `@supports`: si faltan, el sitio sigue siendo completamente legible.

## Autor

**Rodolfo Andre Caballero Vilela** · Lima, Perú

[GitHub](https://github.com/Rodolfo-Andre) · [LinkedIn](https://www.linkedin.com/in/rodolfo-andre-caballero-vilela-82780a238/)
