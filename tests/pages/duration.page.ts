import { expect, type Page } from '@playwright/test';

export class DurationPage {
  constructor(private readonly page: Page) {}

  async expectDefaultOneDay() {
    await expect(this.page.getByRole('radio', { name: /^1 diária/ })).toBeChecked();
  }

  async choose(days: number) {
    const radio = this.page.getByRole('radio', { name: new RegExp(`^${days} diária`) });
    await this.page.locator('label').filter({ has: radio }).getByText(String(days), { exact: true }).click();
    await expect(radio).toBeChecked();
  }

  async expectTotal(amount: string) {
    await expect(this.page.getByTestId('order-total')).toHaveText(`USD ${amount}`);
  }

  async continue() {
    await this.page.getByTestId('continue-link').click();
  }
}
