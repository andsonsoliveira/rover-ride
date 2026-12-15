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

  async customerValues(customer: CustomerDetails) {
    await expect(this.page.getByTestId('customer-name-input')).toHaveValue(customer.name);
    await expect(this.page.getByTestId('customer-email-input')).toHaveValue(customer.email);
    await expect(this.page.getByTestId('customer-passport-input')).toHaveValue(customer.passport);
    await expect(this.page.getByTestId('customer-birth-date-input')).toHaveValue(customer.birthDate);
  }

  async expectAlert(message: string) {
    await expect(this.page.getByRole('alert')).toContainText(message);
  }

  async reservationCode() {
    const code = this.page.getByTestId('reservation-code');
    await expect(code).toBeVisible();
    await expect(code).toHaveText(/^LR-[A-Z0-9]{6}$/);
    return (await code.innerText()).trim();
  }

  async confirm() {
    await this.page.getByTestId('confirm-order-button').click();
  }

  async expectReceipt(customer: CustomerDetails, rover: { code: string; model: string }, days: number, dailyRate: string) {
    const code = await this.reservationCode();
    await expect(this.page.getByRole('heading', { name: 'Reserva confirmada!' })).toBeVisible();
    await expect(this.page.getByTestId('receipt-rover-model')).toBeVisible();
    await expect(this.page.getByTestId('receipt-rover-model')).toHaveText(rover.model);
    await expect(this.page.getByTestId('receipt-rover-code')).toBeVisible();
    await expect(this.page.getByTestId('receipt-rover-code')).toHaveText(rover.code);
    await expect(this.page.locator('article')).toContainText(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}/);
    await expect(this.page.getByText(`${days} ${days === 1 ? 'diária' : 'diárias'} × USD ${dailyRate}`, { exact: true })).toBeVisible();
    const total = `USD ${(Number(dailyRate) * days).toFixed(2)}`;
    await expect(this.page.getByTestId('receipt-subtotal')).toHaveText(total);
    await expect(this.page.getByTestId('receipt-total')).toHaveText(total);
    await expect(this.page.getByText('Pagamento na retirada')).toBeVisible();
    await expect(this.page.getByText('Apresente este código na retirada.')).toBeVisible();
    await expect(this.page.getByText('Piloto', { exact: true })).toBeVisible();
    await expect(this.page.getByTestId('receipt-customer-name')).toBeVisible();
    await expect(this.page.getByTestId('receipt-customer-name')).toHaveText(customer.name);
    await expect(this.page.getByTestId('receipt-customer-passport')).toBeVisible();
    await expect(this.page.getByTestId('receipt-customer-passport')).toHaveText(customer.passport.toUpperCase());
    await expect(this.page.locator('article')).not.toContainText(customer.email);
    await expect(this.page.locator('article')).not.toContainText(customer.birthDate);
    await expect(this.page.locator('article')).not.toContainText(customer.birthDate.split('/').reverse().join('-'));
    return code;
  }

  async expectConfirmed() {
    await expect(this.page.getByRole('heading', { name: 'Reserva confirmada!' })).toBeVisible();
  }

  async expectReceiptCountdown(seconds: number) {
    await expect(this.page.getByTestId('receipt-countdown')).toHaveText(`${seconds} s`);
  }

  async expectReceiptCode(code: string) {
    await expect(this.page.getByTestId('receipt-screen')).toBeVisible();
    await expect(this.page.getByTestId('reservation-code')).toHaveText(code);
  }

  async finishReceipt() {
    await this.page.getByRole('link', { name: 'Concluir' }).click();
  }
}
