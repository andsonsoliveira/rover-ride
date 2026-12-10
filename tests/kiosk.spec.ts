import { faker } from '@faker-js/faker';
import { test, expect } from './fixtures/app.fixture';
import type { TestDatabase } from './support/database';
import { birthDateAtAge, birthDateBeforeAge } from './support/birth-date';

async function openCatalog(app: { start: { open(): Promise<void>; startRental(): Promise<void> } }) {
  await app.start.open();
  await app.start.startRental();
}

async function seedOrder(database: TestDatabase, roverId: string, customer: { name: string; email: string; passport: string }, status: 'confirmed' | 'cancelled' = 'confirmed') {
  const [order] = await database.insertInto('orders').values({
    reservation_code: `LR-${faker.string.alphanumeric(6).toUpperCase()}`,
    rover_id: roverId,
    customer_name: customer.name,
    customer_email: customer.email,
    customer_passport: customer.passport,
    customer_birth_date: new Date('1990-01-01'),
    days_count: 1,
    daily_rate: '101.25',
    total_amount: '101.25',
    status,
  }).returning(['reservation_code']).execute();
  return order.reservation_code as string;
}

test('@N01 catálogo contém dez rovers em ordem crescente de diária', async ({ app, database }) => {
  const rovers = await database.selectFrom('rovers').select(['code', 'daily_rate']).orderBy('daily_rate').orderBy('code').execute();
  expect(rovers).toHaveLength(10);
  await openCatalog(app);
  expect(await app.catalog.roverCodes()).toEqual(rovers.map(rover => rover.code));
});

test('@N02 rover com reserva confirmada fica indisponível sem preço ou seleção', async ({ app, database, rover, customer }) => {
  await seedOrder(database, rover.id, customer);
  await openCatalog(app);
  await app.catalog.expectRoverUnavailable(rover.model);
});

test('@N03 inicia com uma diária e calcula o total para uma, duas e três diárias', async ({ app, rover }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.expectDefaultOneDay();
  const options: Array<[number, string]> = [[1, '101.25'], [2, '202.50'], [3, '303.75']];
  await app.duration.expectTotal(options[0][1]);
  for (const [days, total] of options.slice(1)) {
    await app.duration.choose(days);
    await app.duration.expectTotal(total);
  }
});

test('@N04 confirma a locação e apresenta todos os dados permitidos no recibo', async ({ app, rover, customer }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.choose(2);
  await app.duration.continue();
  const normalizedCustomer = { ...customer, passport: customer.passport.toLowerCase() };
  await app.reservation.fillCustomer(normalizedCustomer);
  await app.reservation.confirm();
  await app.reservation.expectReceipt(normalizedCustomer, rover, 2, '101.25');
});

test('@N05 rover reservado durante a confirmação fica indisponível no catálogo', async ({ app, rover, customer }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.confirm();
  await app.reservation.expectConfirmed();
  await app.reservation.finishReceipt();
  await app.start.startRental();
  await app.catalog.expectRoverUnavailable(rover.model);
});

test('@N06 permite quem completa dezoito anos hoje e recusa quem completa amanhã', async ({ app, rover, secondRover, customer, otherCustomer }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer({ ...customer, birthDate: birthDateAtAge(18) });
  await app.reservation.confirm();
  await app.reservation.expectConfirmed();
  await app.reservation.finishReceipt();
  await app.start.startRental();
  await app.catalog.chooseRover(secondRover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer({ ...otherCustomer, birthDate: birthDateBeforeAge(18) });
  await app.reservation.confirm();
  await app.reservation.expectAlert('18 anos ou mais');
  await app.reservation.customerValues({ ...otherCustomer, birthDate: birthDateBeforeAge(18) });
});

test('@N07 valida limites dos campos e mantém os demais dados após erro', async ({ app, rover, secondRover, customer, otherCustomer }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.fillName('AB');
  await app.reservation.confirm();
  await app.reservation.expectAlert('3 caracteres');
  await app.reservation.customerValues({ ...customer, name: 'AB' });
  await app.reservation.fillName('A'.repeat(121));
  await app.reservation.confirm();
  await app.reservation.expectAlert('120 caracteres');
  await app.reservation.nameValue('A'.repeat(121));
  await app.reservation.fillName('Ana QA');
  await app.reservation.fillPassport('ABCD');
  await app.reservation.confirm();
  await app.reservation.expectAlert('5 caracteres');
  await app.reservation.fillPassport('A'.repeat(31));
  await app.reservation.confirm();
  await app.reservation.expectAlert('30 caracteres');
  await app.reservation.fillPassport(customer.passport);
  await app.reservation.fillEmail('email-invalido');
  await app.reservation.confirm();
  await app.reservation.expectAlert('e-mail válido');
  await app.reservation.customerValues({ ...customer, name: 'Ana QA', email: 'email-invalido' });

  const minimumCustomer = { ...customer, name: 'Ana', passport: faker.string.alphanumeric(5).toUpperCase() };
  await app.reservation.fillCustomer(minimumCustomer);
  await app.reservation.confirm();
  await app.reservation.expectReceipt(minimumCustomer, rover, 1, '101.25');
  await app.reservation.finishReceipt();

  const maximumCustomer = { ...otherCustomer, name: 'A'.repeat(120), passport: faker.string.alphanumeric(30).toUpperCase() };
  await app.start.startRental();
  await app.catalog.chooseRover(secondRover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(maximumCustomer);
  await app.reservation.confirm();
  await app.reservation.expectReceipt(maximumCustomer, secondRover, 1, '101.25');
});

test('@N08 recusa passaporte que já possui reserva confirmada e mantém os dados', async ({ app, database, rover, customer }) => {
  await seedOrder(database, rover.id, customer);
  await openCatalog(app);
  await app.catalog.chooseFirstAvailable();
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.confirm();
  await app.reservation.expectAlert('já possui uma locação');
  await app.reservation.customerValues(customer);
});

test('@N09 recusa confirmação se outra pessoa reservar o rover durante o preenchimento', async ({ app, database, rover, customer, otherCustomer }) => {
  await openCatalog(app);
  await app.catalog.expectRoverAvailable(rover.model);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await seedOrder(database, rover.id, otherCustomer);
  await app.reservation.confirm();
  await app.reservation.expectAlert('rover está indisponível');
  await app.reservation.customerValues(customer);
});

test('@N10 consulta reserva recém-criada pelo código e passaporte normalizados', async ({ app, rover, customer }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.confirm();
  const code = await app.reservation.reservationCode();
  expect(code).toBeTruthy();
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(`  ${code!.toLowerCase()}  `);
  await app.lookup.expectReceipt('Sua reserva', code);
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(`  ${customer.passport.toLowerCase()}  `);
  await app.lookup.expectReceipt('Sua reserva', code);
});

test('@N11 não encontra reserva cancelada nem valor parcial de uma confirmada', async ({ app, database, rover, customer, otherCustomer }) => {
  const cancelledCode = await seedOrder(database, rover.id, customer, 'cancelled');
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(otherCustomer);
  await app.reservation.confirm();
  const confirmedCode = await app.reservation.reservationCode();
  expect(confirmedCode).toBeTruthy();
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(cancelledCode);
  await app.lookup.expectNotFound();
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(confirmedCode!.slice(0, 4));
  await app.lookup.expectNotFound();
});

test('@N12 exige valor no campo de busca da consulta', async ({ app }) => {
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submitEmpty();
  await app.lookup.expectRequired();
});
