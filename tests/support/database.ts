import 'dotenv/config';
import { Kysely, PostgresDialect, type Generated } from 'kysely';
import { Pool } from 'pg';

interface RoversTable {
  id: Generated<string>;
  code: string;
  model: string;
  seats: number;
  range_km: number;
  max_speed_kmh: number;
  pressurized: boolean;
  daily_rate: string;
  description: string;
  features: string[];
  image_url: string | null;
  created_at: Generated<Date>;
  updated_at: Generated<Date>;
}

interface OrdersTable {
  id: Generated<string>;
  reservation_code: string;
  rover_id: string;
  customer_name: string;
  customer_email: string;
  customer_passport: string;
  customer_birth_date: Date;
  days_count: number;
  daily_rate: string;
  total_amount: string;
  status: 'confirmed' | 'cancelled';
  created_at: Generated<Date>;
}

interface Database {
  rovers: RoversTable;
  orders: OrdersTable;
}

export function createDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('Defina DATABASE_URL no arquivo .env local para habilitar a massa isolada com Kysely.');
  }
  return new Kysely<Database>({
    dialect: new PostgresDialect({
      pool: new Pool({ connectionString, max: 2, ssl: { rejectUnauthorized: false } }),
    }),
  });
}

export type TestDatabase = ReturnType<typeof createDatabase>;
