import pg from 'pg';
const { Pool } = pg;

let pool;
export function getDb() {
  if (!pool) {
    const cfg = process.env.DATABASE_URL
      ? { connectionString: process.env.DATABASE_URL }
      : {
          host: process.env.PGHOST || 'localhost',
          port: Number(process.env.PGPORT || 5432),
          user: process.env.PGUSER || 'postgres',
          password: process.env.PGPASSWORD || 'masterkey',
          database: process.env.PGDATABASE || 'biblioteca',
        };
    pool = new Pool(cfg);
  }
  return pool;
}
export async function query(text, params) {
  return getDb().query(text, params);
}
