import pg from 'pg';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const DATABASE_URL = process.env.DATABASE_URL
  || `postgresql://postgres.cydzgjrvcclkigcizddc:${process.env.SUPABASE_DB_PASSWORD}@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`;

async function main() {
  const sqlPath = resolve(import.meta.dirname, '../supabase/migrations/001_institute_content.sql');
  const sql = readFileSync(sqlPath, 'utf-8');

  console.log('Running migration: 001_institute_content.sql');
  console.log(`Target: ${DATABASE_URL.replace(/:[^@]+@/, ':***@')}`);

  const client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();

  try {
    await client.query(sql);
    console.log('Migration completed successfully.');

    const { rows: tables } = await client.query(
      `SELECT table_name FROM information_schema.tables WHERE table_name IN ('institute_content', 'library_items')`
    );
    console.log('Created tables:', tables.map((r: { table_name: string }) => r.table_name));
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
