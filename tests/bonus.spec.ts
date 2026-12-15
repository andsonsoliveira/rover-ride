import { test, expect } from './fixtures/app.fixture';
import { seedOrder } from './support/orders';

test('@B1 avisa aos 75 segundos e encerra após mais 15 segundos sem interação', async ({ app, clock, rover, customer }) => {
  await app.start.open();
  await app.start.startRental();
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.customerValues(customer);

  await clock.runFor(74_999);
  await app.inactivity.expectAbsent();
  await app.reservation.customerValues(customer);
  await clock.runFor(1);
  await app.inactivity.expectWarning(15);

  for (let remaining = 14; remaining >= 1; remaining--) {
    await clock.runFor(1000);
    await app.inactivity.expectWarning(remaining);
  }
  await clock.runFor(999);
  await app.inactivity.expectWarning(1);
  await clock.runFor(1);
  await app.start.expectReady();
  await app.inactivity.expectAbsent();
});

test('@B2 mantém o recibo até 60 segundos e retorna automaticamente ao início', async ({ app, clock, rover, customer }) => {
  await app.start.open();
  await app.start.startRental();
  await app.catalog.chooseRover(rover.model);
  await app.duration.continue();
  await app.reservation.fillCustomer(customer);
  await app.reservation.confirm();
  const code = await app.reservation.expectReceipt(customer, rover, 1, '101.25');
  await app.reservation.expectReceiptCountdown(60);

  for (let remaining = 59; remaining >= 1; remaining--) {
    await clock.runFor(1000);
    await app.reservation.expectReceiptCountdown(remaining);
    await app.reservation.expectReceiptCode(code);
  }
  await clock.runFor(999);
  await app.reservation.expectReceiptCode(code);
  await app.reservation.expectReceiptCountdown(1);
  await clock.runFor(1);
  await app.start.expectReady();
});

test('@B3 prioriza o código quando o mesmo termo é passaporte de outra reserva', async ({ app, database, rover, secondRover, customer, otherCustomer }) => {
  const codeA = await seedOrder(database, rover.id, customer);
  const codeB = await seedOrder(database, secondRover.id, { ...otherCustomer, passport: codeA });
  expect(codeB).not.toBe(codeA);
  expect(secondRover.model).not.toBe(rover.model);

  await app.start.open();
  await app.start.startLookup();
  await app.lookup.submit(codeA);
  await app.lookup.expectReceipt('Sua reserva', codeA);
  await app.lookup.expectCustomerAndRover(customer.name, rover.model);
});
