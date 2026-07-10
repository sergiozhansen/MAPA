import { expect, test } from '@playwright/test';

test('anonymous visitor sees protected onboarding choices', async ({ page }) => {
  page.on('pageerror', (error) => console.log(`[browser:pageerror] ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') console.log(`[browser:console] ${message.text()}`);
  });
  page.on('requestfailed', (request) => console.log(`[browser:requestfailed] ${request.url()} ${request.failure()?.errorText}`));
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Mapa IA', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Área de Diagnóstico MAPA IA.*Bloqueada/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /Comenzar Registro/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /Ingresar Ahora/ })).toBeVisible();
});

test('health endpoint reports a valid service state', async ({ request }) => {
  const response = await request.get('/api/health');
  const body = await response.json();

  expect(response.ok()).toBeTruthy();
  expect(body.status).toBe('ok');
  expect(Number.isNaN(Date.parse(body.time))).toBeFalsy();
});
