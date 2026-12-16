import { faker } from '@faker-js/faker';
import { test, expect } from './fixtures/app.fixture';
import { seedOrder } from './support/orders';
import { birthDateAtAge, birthDateBeforeAge } from './support/birth-date';

async function openCatalog(app: { start: { open(): Promise<void>; startRental(): Promise<void> } }) {
  await app.start.open();
  await app.start.startRental();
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
  await app.catalog.attemptUnavailableSelection(rover.model);
});

test('@N03 inicia com uma diária e calcula o total para uma, duas e três diárias', async ({ app, rover }) => {
  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.expectDefaultOneDay();
  const dailyRate = 101.25;
  for (let days = 1; days <= 3; days++) {
    if (days > 1) await app.duration.choose(days);
    await app.duration.expectTotal((dailyRate * days).toFixed(2));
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
  const NOME_MIN = 3;
  const NOME_MAX = 120;
  const PASSAPORTE_MIN = 5;
  const PASSAPORTE_MAX = 30;
  const nomeLongo = 'A'.repeat(NOME_MAX + 1);
  const passaporteLongo = 'A'.repeat(PASSAPORTE_MAX + 1);

  await openCatalog(app);
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.fillName('AB');
  await app.reservation.confirm();
  await app.reservation.expectAlert(`${NOME_MIN} caracteres`);
  await app.reservation.customerValues({ ...customer, name: 'AB' });
  await app.reservation.fillName(nomeLongo);
  await app.reservation.confirm();
  await app.reservation.expectAlert(`${NOME_MAX} caracteres`);
  await app.reservation.customerValues({ ...customer, name: nomeLongo });
  await app.reservation.fillName('Ana QA');
  await app.reservation.fillPassport('ABCD');
  await app.reservation.confirm();
  await app.reservation.expectAlert(`${PASSAPORTE_MIN} caracteres`);
  await app.reservation.customerValues({ ...customer, name: 'Ana QA', passport: 'ABCD' });
  await app.reservation.fillPassport(passaporteLongo);
  await app.reservation.confirm();
  await app.reservation.expectAlert(`${PASSAPORTE_MAX} caracteres`);
  await app.reservation.customerValues({ ...customer, name: 'Ana QA', passport: passaporteLongo });
  await app.reservation.fillPassport(customer.passport);
  await app.reservation.fillEmail('email-invalido');
  await app.reservation.confirm();
  await app.reservation.expectAlert('e-mail válido');
  await app.reservation.customerValues({ ...customer, name: 'Ana QA', email: 'email-invalido' });

  const minimumCustomer = { ...customer, name: 'Ana', passport: faker.string.alphanumeric(PASSAPORTE_MIN).toUpperCase() };
  await app.reservation.fillCustomer(minimumCustomer);
  await app.reservation.confirm();
  await app.reservation.expectReceipt(minimumCustomer, rover, 1, '101.25');
  await app.reservation.finishReceipt();

  const maximumCustomer = { ...otherCustomer, name: 'A'.repeat(NOME_MAX), passport: faker.string.alphanumeric(PASSAPORTE_MAX).toUpperCase() };
  await app.start.startRental();
  await app.catalog.chooseRover(secondRover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(maximumCustomer);
  await app.reservation.confirm();
  await app.reservation.expectReceipt(maximumCustomer, secondRover, 1, '101.25');
});

test('@N08 recusa passaporte que já possui reserva confirmada e mantém os dados', async ({ app, database, rover, secondRover, customer }) => {
  await seedOrder(database, rover.id, customer);
  await openCatalog(app);
  await app.catalog.chooseRover(secondRover.model);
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
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(`  ${code.toLowerCase()}  `);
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
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(cancelledCode);
  await app.lookup.expectNotFound();
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(confirmedCode.slice(0, 4));
  await app.lookup.expectNotFound();
});

test('@N12 exige valor no campo de busca da consulta', async ({ app }) => {
  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submitEmpty();
  await app.lookup.expectRequired();
});
