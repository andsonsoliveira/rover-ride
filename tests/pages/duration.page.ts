import { expect, type Page } from '@playwright/test';

export class DurationPage {
  constructor(private readonly page: Page) {}

  async expectDefaultOneDay() {
    await expect(this.page.getByRole('radio', { name: /^1 diária/ })).toBeChecked();
  }

  async restart() {
    await this.page.getByRole('link', { name: 'Recomeçar' }).click();
  }

  async expectLoaded(model: string) {
    await expect(this.page.getByRole('heading', { name: model })).toBeVisible();
  }

  async choose(days: number) {
    await this.page.getByTestId(`days-option-${days}`).locator('..').click();
  }

  async expectTotal(amount: string) {
    await expect(this.page.getByText(`USD ${amount}`, { exact: true }).last()).toBeVisible();
  }

  async continue() {
    await this.page.getByTestId('continue-link').click();
  }
}
