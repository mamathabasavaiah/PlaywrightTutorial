import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    //this.usernameInput = page.locator('#username');
   this.usernameInput=  page.getByRole('textbox', { name: 'Username' });
    this.passwordInput= page.getByRole('textbox', { name: 'Password' });
    this.loginButton= page.getByRole('button', { name: 'Login' });
    
  }

  async login(user: string, pass: string) {
    await this.usernameInput.await page.goto('https://playwright.dev/');
    await page.getByRole('link', { name: 'Get started' }).click();
    await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();
    await page.getByRole('searchbox', { name: 'Search' }).fill('wrinting tests');
    await page.getByRole('option', { name: 'Writing tests', exact: true }).getByRole('link').click();fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}