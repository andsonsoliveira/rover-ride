import { expect, type Page } from '@playwright/test';

export interface CustomerDetails {
  name: string;
  email: string;
  passport: string;
  birthDate: string;
}

export class ReservationPage {
  constructor(private readonly page: Page) {}

  async fillCustomer(customer: CustomerDetails) {
    await this.page.getByTestId('customer-name-input').fill(customer.name);
    await this.page.getByTestId('customer-email-input').fill(customer.email);
    await this.page.getByTestId('customer-passport-input').fill(customer.passport);
    await this.page.getByTestId('customer-birth-date-input').fill(customer.birthDate);
  }

  async fillName(name: string) {
    await this.page.getByTestId('customer-name-input').fill(name);
  }

  async fillPassport(passport: string) {
    await this.page.getByTestId('customer-passport-input').fill(passport);
  }

  async fillEmail(email: string) {
    await this.page.getByTestId('customer-email-input').fill(email);
  }

  async nameValue(name: string) {
    await expect(this.page.getByTestId('customer-name-input')).toHaveValue(name);
  }

  async customerValues(customer: CustomerDetails) {
    await expect(this.page.getByTestId('customer-name-input')).toHaveValue(customer.name);
    await expect(this.page.getByTestId('customer-email-input')).toHaveValue(customer.email);
    await expect(this.page.getByTestId('customer-passport-input')).toHaveValue(customer.passport);
    await expect(this.page.getByTestId('customer-birth-date-input')).toHaveValue(customer.birthDate);
  }

  async expectAnyAlert() {
    await expect(this.page.getByRole('alert')).toBeVisible();
  }

  async expectAlert(message: string) {
    await expect(this.page.getByRole('alert')).toContainText(message);
  }

  async reservationCode() {
    const receipt = await this.page.locator('article').innerText();
    return receipt.match(/LR-[A-Z0-9]{6}/)?.[0];
  }

  async confirm() {
    await this.page.getByTestId('confirm-order-button').click();
  }

  async expectReceipt(customer: CustomerDetails, rover: { code: string; model: string }, days: number, dailyRate: string) {
    const code = await this.reservationCode();
    expect(code).toMatch(/^LR-[A-Z0-9]{6}$/);
    await expect(this.page.getByRole('heading', { name: 'Reserva confirmada!' })).toBeVisible();
    await expect(this.page.getByText(rover.model, { exact: true })).toBeVisible();
    await expect(this.page.getByText(rover.code, { exact: true })).toBeVisible();
    await expect(this.page.locator('article')).toContainText(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}/);
    await expect(this.page.getByText(`${days} ${days === 1 ? 'diária' : 'diárias'} × USD ${dailyRate}`, { exact: true })).toBeVisible();
    await expect(this.page.getByTestId('receipt-subtotal')).toContainText((Number(dailyRate) * days).toFixed(2));
    await expect(this.page.getByTestId('receipt-total')).toContainText((Number(dailyRate) * days).toFixed(2));
    await expect(this.page.getByText('Pagamento na retirada')).toBeVisible();
    await expect(this.page.getByText('Apresente este código na retirada.')).toBeVisible();
    await expect(this.page.getByText('Piloto', { exact: true })).toBeVisible();
    await expect(this.page.getByText(customer.name, { exact: true })).toBeVisible();
    await expect(this.page.getByText(customer.passport.toUpperCase(), { exact: true })).toBeVisible();
    await expect(this.page.getByText(customer.email, { exact: true })).toHaveCount(0);
    await expect(this.page.getByText(customer.birthDate, { exact: true })).toHaveCount(0);
    return code!;
  }

  async expectConfirmed() {
    await expect(this.page.getByRole('heading', { name: 'Reserva confirmada!' })).toBeVisible();
  }

  async finishReceipt() {
    await this.page.getByRole('link', { name: 'Concluir' }).click();
  }
}
