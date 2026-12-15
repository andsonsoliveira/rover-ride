import { expect, type Page } from '@playwright/test';

export class CatalogPage {
  constructor(private readonly page: Page) {}

  async roverCodes() {
    await expect(this.page.getByTestId('rover-tile')).toHaveCount(10);
    return this.page.getByTestId('rover-tile').evaluateAll(tiles => tiles.map(tile => tile.getAttribute('data-rover-code')));
  }

  async expectRoverAvailable(model: string) {
    await expect(this.page.getByTestId('rover-tile').filter({ hasText: model })).toHaveAttribute('data-available', 'true');
  }

  async expectRoverUnavailable(model: string) {
    const tile = this.page.getByTestId('rover-tile').filter({ hasText: model });
    await expect(tile).toHaveAttribute('data-available', 'false');
    await expect(tile.getByTestId('rover-unavailable-badge')).toHaveText('Indisponível');
    await expect(tile.getByTestId('rover-daily-rate')).toHaveCount(0);
    await expect(tile).not.toHaveAttribute('href', /.+/);
  }

  async chooseRover(model: string) {
    await this.page.getByTestId('rover-tile').filter({ hasText: model }).click();
  }

  async attemptUnavailableSelection(model: string) {
    await this.chooseRover(model);
    await expect(this.page).toHaveURL(/\/rovers\/?$/);
    await expect(this.page.getByRole('heading', { name: 'Conheça nossa frota' })).toBeVisible();
    await expect(this.page.getByTestId('days-screen')).toHaveCount(0);
  }
}
