import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const { Pool } = pg;
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function resetSchema() {
  const schema = fs.readFileSync(path.resolve('db/schema.sql'), 'utf8');
  await pool.query('BEGIN');
  try {
    await pool.query(schema);
    await pool.query('COMMIT');
  } catch (e) {
    await pool.query('ROLLBACK'); throw e;
  }
}

export async function truncateAll() {
  await pool.query('TRUNCATE loans, books, authors, users RESTART IDENTITY CASCADE;');
}

export async function closeDb() { await pool.end(); }
