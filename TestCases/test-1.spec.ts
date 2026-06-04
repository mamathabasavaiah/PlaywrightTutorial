import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...

  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill('writing tests');
  await page.getByRole('option', { name: 'Writing tests', exact: true }).getByRole('link').click();
});