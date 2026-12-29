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
    window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 56);
  }, id);
  await page.waitForTimeout(700);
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
      await expect(page.locator('.project-item.in')).toHaveCount(9);
      await expect(page.locator('.tech-group.in')).toHaveCount(3);
      await page.waitForTimeout(1200);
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
  await expect(page.locator('.rol')).toHaveText('Desarrollador de software');
  await expect(page.locator('.hero .acc a').first()).toHaveText('Ver experiencia');
  await expect(page.locator('.hero .acc a').nth(1)).toHaveText('Descargar CV');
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
  await expect(page.locator('.rol')).toHaveText('Software developer');
  await expect(page.locator('.hero .acc a').first()).toHaveText('View experience');
  await expect(page.locator('.hero .acc a').nth(1)).toHaveText('Download CV');
  await expect(page.locator('#experiencia h2')).toHaveText('Experience');
  await expect(page.locator('#proyectos h2')).toHaveText('Projects');
  await expect(page.locator('#tecnologias h2')).toHaveText('Technologies');
  await expect(page.locator('#contacto h2')).toHaveText('Contact');
  await expect(page.locator('.lead')).toContainText('3 years building web applications');
  await expect(page.locator('.timeline')).toHaveAttribute('aria-label', 'Professional experience');
  await expect(page.locator('.tipo').first()).toContainText('Full-stack');
  await expect(page.locator('.project-item h3').nth(3)).toHaveText('Orders Mobile');
  await expect(page.locator('.card img').nth(3)).toHaveAttribute('alt', 'Screenshot of Orders Mobile');
  await expect(page.locator('.card img').nth(8)).toHaveAttribute('alt', 'Screenshot of Authentication with Supabase');
  await expect(page.locator('.tech-group h3').nth(2)).toHaveText('Data');
  await expect(page.locator('.n').first()).toHaveAttribute('aria-label', 'Advanced level');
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

test('en móvil la barra de progreso no tapa el borde inferior del encabezado', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForTimeout(300);

  const geometry = await page.evaluate(() => {
    const header = document.querySelector('header')!;
    const headerRect = header.getBoundingClientRect();
    const progRect = document.querySelector('.prog')!.getBoundingClientRect();
    const root = getComputedStyle(document.documentElement);
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const declaredHeader = parseFloat(root.getPropertyValue('--header-h')) * rootFontSize;
    return {
      headerHeight: headerRect.height,
      declaredHeader,
      headerBottom: headerRect.bottom,
      border: parseFloat(getComputedStyle(header).borderBottomWidth),
      progBottom: progRect.bottom,
      progHeight: progRect.height,
    };
  });

  expect(Math.abs(geometry.headerHeight - geometry.declaredHeader)).toBeLessThanOrEqual(2);
  expect(geometry.progHeight).toBe(3);
  // El borde ocupa la última franja del encabezado; la barra termina por encima.
  expect(geometry.progBottom).toBeLessThanOrEqual(geometry.headerBottom - geometry.border + 0.01);
  await expect(page.locator('footer')).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-360-contacto.png' });
});

test('la versión en inglés conserva los datos profesionales y las secciones', async ({ page }) => {
  await page.goto('/eng/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText(/Rodolfo Andre\s*Caballero Vilela/);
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
  await expect(page.locator('.mail')).toHaveAttribute('href', 'mailto:racaballerov@outlook.com');
  await expect(page.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+51924022741');
  await expect(page.locator('.hero .btn.o')).toHaveAttribute('href', '/CV.pdf');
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
  await expect(page.locator('.mail')).toHaveClass(/in/);
  await page.screenshot({ path: 'test-results/contacto.png' });
});

test('la introducción de Experiencia resalta las palabras clave al avanzar', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).toHaveClass(/js/);
  await expect(page.locator('#frase')).toHaveCount(0);

  const keywordColors = () =>
    page.locator('#experiencia .lead strong').evaluateAll((items) =>
      items.map((item) => getComputedStyle(item).color),
    );

  const leadTop = await page
    .locator('#experiencia .lead')
    .evaluate((element) => element.getBoundingClientRect().top + window.scrollY);

  // Entrando por el borde inferior: sin resaltar (color de tinta).
  await page.evaluate((top) => window.scrollTo(0, top - 900 * 0.9), leadTop);
  await page.waitForTimeout(500);
  const entering = await keywordColors();
  expect(new Set(entering)).toEqual(new Set(['rgb(28, 34, 54)']));

  // Ya en la mitad superior: cada clave toma su color.
  await page.evaluate((top) => window.scrollTo(0, top - 900 * 0.3), leadTop);
  await page.waitForTimeout(500);
  const reached = await keywordColors();
  expect(reached).not.toContain('rgb(28, 34, 54)');
  expect(new Set(reached).size).toBeGreaterThan(1);
  await page.screenshot({ path: 'test-results/lead.png' });
});

test('la línea de tiempo se dibuja y sus puntos se rellenan con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const timelineBottom = await page
    .locator('.timeline')
    .evaluate((element) => element.getBoundingClientRect().bottom + window.scrollY);

  await page.evaluate((bottom) => window.scrollTo(0, bottom - 900 * 0.5), timelineBottom);
  await page.waitForTimeout(500);

  const line = await page.locator('.timeline').evaluate((element) => getComputedStyle(element, '::before').transform);
  expect(line).toBe('matrix(1, 0, 0, 1, 0, 0)');

  const dots = await page
    .locator('.timeline-item')
    .evaluateAll((items) => items.map((item) => getComputedStyle(item, '::before').backgroundColor));
  expect(new Set(dots)).toEqual(new Set(['rgb(76, 11, 206)']));
});

test('las capturas de proyectos mantienen un marco compacto', async ({ page }) => {
  for (const { width, max } of [
    { width: 1280, max: 190 },
    { width: 390, max: 200 },
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/esp/', { waitUntil: 'networkidle' });

    const heights = await page
      .locator('.card figure')
      .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));

    expect(heights).toHaveLength(9);
    for (const height of heights) expect(height).toBeLessThanOrEqual(max);
  }
});

test('Tecnologías: los puntos de nivel se rellenan con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const dot = page.locator('.tech-group .n i.on').first();
  const top = await dot.evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  const background = () => dot.evaluate((element) => getComputedStyle(element).backgroundColor);

  await page.evaluate((y) => window.scrollTo(0, y - 900 * 0.97), top);
  await page.waitForTimeout(400);
  expect(await background()).toBe('rgba(0, 0, 0, 0)');

  await page.evaluate((y) => window.scrollTo(0, y - 900 * 0.3), top);
  await page.waitForTimeout(400);
  expect(await background()).not.toBe('rgba(0, 0, 0, 0)');
});

test('Hero: las líneas del nombre se separan al hacer scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const translateOf = (index: number) =>
    page.locator('h1 .l span').nth(index).evaluate((element) => getComputedStyle(element).translate);

  expect(parseFloat(await translateOf(0)) || 0).toBe(0);

  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForTimeout(400);
  expect(parseFloat(await translateOf(0))).toBeLessThan(0);
  expect(parseFloat(await translateOf(1))).toBeGreaterThan(0);
});

test('Contacto: el subrayado del correo se dibuja con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  const size = () => page.locator('.mail').evaluate((element) => parseFloat(getComputedStyle(element).backgroundSize));
  const top = await page.locator('.mail').evaluate((element) => element.getBoundingClientRect().top + window.scrollY);

  await page.evaluate((y) => window.scrollTo(0, y - 900 * 0.98), top);
  await page.waitForTimeout(400);
  expect(await size()).toBeLessThan(5);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(400);
  expect(await size()).toBeGreaterThanOrEqual(99);
});

test('con reducir movimiento todo queda estático', async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/esp/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).not.toHaveClass(/js/);
  await expect(page.locator('#experiencia .lead strong').first()).toHaveCSS('color', 'rgb(76, 11, 206)');
  await page.screenshot({ path: 'test-results/reduced-motion.png', fullPage: true });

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
  await expect(panel.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/esp/');
  await expect(panel.locator('header nav')).toContainText('Proyectos');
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
