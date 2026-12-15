import { expect, type Page } from '@playwright/test';

export class InactivityPage {
  constructor(private readonly page: Page) {}

  async expectAbsent() {
    await expect(this.page.getByTestId('idle-dialog')).toHaveCount(0);
  }

  async expectWarning(seconds: number) {
    await expect(this.page.getByRole('alertdialog', { name: 'Ainda está aí?' })).toBeVisible();
    await expect(this.page.getByTestId('idle-countdown')).toHaveText(`${seconds} s`);
  }
}
