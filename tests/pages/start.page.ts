import { expect, type Page } from '@playwright/test';

export class StartPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async expectLanguage(language: string) {
    await expect(this.page.locator('html')).toHaveAttribute('lang', language);
  }

  async expectReady() {
    await expect(this.page.getByRole('heading', { name: 'A Lua é grande demais para ir a pé.' })).toBeVisible();
  }

  async startRental() {
    await this.page.getByTestId('start-rental-link').click();
  }

  async startLookup() {
    await this.page.getByTestId('start-lookup-link').click();
  }
}
