import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test.skip('User can log in successfully', async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   await page.goto('https://practice.expandtesting.com/login');
//   await loginPage.login('123', '123');
  
  //await expect(page).toHaveURL('https://example.com');


  await page.goto('https://practice.expandtesting.com/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('123');
    await page.getByRole('textbox', { name: 'Password' }).fill('123');
    await page.getByRole('button', { name: 'Login' }).click();
    
});

test('User cannot log in with invalid credentials', async ({ page }) => {
await page.goto('https://practice.expandtesting.com/login');
await page.getByRole('textbox', { name: 'Username' }).isVisible();

    await page.getByRole('textbox', { name: 'Username' }).fill('123');
    await page.getByRole('textbox', { name: 'Password' }).fill('123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Your password is invalid!')).toBeVisible();
});

test('User can log in with valid credentials', async ({ page }) => {
await page.goto('https://practice.expandtesting.com/login');
// await page.getByRole('textbox', { name: 'Username' }).isVisible();

    await page.getByRole('textbox', { name: 'Username' }).fill('practice');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();

    await page.goto('https://practice.expandtesting.com/inputs');
await page.getByRole('spinbutton', { name: 'Input: Number' }).fill('123');
await page.getByRole('textbox', { name: 'Input: Text' }).fill('abcd');
await page.getByRole('textbox', { name: 'Input: Password' }).fill('12123');
await page.getByRole('textbox', { name: 'Input: Date' }).fill('2026-06-02');

await page.getByRole('button', { name: 'Display Inputs' }).click();
await expect(page.locator('#output-number')).toContainText('123');
await expect(page.locator('#output-text')).toContainText('abcd');
await expect(page.locator('#output-password')).toContainText('12123');
await expect(page.locator('#output-date')).toContainText('2026-06-02');
});