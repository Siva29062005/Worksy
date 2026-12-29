import { Pool } from 'pg'
import { projects } from '../src/data/demo.ts'

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error('DATABASE_URL is not set. Add a Postgres database and connect its URL.')

// Render's managed Postgres needs SSL; local connections typically don't present a CA, so don't verify one.
export const pool = new Pool({
  connectionString,
  ssl: process.env.PGSSL === 'off' ? undefined : { rejectUnauthorized: false },
})

export async function initDb() {
  // Test-project migration: accounts now need both username and email. Older test data is dropped.
  const cols = (await pool.query(`SELECT column_name FROM information_schema.columns WHERE table_name = 'users'`)).rows.map((r) => r.column_name as string)
  if (cols.length && !(cols.includes('email') && cols.includes('username'))) {
    await pool.query('DROP TABLE IF EXISTS applications; DROP TABLE IF EXISTS sessions; DROP TABLE IF EXISTS users;')
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id             SERIAL PRIMARY KEY,
      name           TEXT NOT NULL,
      username       TEXT NOT NULL UNIQUE,
      email          TEXT NOT NULL UNIQUE,
      password_hash  TEXT NOT NULL,
      password_plain TEXT,
      created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS projects (
      id                TEXT PRIMARY KEY,
      title             TEXT NOT NULL,
      summary           TEXT NOT NULL,
      category          TEXT NOT NULL,
      skills            TEXT NOT NULL,
      budget_min        INTEGER NOT NULL,
      budget_max        INTEGER NOT NULL,
      duration          TEXT NOT NULL,
      client            TEXT,
      description       TEXT,
      deliverables      TEXT,
      refs              TEXT,
      sample_applicants INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS applications (
      id         SERIAL PRIMARY KEY,
      project_id TEXT NOT NULL REFERENCES projects(id),
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      price      INTEGER NOT NULL CHECK (price > 0),
      days       INTEGER NOT NULL CHECK (days > 0),
      message    TEXT NOT NULL,
      status     TEXT NOT NULL DEFAULT 'SUBMITTED' CHECK (status IN ('SUBMITTED','WITHDRAWN')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      UNIQUE (project_id, user_id)
    );
  `)

  // Demo projects (fictional) seeded from the same sample data the public pages use.
  // Upsert so edits to the sample data take effect on the next deploy.
  for (const p of projects) {
    await pool.query(
      `INSERT INTO projects (id, title, summary, category, skills, budget_min, budget_max, duration, client, description, deliverables, refs, sample_applicants)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title, summary=EXCLUDED.summary, category=EXCLUDED.category, skills=EXCLUDED.skills,
         budget_min=EXCLUDED.budget_min, budget_max=EXCLUDED.budget_max, duration=EXCLUDED.duration,
         client=EXCLUDED.client, description=EXCLUDED.description, deliverables=EXCLUDED.deliverables, refs=EXCLUDED.refs, sample_applicants=EXCLUDED.sample_applicants`,
      [p.id, p.title, p.summary, p.category, JSON.stringify(p.skills), p.budgetMin, p.budgetMax, p.duration,
        p.client ?? null, JSON.stringify(p.description ?? [p.summary]), JSON.stringify(p.deliverables ?? []), JSON.stringify(p.references ?? []), p.sampleApplicants ?? 0],
    )
  }
}
