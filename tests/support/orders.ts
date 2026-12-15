import { faker } from '@faker-js/faker';
import type { TestDatabase } from './database';

export async function seedOrder(database: TestDatabase, roverId: string, customer: { name: string; email: string; passport: string }, status: 'confirmed' | 'cancelled' = 'confirmed') {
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
