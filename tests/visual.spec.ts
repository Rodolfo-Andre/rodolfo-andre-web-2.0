import { mkdir } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

test.beforeAll(async () => {
  await mkdir('test-results', { recursive: true });
});

const viewports = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 900 },
];

const INK = 'rgb(11, 14, 20)';
const COBALTO_TEXTO = 'rgb(45, 59, 196)';
const CORAL_TEXTO = 'rgb(191, 62, 34)';
const INDIGO = 'rgb(26, 35, 128)';

async function scrollToY(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await page.waitForTimeout(450);
}

async function topOf(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.75;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      // `instant` evita que scroll-behavior: smooth deje el recorrido a medias.
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 160));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((resolve) => setTimeout(resolve, 300));
  });
}

async function scrollToSection(page: Page, id: string) {
  await page.evaluate((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' });
  }, id);
  await page.waitForTimeout(800);
}

function scaleY(matrix: string) {
  const match = matrix.match(/matrix\(([^)]+)\)/);
  if (!match) return 1;
  return Number(match[1].split(',')[3]);
}

for (const locale of ['esp', 'eng'] as const) {
  for (const viewport of viewports) {
    test(`sin desbordamiento horizontal a ${viewport.width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(`/${locale}/`, { waitUntil: 'networkidle' });

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );

      expect(overflow).toBeLessThanOrEqual(0);
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `test-results/${viewport.name}-${locale}-hero.png` });
      await scrollThrough(page);
      await expect(page.locator('.timeline-item.in')).toHaveCount(3);
      await expect(page.locator('.tech-group.in')).toHaveCount(3);
      await expect(page.locator('.contact-mail.in')).toHaveCount(1);
      await expect(page.locator('.project-item.in').first()).toHaveClass(/in/);
      await page.waitForTimeout(600);
      await page.screenshot({ path: `test-results/${viewport.name}-${locale}.png`, fullPage: true });
    });
  }
}

test('la raíz redirige a la versión en español', async ({ page }) => {
  const response = await page.request.get('/');
  const html = await response.text();
  expect(html).toContain('http-equiv="refresh"');
  expect(html).toContain('url=/esp/');

  await page.goto('/');
  await expect(page).toHaveURL(/\/esp\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('#experiencia h2')).toHaveText('Experiencia');
});

test('el selector cambia entre español e inglés en rutas localizadas', async ({ page }) => {
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  const html = page.locator('html');
  const selector = page.locator('details.language');
  const summary = selector.locator('summary');

  await expect(html).toHaveAttribute('lang', 'es');
  await expect(page).toHaveTitle(/Desarrollador de software/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Portafolio/);
  await expect(page.locator('h1')).toContainText('Rodolfo Andre');
  await expect(page.locator('h1')).toContainText('Caballero Vilela');
  await expect(page.locator('.hero-kicker')).toContainText('Desarrollador full stack · Lima, Perú');
  await expect(page.locator('.hero-lead')).toHaveText(
    'Desarrollo y mantengo aplicaciones web completas: interfaces claras, APIs sólidas y bases de datos eficientes.',
  );
  await expect(page.locator('.projects-lead')).toHaveText(
    'Nueve proyectos personales y académicos: desde el modelo de datos y la API hasta la interfaz web y móvil.',
  );
  await expect(page.locator('.rail-hint--scroll')).toContainText('Sigue bajando para recorrer el portafolio');
  await expect(page.locator('.tech-lead')).toHaveText(
    'Tecnologías con las que he desarrollado aplicaciones completas.',
  );
  await expect(page.locator('.contact-lead')).toHaveText(
    'Abierto a oportunidades laborales y proyectos desafiantes. Escríbeme.',
  );
  await expect(page.locator('.foot-note')).toHaveText('Diseñado y construido con Astro');
  await expect(page.locator('.hero .acc a').first()).toHaveText('Ver experiencia');
  await expect(page.locator('.hero .acc a').nth(1)).toHaveText('Descargar CV');
  await expect(page.locator('.hero .acc a[download]')).toHaveAttribute('href', '/CV.pdf');
  await expect(page.locator('.ct a[download]')).toHaveAttribute('href', '/CV.pdf');
  await expect(page.locator('header nav a')).toHaveText(['Experiencia', 'Proyectos', 'Stack', 'Contacto']);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/esp\/$/);
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(3);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', /\/esp\/$/);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/eng\/$/);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    /\/esp\/$/,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /\/esp\/$/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_PE');
  await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute('content', 'en_US');
  await expect(summary).toContainText('ESP');
  await expect(summary).toHaveAttribute('aria-label', 'Idioma: Español (ESP). Cambiar idioma');

  await summary.click();
  await expect(selector).toHaveJSProperty('open', true);
  await expect(selector.getByRole('link', { name: /Español/ })).toHaveAttribute('aria-current', 'page');
  const englishLink = selector.getByRole('link', { name: /Inglés/ });
  await expect(englishLink).toHaveAttribute('href', '/eng/');
  await expect(englishLink).toHaveAttribute('hreflang', 'en');
  await expect(englishLink).toContainText('ENG');
  await englishLink.click();

  await expect(page).toHaveURL(/\/eng\/$/);
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/Software developer/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Portfolio/);
  await expect(page.locator('.hero-kicker')).toContainText('Full stack developer · Lima, Peru');
  await expect(page.locator('.hero .acc a').first()).toHaveText('View experience');
  await expect(page.locator('.hero .acc a').nth(1)).toHaveText('Download CV');
  await expect(page.locator('.hero .acc a[download]')).toHaveAttribute('href', '/CV_EN.pdf');
  await expect(page.locator('.ct a[download]')).toHaveAttribute('href', '/CV_EN.pdf');
  await expect(page.locator('header nav a')).toHaveText(['Experience', 'Projects', 'Stack', 'Contact']);
  await expect(page.locator('#experiencia h2')).toHaveText('Experience');
  await expect(page.locator('#proyectos h2')).toHaveText('Projects');
  await expect(page.locator('#tecnologias h2')).toHaveText('Stack');
  await expect(page.locator('#contacto h2')).toHaveText('Contact');
  await expect(page.locator('.lead')).toContainText('3 years building web applications');
  await expect(page.locator('.timeline')).toHaveAttribute('aria-label', 'Professional experience');
  await expect(page.locator('.tipo').first()).toContainText('Full-stack');
  await expect(page.locator('.project-item h3').nth(3)).toHaveText('Orders Mobile');
  await expect(page.locator('.card img').nth(3)).toHaveAttribute('alt', 'Screenshot of Orders Mobile');
  await expect(page.locator('.card img').nth(8)).toHaveAttribute(
    'alt',
    'Screenshot of Authentication with Supabase',
  );
  await expect(page.locator('.tech-group h3').nth(2)).toHaveText('Data');
  await expect(page.locator('.n').first()).toHaveAttribute('aria-label', 'Advanced level');
  await expect(page.locator('.hero-lead')).toHaveText(
    'I develop and maintain complete web applications: clear interfaces, solid APIs and efficient databases.',
  );
  await expect(page.locator('.projects-lead')).toHaveText(
    'Nine personal and academic projects: from the data model and the API to the web and mobile interface.',
  );
  await expect(page.locator('.rail-hint--scroll')).toContainText('Keep scrolling to browse the portfolio');
  await expect(page.locator('.tech-lead')).toHaveText(
    'Technologies I have used to build complete applications.',
  );
  await expect(page.locator('.contact-lead')).toHaveText(
    'Open to job opportunities and challenging projects. Write to me.',
  );
  await expect(page.locator('.foot-note')).toHaveText('Designed and built with Astro');
  await expect(page.locator('.foot .top')).toContainText('Back to top');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/eng\/$/);
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(3);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', /\/esp\/$/);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/eng\/$/);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /\/eng\/$/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
  await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute('content', 'es_PE');
  await expect(summary).toContainText('ENG');
  await expect(summary).toHaveAttribute('aria-label', 'Language: English (ENG). Change language');

  await summary.click();
  await expect(selector).toHaveJSProperty('open', true);
  await expect(selector.getByRole('link', { name: /English/ })).toHaveAttribute('aria-current', 'page');
  const spanishLink = selector.getByRole('link', { name: /Spanish/ });
  await expect(spanishLink).toHaveAttribute('href', '/esp/');
  await expect(spanishLink).toContainText('ESP');
  await spanishLink.click();

  await expect(page).toHaveURL(/\/esp\/$/);
  await expect(html).toHaveAttribute('lang', 'es');
  await expect(page.locator('#proyectos h2')).toHaveText('Proyectos');
});

test('el selector de idioma se abre con teclado', async ({ page }) => {
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  const selector = page.locator('details.language');
  const summary = selector.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(selector).toHaveJSProperty('open', true);
  await expect(selector.getByRole('link', { name: /Inglés/ })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(selector).toHaveJSProperty('open', false);
});

test('el selector de idioma cabe y se usa a 360 px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  const selector = page.locator('details.language');
  const summary = selector.locator('summary');
  const summaryBox = await summary.boundingBox();
  expect(summaryBox).not.toBeNull();
  expect(summaryBox!.y).toBeGreaterThanOrEqual(4);
  await summary.click();

  const menu = selector.locator('.menu');
  await expect(menu).toBeVisible();
  const box = await menu.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  await page.screenshot({ path: 'test-results/mobile-360-menu.png' });

  const englishLink = selector.getByRole('link', { name: /Inglés/ });
  await expect(englishLink).toBeVisible();
  const linkBox = await englishLink.boundingBox();
  expect(linkBox!.height).toBeGreaterThanOrEqual(44);
  await englishLink.click();
  await expect(page).toHaveURL(/\/eng\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('la barra de progreso vive dentro del encabezado y avanza con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForTimeout(500);

  const geometry = await page.evaluate(() => {
    const header = document.querySelector('.site-header')!;
    const headerRect = header.getBoundingClientRect();
    const prog = document.querySelector('.prog')!;
    const progRect = prog.getBoundingClientRect();
    const root = getComputedStyle(document.documentElement);
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const declaredHeader = parseFloat(root.getPropertyValue('--header-h')) * rootFontSize;
    const matrix = getComputedStyle(prog).transform.match(/matrix\(([^)]+)\)/);
    return {
      headerHeight: headerRect.height,
      declaredHeader,
      headerBottom: headerRect.bottom,
      border: parseFloat(getComputedStyle(header).borderBottomWidth),
      progBottom: progRect.bottom,
      progHeight: progRect.height,
      scale: matrix ? Number(matrix[1].split(',')[0]) : 1,
    };
  });

  expect(Math.abs(geometry.headerHeight - geometry.declaredHeader)).toBeLessThanOrEqual(2);
  expect(geometry.headerHeight).toBe(104);
  expect(geometry.progHeight).toBe(3);
  // La barra queda dentro del área interior del encabezado, sobre el borde.
  expect(geometry.progBottom).toBeLessThanOrEqual(geometry.headerBottom - geometry.border + 0.01);
  expect(geometry.scale).toBeGreaterThan(0.9);
  await expect(page.locator('footer')).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-360-contacto.png' });
});

test('la versión en inglés conserva los datos profesionales y las secciones', async ({ page }) => {
  await page.goto('/eng/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText(/Rodolfo Andre\s*Caballero Vilela/);
  await expect(page.locator('.hero .stats')).toContainText('years of experience');
  await expect(page.locator('.timeline-item')).toHaveCount(3);
  await expect(page.locator('.timeline-item').first()).toContainText('Full Stack Developer');
  await expect(page.locator('.timeline-item').first()).toContainText('Jan 2025 — Nov 2026');
  await expect(page.locator('.formacion li')).toHaveCount(3);
  await expect(page.locator('.formacion')).toContainText('Systems Engineering');
  await expect(page.locator('.formacion')).toContainText('In progress');
  await expect(page.locator('.project-item')).toHaveCount(9);
  await expect(page.locator('.project-item').first()).toContainText(
    'Web application built with Java, Spring Boot and the MVC pattern',
  );
  await expect(page.locator('.tech-group')).toHaveCount(3);
  await expect(page.locator('.tech-group').nth(2)).toContainText('Data');
  await expect(page.locator('.tambien')).toContainText('Also used');
  await expect(page.locator('.ley')).toContainText('Level: 1 dot basic');
  await expect(page.locator('.mail')).toHaveAttribute('href', 'mailto:racaballerov@outlook.com');
  await expect(page.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+51924022741');
  await expect(page.locator('.hero .acc a[download]')).toHaveAttribute('href', '/CV_EN.pdf');
  await expect(page.locator('.copy')).toHaveText('Copy email');
  await expect(page.locator('.project-item a')).toHaveCount(9);
  for (const link of await page.locator('.project-item a').all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('el sitemap incluye ambos idiomas con enlaces alternos', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  expect(index.ok()).toBe(true);
  expect(await index.text()).toContain('/sitemap-0.xml');

  const sitemapResponse = await request.get('/sitemap-0.xml');
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  expect(locs.sort()).toEqual(['/eng/', '/esp/']);
  expect(sitemap).toContain('hreflang="es"');
  expect(sitemap).toContain('hreflang="en"');
});

test('los datos estructurados identifican el perfil y el sitio', async ({ page }) => {
  for (const locale of ['esp', 'eng'] as const) {
    await page.goto(`/${locale}/`, { waitUntil: 'domcontentloaded' });
    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .evaluate((node) => JSON.parse(node.textContent ?? '{}'));
    const graph = jsonLd['@graph'] as Array<Record<string, unknown>>;
    const person = graph.find((item) => item['@type'] === 'Person');
    const profilePage = graph.find((item) => item['@type'] === 'ProfilePage');

    expect(person?.name).toBe('Rodolfo Andre Caballero Vilela');
    expect(person?.alternateName).toBe('Rodolfo Caballero');
    expect(person?.jobTitle).toBe(locale === 'esp' ? 'Desarrollador de software' : 'Software developer');
    expect(person?.sameAs).toEqual([
      'https://github.com/Rodolfo-Andre',
      'https://www.linkedin.com/in/rodolfo-andre-caballero-vilela-82780a238/',
    ]);
    expect(String(profilePage?.url)).toMatch(new RegExp(`/${locale}/$`));
    expect(profilePage?.inLanguage).toBe(locale === 'esp' ? 'es' : 'en');
  }
});

test('las secciones se revelan al entrar en pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'test-results/hero.png' });

  await scrollToSection(page, 'experiencia');
  await expect(page.locator('.timeline-item').first()).toHaveCSS('opacity', '1');
  await page.screenshot({ path: 'test-results/experiencia.png' });

  await scrollToSection(page, 'proyectos');
  await expect(page.locator('.project-item').first()).toHaveClass(/in/);
  await page.screenshot({ path: 'test-results/proyectos.png' });

  await scrollToSection(page, 'tecnologias');
  await expect(page.locator('.tech-group').first()).toHaveClass(/in/);
  await page.screenshot({ path: 'test-results/tecnologias.png' });

  await scrollToSection(page, 'contacto');
  await expect(page.locator('.contact-mail')).toHaveClass(/in/);
  await page.screenshot({ path: 'test-results/contacto.png' });
});

test('la introducción de Experiencia resalta las palabras clave al avanzar', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).toHaveClass(/js/);

  const keywordColors = () =>
    page.locator('#experiencia .lead strong').evaluateAll((items) =>
      items.map((item) => getComputedStyle(item).color),
    );

  const leadTop = await topOf(page, '#experiencia .lead');

  // Entrando por el borde inferior: sin resaltar (color de tinta).
  await scrollToY(page, leadTop - 900 * 0.95);
  const entering = await keywordColors();
  expect(new Set(entering)).toEqual(new Set([INK]));

  // Ya en la mitad superior: cada clave toma su color y su marca.
  await scrollToY(page, leadTop - 900 * 0.4);
  const reached = await keywordColors();
  expect(new Set(reached)).toEqual(new Set([COBALTO_TEXTO, CORAL_TEXTO, INDIGO]));
  await page.screenshot({ path: 'test-results/lead.png' });
});

test('la línea de tiempo se dibuja y sus puntos se rellenan con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const timelineTop = await topOf(page, '.timeline');
  const timelineBottom = await page
    .locator('.timeline')
    .evaluate((element) => element.getBoundingClientRect().bottom + window.scrollY);

  const lineScale = () =>
    page.locator('.timeline').evaluate((element) => getComputedStyle(element, '::after').transform);
  const dot = () =>
    page.locator('.timeline-item').first().evaluate((item) => ({
      scale: getComputedStyle(item, '::after').transform,
      background: getComputedStyle(item, '::after').backgroundColor,
    }));

  await scrollToY(page, timelineTop - 900 * 0.95);
  expect(scaleY(await lineScale())).toBeLessThan(0.05);
  expect(scaleY((await dot()).scale)).toBeLessThan(0.05);

  // El primer puesto entra en pantalla y se revela.
  await scrollToY(page, timelineTop - 900 * 0.5);
  await expect(page.locator('.timeline-item').first()).toHaveClass(/in/);
  await expect(page.locator('.timeline-item').first()).toHaveCSS('opacity', '1');

  // Cuando el primer punto se rellena, la línea ya llega hasta su centro.
  const alignment = await page.evaluate(() => {
    const timeline = document.querySelector<HTMLElement>('.timeline')!;
    const item = timeline.querySelector<HTMLElement>('.timeline-item')!;
    const line = getComputedStyle(timeline, '::before');
    const point = getComputedStyle(item, '::after');
    const rect = timeline.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const lineTop = parseFloat(line.top);
    const lineBottom = parseFloat(line.bottom);
    const pointTop = parseFloat(point.top);
    const pointHeight = parseFloat(point.height);
    return {
      top,
      lineTop,
      lineHeight: timeline.offsetHeight - lineTop - lineBottom,
      pointCenter: top + item.offsetTop + pointTop + pointHeight / 2,
    };
  });
  await scrollToY(page, alignment.pointCenter - 900 * 0.55);
  const reached = scaleY(await lineScale());
  const atPoint = await dot();
  expect(scaleY(atPoint.scale)).toBeGreaterThan(0.95);
  const paintedEnd = alignment.top + alignment.lineTop + reached * alignment.lineHeight;
  expect(paintedEnd).toBeGreaterThanOrEqual(alignment.pointCenter - 6);

  await scrollToY(page, timelineBottom - 900 * 0.2);
  expect(scaleY(await lineScale())).toBeGreaterThan(0.99);
  const filled = await dot();
  expect(scaleY(filled.scale)).toBeGreaterThan(0.99);
  expect(filled.background).toBe(COBALTO_TEXTO);
});

test('las capturas de proyectos mantienen un marco 2:1 compacto', async ({ page }) => {
  for (const { width, max } of [
    { width: 1280, max: 220 },
    { width: 390, max: 200 },
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/esp/', { waitUntil: 'networkidle' });

    const boxes = await page
      .locator('.card figure')
      .evaluateAll((items) =>
        items.map((item) => {
          const rect = item.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        }),
      );

    expect(boxes).toHaveLength(9);
    for (const box of boxes) {
      expect(box.height).toBeLessThanOrEqual(max);
      expect(box.width / box.height).toBeGreaterThan(1.95);
      expect(box.width / box.height).toBeLessThan(2.05);
    }
  }
});

test('Stack: los puntos de nivel se llenan en cascada con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const dot = page.locator('.tech-group .n i.on').first();
  const dotTop = await topOf(page, '.tech-group .n i.on');
  const state = () =>
    dot.evaluate((element) => ({
      opacity: Number(getComputedStyle(element).opacity),
      transform: getComputedStyle(element).transform,
      background: getComputedStyle(element).backgroundColor,
    }));

  await scrollToY(page, dotTop - 900 * 0.97);
  const entering = await state();
  expect(entering.opacity).toBeLessThan(0.3);
  expect(scaleY(entering.transform)).toBeLessThan(0.3);

  await scrollToY(page, dotTop - 900 * 0.3);
  const filled = await state();
  expect(filled.opacity).toBeGreaterThan(0.99);
  expect(scaleY(filled.transform)).toBeGreaterThan(0.99);
  expect(filled.background).toBe('rgb(124, 140, 255)');
});

test('Hero: las líneas del nombre se separan al hacer scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const translateOf = (index: number) =>
    page
      .locator('h1 .line-in')
      .nth(index)
      .evaluate((element) => parseFloat(getComputedStyle(element).translate) || 0);

  expect(await translateOf(0)).toBe(0);
  expect(await translateOf(1)).toBe(0);

  await scrollToY(page, 500);
  expect(await translateOf(0)).toBeLessThan(-10);
  expect(await translateOf(1)).toBeGreaterThan(10);
});

test('Hero: las tecnologías orbitan alrededor del núcleo sin inclinar la etiqueta', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);

  const read = () =>
    page.locator('.core .orbit').evaluateAll((orbits) =>
      orbits.map((orbit) => {
        const chip = orbit.querySelector<HTMLElement>('.chip')!;
        const box = chip.getBoundingClientRect();
        return {
          orbitRotate: parseFloat(getComputedStyle(orbit).rotate),
          chipRotate: parseFloat(getComputedStyle(chip).rotate),
          left: box.left,
          right: box.right,
        };
      }),
    );

  const before = await read();
  expect(before).toHaveLength(4);
  for (const item of before) {
    const sum = (((item.orbitRotate + item.chipRotate) % 360) + 360) % 360;
    expect(Math.min(sum, 360 - sum)).toBeLessThan(0.5);
    expect(item.left).toBeGreaterThanOrEqual(0);
    expect(item.right).toBeLessThanOrEqual(1280);
  }

  await page.waitForTimeout(700);
  const after = await read();
  expect(after[0].orbitRotate).not.toBeCloseTo(before[0].orbitRotate, 1);
});

test('Proyectos: en escritorio el riel se fija y recorre las nueve tarjetas', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const metrics = await page.evaluate(() => {
    const section = document.getElementById('proyectos')!;
    return {
      top: section.getBoundingClientRect().top + window.scrollY,
      height: section.offsetHeight,
    };
  });
  expect(metrics.height).toBeGreaterThan(3000);

  const pinTop = () => page.locator('.projects-pin').evaluate((el) => el.getBoundingClientRect().top);
  const railShift = () =>
    page.evaluate(() => {
      const match = getComputedStyle(document.querySelector('.rail')!).transform.match(/matrix\(([^)]+)\)/);
      return match ? Number(match[1].split(',')[4]) : 0;
    });
  const card = (index: number) =>
    page.locator('.project-item').nth(index).evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { left: rect.left, right: rect.right };
    });

  // Antes de llegar: el pin aún no se fija y el riel está en su origen.
  await scrollToY(page, metrics.top - 300);
  expect(await pinTop()).toBeGreaterThan(200);
  expect(await railShift()).toBe(0);

  // Al fijarse: la primera tarjeta está completa y el pin bajo el encabezado.
  await scrollToY(page, metrics.top - 72);
  expect(await pinTop()).toBeLessThanOrEqual(74);
  expect(await pinTop()).toBeGreaterThanOrEqual(70);
  const first = await card(0);
  expect(first.left).toBeGreaterThanOrEqual(0);
  expect(first.left).toBeLessThanOrEqual(60);

  // A mitad del recorrido el riel ya se desplazó y las tarjetas siguen fijas.
  await scrollToY(page, metrics.top + (metrics.height - 900) / 2);
  expect(await railShift()).toBeLessThan(-1000);
  expect(await pinTop()).toBeLessThanOrEqual(74);

  // Al final: la última tarjeta queda completa con su margen derecho.
  await scrollToY(page, metrics.top + metrics.height - 900);
  const last = await card(8);
  expect(last.right).toBeLessThanOrEqual(1280);
  expect(last.right).toBeGreaterThanOrEqual(1200);
  expect(last.left).toBeGreaterThanOrEqual(0);
  expect((await card(0)).left).toBeLessThan(-1000);
  await page.screenshot({ path: 'test-results/proyectos-rail-final.png' });

  // Después de la sección, el pin se suelta.
  await scrollToY(page, metrics.top + metrics.height - 900 + 250);
  expect(await pinTop()).toBeLessThan(0);
});

test('Proyectos: en móvil el archivo se desliza en horizontal y revela cada tarjeta', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await scrollToY(page, (await topOf(page, '#proyectos')) - 104);
  const rail = page.locator('.rail-viewport');
  const sizes = await rail.evaluate((el) => ({
    scrollWidth: el.scrollWidth,
    clientWidth: el.clientWidth,
    overflowX: getComputedStyle(el).overflowX,
    snap: getComputedStyle(el).scrollSnapType,
  }));
  expect(sizes.overflowX).toBe('auto');
  expect(sizes.snap).toContain('x');
  expect(sizes.scrollWidth).toBeGreaterThan(sizes.clientWidth * 3);
  expect(await page.locator('.projects-pin').evaluate((el) => getComputedStyle(el).position)).toBe('static');

  await rail.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: 'instant' }));
  await page.waitForTimeout(900);
  const last = page.locator('.project-item').last();
  await expect(last).toHaveClass(/in/);
  const box = await last.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  await page.screenshot({ path: 'test-results/mobile-360-proyectos-final.png' });
});

test('Proyectos: pulsar Código en una tarjeta avanzada abre su repositorio', async ({
  page,
  context,
}) => {
  await context.route('https://github.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<title>GitHub</title>' }),
  );
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const metrics = await page.evaluate(() => {
    const section = document.getElementById('proyectos')!;
    return {
      top: section.getBoundingClientRect().top + window.scrollY,
      height: section.offsetHeight,
    };
  });
  // Cerca del final la última tarjeta ya se ve, pero el riel aún puede
  // desplazarse si el foco del ratón intentara recolocarla.
  await scrollToY(page, metrics.top + metrics.height - 900 - 100);

  const link = page.locator('.project-item .card-link').last();
  const href = await link.getAttribute('href');
  const box = await link.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(1280);

  const popupPromise = page.waitForEvent('popup');
  await link.click();
  const popup = await popupPromise;
  await popup.waitForLoadState('domcontentloaded');
  expect(popup.url()).toBe(href);
  await popup.close();
});

test('Proyectos: el foco por teclado en el riel fijado mantiene la tarjeta visible', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  await scrollToY(page, await topOf(page, '#proyectos'));

  const lastLink = page.locator('.project-item .card-link').last();
  await lastLink.focus();
  await page.waitForTimeout(700);

  expect(await lastLink.evaluate((el) => el === document.activeElement)).toBe(true);
  const lastBox = await lastLink.boundingBox();
  expect(lastBox).not.toBeNull();
  expect(lastBox!.x).toBeGreaterThanOrEqual(0);
  expect(lastBox!.x + lastBox!.width).toBeLessThanOrEqual(1280);
  expect(lastBox!.y).toBeGreaterThanOrEqual(72);
  expect(lastBox!.y + lastBox!.height).toBeLessThanOrEqual(900);

  const firstLink = page.locator('.project-item .card-link').first();
  await firstLink.focus();
  await page.waitForTimeout(700);
  const firstBox = await firstLink.boundingBox();
  expect(firstBox).not.toBeNull();
  expect(firstBox!.x).toBeGreaterThanOrEqual(0);
  expect(firstBox!.x + firstBox!.width).toBeLessThanOrEqual(1280);
  expect(firstBox!.y).toBeGreaterThanOrEqual(72);
  expect(firstBox!.y + firstBox!.height).toBeLessThanOrEqual(900);
});

test('la navegación marca la sección visible con aria-current', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('[data-nav][aria-current]')).toHaveCount(0);
  for (const id of ['experiencia', 'proyectos', 'tecnologias', 'contacto']) {
    const top = await topOf(page, `#${id}`);
    await scrollToY(page, top + 300);
    const current = page.locator('[data-nav][aria-current="location"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute('data-nav', id);
  }

  for (const link of await page.locator('header nav a').all()) {
    await expect(link).toHaveAttribute('href', /\/esp\/#/);
  }
  const backToTop = page.locator('.foot .top');
  await expect(backToTop).toHaveAttribute('href', '#inicio');
  await expect(backToTop).toContainText('Volver arriba');
  await expect(page.locator('#inicio')).toHaveCount(1);
});

test('accesibilidad básica de la portada', async ({ page }) => {
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0b0e14');
  await expect(page.locator('a.skip')).toHaveAttribute('href', '#contenido');
  await expect(page.locator('header nav')).toHaveAttribute('aria-label', 'Principal');

  for (const image of await page.locator('main img').all()) {
    await expect(image).toHaveAttribute('alt', /\S/);
  }
  for (const link of await page.locator('a[target="_blank"]').all()) {
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }

  const copy = page.locator('.copy');
  await expect(copy).toBeVisible();
  await expect(copy).toHaveText('Copiar correo');
  expect((await copy.boundingBox())!.height).toBeGreaterThanOrEqual(44);

  const summary = page.locator('details.language summary');
  expect((await summary.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  for (const link of await page.locator('header nav a').all()) {
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
});

test('el botón de copiar correo copia la dirección y da feedback', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://127.0.0.1:4321' });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  await scrollToY(page, await topOf(page, '#contacto'));

  const button = page.locator('.copy');
  const label = page.locator('[data-copy-text]');
  await expect(button).toBeVisible();
  await button.click();

  await expect(button).toHaveAttribute('data-state', 'copied');
  await expect(label).toHaveText('Correo copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('racaballerov@outlook.com');
  await page.screenshot({ path: 'test-results/copy-email.png' });

  await page.waitForTimeout(2600);
  await expect(label).toHaveText('Copiar correo');
  await expect(button).not.toHaveAttribute('data-state', 'copied');
});

test('con reducir movimiento todo queda estático y visible', async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).not.toHaveClass(/js/);
  await expect(page.locator('#experiencia .lead strong').first()).toHaveCSS('color', COBALTO_TEXTO);

  const state = await page.evaluate(() => {
    const section = document.querySelector<HTMLElement>('.projects')!;
    const item = document.querySelector<HTMLElement>('.project-item')!;
    return {
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      prog: getComputedStyle(document.querySelector('.prog')!).display,
      pin: getComputedStyle(document.querySelector('.projects-pin')!).position,
      projectsHeight: section.offsetHeight,
      itemOpacity: getComputedStyle(item).opacity,
      techOpacity: getComputedStyle(document.querySelector('.tech-group .n i.on')!).opacity,
      orbitAnimation: getComputedStyle(document.querySelector('.orbit')!).animationName,
      orbitRotate: getComputedStyle(document.querySelector('.orbit')!).rotate,
      heroTranslate: getComputedStyle(document.querySelector('h1 .line-in')!).translate,
      copyVisible: !document.querySelector<HTMLButtonElement>('.copy')!.hidden,
    };
  });

  expect(state.scrollBehavior).toBe('auto');
  expect(state.prog).toBe('none');
  expect(state.pin).toBe('static');
  expect(state.projectsHeight).toBeLessThan(2500);
  expect(state.itemOpacity).toBe('1');
  expect(state.techOpacity).toBe('1');
  expect(state.orbitAnimation).toBe('none');
  expect(state.orbitRotate).toBe('40deg');
  expect(state.heroTranslate).toBe('none');
  expect(state.copyVisible).toBe(true);

  await page.screenshot({ path: 'test-results/reduced-motion.png', fullPage: true });
  await context.close();
});

test('sin JavaScript la portada conserva todo el contenido y el botón de copiar no aparece', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).not.toHaveClass(/js/);
  await expect(page.locator('.copy')).toBeHidden();
  await expect(page.locator('.timeline-item')).toHaveCount(3);
  await expect(page.locator('.project-item')).toHaveCount(9);
  await expect(page.locator('.tech-group')).toHaveCount(3);
  await expect(page.locator('.project-item').first()).toHaveCSS('opacity', '1');
  await expect(page.locator('.mail')).toHaveAttribute('href', 'mailto:racaballerov@outlook.com');
  await expect(page.locator('.contact-lead')).toHaveText(
    'Abierto a oportunidades laborales y proyectos desafiantes. Escríbeme.',
  );
  await context.close();
});

test('la 404 en español responde y ofrece volver al inicio', async ({ page }) => {
  const response = await page.goto('/ruta-inexistente');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page).toHaveTitle(/Página no encontrada/);
  const panel = page.locator('[data-locale-panel="es"]');
  await expect(panel).toBeVisible();
  await expect(page.locator('[data-locale-panel="en"]')).toBeHidden();
  await expect(panel.locator('h1')).toContainText('Página no encontrada');
  await expect(panel.locator('.nf-kicker')).toContainText('Error 404');
  await expect(panel.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/esp/');
  await expect(panel.locator('header nav')).toContainText('Proyectos');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
  ).toBeLessThanOrEqual(0);
});

test('la 404 bajo /eng/ se muestra en inglés', async ({ page }) => {
  const response = await page.goto('/eng/ruta-inexistente');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle('Page not found — Rodolfo Caballero');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'The page you are looking for does not exist or has moved.',
  );
  const panel = page.locator('[data-locale-panel="en"]');
  await expect(panel).toBeVisible();
  await expect(page.locator('[data-locale-panel="es"]')).toBeHidden();
  await expect(panel.locator('h1')).toHaveText('Page not found');
  await expect(panel.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/eng/');
  await expect(panel.locator('header nav')).toContainText('Projects');
  await expect(panel.locator('summary')).toContainText('ENG');
  const skip = page.locator('a.skip');
  await expect(skip).toHaveAttribute('href', '#contenido-en');
  await expect(skip).toHaveText('Skip to content');
  await page.screenshot({ path: 'test-results/404-eng.png', fullPage: true });
});

test('la 404 sin JavaScript conserva la versión en español', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const response = await page.goto('/eng/ruta-inexistente');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-locale-panel="es"]')).toBeVisible();
  await expect(page.locator('[data-locale-panel="en"]')).toBeHidden();
  await context.close();
});
