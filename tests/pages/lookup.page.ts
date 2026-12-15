import { expect, type Page } from '@playwright/test';

export class LookupPage {
  constructor(private readonly page: Page) {}

  async submit(term: string) {
    await this.page.getByLabel(/passaporte ou código/i).fill(term);
    await this.page.getByRole('button', { name: 'Buscar' }).click();
  }

  async submitEmpty() {
    await this.page.getByRole('button', { name: 'Buscar' }).click();
  }

  async expectRequired() {
    const field = this.page.getByLabel(/passaporte ou código/i);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect.poll(() => field.evaluate(element => (element as HTMLInputElement).validity.valueMissing)).toBe(true);
  }

  async expectNotFound() {
    await expect(this.page.getByText('Nenhuma reserva encontrada')).toBeVisible();
  }

  async expectReceipt(title: string, code?: string) {
    await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
    if (code) await expect(this.page.getByTestId('reservation-code')).toHaveText(code);
  }

  async expectCustomerAndRover(name: string, model: string) {
    await expect(this.page.getByTestId('receipt-customer-name')).toHaveText(name);
    await expect(this.page.getByTestId('receipt-rover-model')).toHaveText(model);
  }
}
