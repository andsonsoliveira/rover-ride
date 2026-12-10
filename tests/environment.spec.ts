import { test, expect } from '@playwright/test';

test('Etapa 0: Kiosk abre e carrega o catálogo inicial', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole('heading', { name: 'A Lua é grande demais para ir a pé.', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Consultar minha reserva' })).toBeVisible();
  await page.getByRole('link', { name: 'Quero alugar um Rover' }).click();
  await expect(page).toHaveURL(/\/rovers\/?$/);
  // O banco novo deve apresentar os dez rovers do catálogo inicial.
  await expect(page.getByTestId('rover-tile')).toHaveCount(10);
  await expect(page.locator('[data-testid="rover-tile"][data-available="true"]')).toHaveCount(10);
});
