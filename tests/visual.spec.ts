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
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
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

for (const viewport of viewports) {
  test(`sin desbordamiento horizontal a ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/', { waitUntil: 'networkidle' });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );

    expect(overflow).toBeLessThanOrEqual(0);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `test-results/${viewport.name}-hero.png` });
    await scrollThrough(page);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `test-results/${viewport.name}.png`, fullPage: true });
  });
}

test('las secciones se revelan al entrar en pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });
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
  await page.goto('/', { waitUntil: 'networkidle' });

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
  await page.goto('/', { waitUntil: 'networkidle' });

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
    await page.goto('/', { waitUntil: 'networkidle' });

    const heights = await page
      .locator('.card figure')
      .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));

    expect(heights).toHaveLength(9);
    for (const height of heights) expect(height).toBeLessThanOrEqual(max);
  }
});

test('Tecnologías: los puntos de nivel se rellenan con el scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });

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
  await page.goto('/', { waitUntil: 'networkidle' });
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
  await page.goto('/', { waitUntil: 'networkidle' });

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
  await page.goto('/', { waitUntil: 'networkidle' });

  await expect(page.locator('html')).not.toHaveClass(/js/);
  await expect(page.locator('#experiencia .lead strong').first()).toHaveCSS('color', 'rgb(76, 11, 206)');
  await page.screenshot({ path: 'test-results/reduced-motion.png', fullPage: true });

  await context.close();
});

test('la 404 responde y ofrece volver al inicio', async ({ page }) => {
  const response = await page.goto('/ruta-inexistente');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('Página no encontrada');
  await expect(page.getByRole('link', { name: 'Volver al inicio' })).toBeVisible();
});
