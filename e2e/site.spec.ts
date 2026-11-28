import AxeBuilder from '@axe-core/playwright';
import { Page, expect, test } from '@playwright/test';

/** Never let a test write to the production Firestore. */
test.beforeEach(async ({ page }) => {
  await page.route(/firestore\.googleapis\.com|firebase/, (route) => route.abort());
});

async function noHorizontalScroll(page: Page): Promise<void> {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

async function openMenuIfNeeded(page: Page): Promise<void> {
  const menu = page.getByRole('button', { name: /Menú|Menu/ });
  if (await menu.isVisible()) await menu.click();
}

test('the root redirects to the Spanish home page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('IA que funciona en producción');
  await noHorizontalScroll(page);
});

test('the language switch keeps the visitor on the same page', async ({ page }) => {
  await page.goto('/es/servicios/ai/rag-systems');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('RAG y sistemas de conocimiento');
  await openMenuIfNeeded(page);
  await page.getByRole('link', { name: /ver esta página en inglés/ }).click();
  await expect(page).toHaveURL(/\/en\/services\/ai\/rag-systems$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('RAG & Knowledge Systems');
});

test('pages declare their canonical URL and both languages', async ({ page }) => {
  await page.goto('/en/how-we-work');
  await expect(page).toHaveTitle('How we work · Certare');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://certare.web.app/en/how-we-work');
  await expect(page.locator('link[hreflang="es"]')).toHaveAttribute('href', 'https://certare.web.app/es/como-trabajamos');
});

test('the catalog filters by practice and searches', async ({ page }) => {
  await page.goto('/es/servicios');
  const results = page.locator('.results');
  await expect(results).toHaveText('60 servicios');

  await page.getByRole('button', { name: /^IA/ }).click();
  await expect(results).toHaveText('10 servicios');
  await expect(page).toHaveURL(/p=ai/);

  await page.getByRole('button', { name: /^Todas/ }).click();
  await page.getByLabel('Buscar servicios').fill('playwright');
  await expect(results).not.toHaveText('60 servicios');
  await expect(page.locator('cx-service-card').first()).toBeVisible();

  await page.getByLabel('Buscar servicios').fill('zzzz sin resultados');
  await expect(page.getByText('Ningún servicio coincide con tu búsqueda.')).toBeVisible();
  await page.getByRole('button', { name: 'Quitar filtros' }).click();
  await expect(results).toHaveText('60 servicios');
});

test('a service page leads to the contact form with that service selected', async ({ page }) => {
  await page.goto('/es/servicios/ai/llm-integration');
  await page.getByRole('link', { name: 'Pide una propuesta para este servicio' }).click();
  await expect(page).toHaveURL(/\/es\/contacto\?s=ai%2Fllm-integration$/);
  await page.getByLabel('Nombre').fill('Ana López');
  await page.getByLabel('Email de trabajo').fill('ana@example.com');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByText('Servicio seleccionado: Integración de LLM')).toBeVisible();
  await expect(page.getByLabel('¿Qué te interesa?')).toHaveValue('ai');
});

test('the contact form validates each step and shows a review before sending', async ({ page }) => {
  await page.goto('/en/contact');
  const next = page.getByRole('button', { name: 'Continue' });

  await next.click();
  await expect(page.getByText('Enter your name (2 to 100 characters).')).toBeVisible();
  await expect(page.getByLabel('Name')).toBeFocused();

  await page.getByLabel('Name').fill('Ana López');
  await page.getByLabel('Work email').fill('not-an-email');
  await next.click();
  await expect(page.getByText('Enter a valid email.')).toBeVisible();
  await page.getByLabel('Work email').fill('ana@example.com');
  await next.click();

  await page.getByLabel('Describe the project').fill('Too short');
  await next.click();
  await expect(page.getByText('Describe the project in at least 20 characters.')).toBeVisible();
  await page.getByLabel('Describe the project').fill('We want an assistant that answers from our internal manuals.');
  await page.getByLabel('When do you need it?').selectOption('1-3m');
  await next.click();

  await expect(page.getByText('ana@example.com')).toBeVisible();
  await expect(page.getByText('In 1 to 3 months')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('We need your consent to reply.')).toBeVisible();
});

test('unknown pages show the 404 page', async ({ page }) => {
  const response = await page.goto('/es/esta-pagina-no-existe');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('No encontramos esta página');
});

test('the mobile menu opens and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Only the mobile layout has a menu button');
  await page.goto('/es');
  const menu = page.getByRole('button', { name: 'Menú' });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Cómo trabajamos' }).click();
  await expect(page).toHaveURL(/\/es\/como-trabajamos$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

for (const path of ['/es', '/en/services', '/es/servicios/web/frontend-development', '/es/contacto', '/en/insights/evaluating-ai-systems', '/es/privacidad']) {
  test(`no accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await noHorizontalScroll(page);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });
}
