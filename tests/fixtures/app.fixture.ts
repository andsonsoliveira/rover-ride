import { faker } from '@faker-js/faker';
import { test as base, expect, type Page } from '@playwright/test';
import { StartPage } from '../pages/start.page';
import { CatalogPage } from '../pages/catalog.page';
import { DurationPage } from '../pages/duration.page';
import { ReservationPage, type CustomerDetails } from '../pages/reservation.page';
import { LookupPage } from '../pages/lookup.page';
import { InactivityPage } from '../pages/inactivity.page';
import { createDatabase, type TestDatabase } from '../support/database';
import { birthDateAtAge } from '../support/birth-date';

interface RoverData {
  id: string;
  code: string;
  model: string;
}

interface AppFixtures {
  app: {
    start: StartPage;
    catalog: CatalogPage;
    duration: DurationPage;
    reservation: ReservationPage;
    lookup: LookupPage;
    inactivity: InactivityPage;
  };
  database: TestDatabase;
  rover: RoverData;
  secondRover: RoverData;
  customer: CustomerDetails;
  otherCustomer: CustomerDetails;
  clock: Page['clock'];
}

async function createTestRover(database: TestDatabase): Promise<RoverData> {
  const [rover] = await database.insertInto('rovers').values({
    code: `RVR-${faker.string.numeric(6)}`,
    model: `QA ${faker.string.alphanumeric(8)}`,
    seats: 2,
    range_km: 120,
    max_speed_kmh: 45,
    pressurized: false,
    daily_rate: '101.25',
    description: 'Rover sintético para teste automatizado.',
    features: [],
    image_url: null,
  }).returning(['id', 'code', 'model']).execute();
  return rover;
}

function createCustomer(): CustomerDetails {
  const token = faker.string.alphanumeric(10).toUpperCase();
  return {
    name: faker.person.fullName(),
    email: `qa-${token.toLowerCase()}@example.com`,
    passport: `T${token}`,
    birthDate: birthDateAtAge(30),
  };
}

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    await use({
      start: new StartPage(page),
      catalog: new CatalogPage(page),
      duration: new DurationPage(page),
      reservation: new ReservationPage(page),
      lookup: new LookupPage(page),
      inactivity: new InactivityPage(page),
    });
  },
  database: async ({}, use) => {
    const database = createDatabase();
    await use(database);
    await database.destroy();
  },
  rover: async ({ database }, use) => {
    const rover = await createTestRover(database);
    await use(rover);
    await database.deleteFrom('orders').where('rover_id', '=', rover.id).execute();
    await database.deleteFrom('rovers').where('id', '=', rover.id).execute();
  },
  secondRover: async ({ database }, use) => {
    const rover = await createTestRover(database);
    await use(rover);
    await database.deleteFrom('orders').where('rover_id', '=', rover.id).execute();
    await database.deleteFrom('rovers').where('id', '=', rover.id).execute();
  },
  customer: async ({}, use) => use(createCustomer()),
  otherCustomer: async ({}, use) => use(createCustomer()),
  clock: async ({ page }, use) => {
    const now = new Date();
    await page.clock.install({ time: now });
    await page.clock.pauseAt(new Date(now.getTime() + 1000));
    await use(page.clock);
  },
});

export { expect };
