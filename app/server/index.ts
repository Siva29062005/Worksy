import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import express, { type NextFunction, type Request, type Response } from 'express'
import { initDb, pool } from './db.ts'

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>
const COOKIE = 'worksy_session'
const SESSION_MS = 7 * 24 * 60 * 60 * 1000
// Render sets RENDER=true on every service; checking that (not NODE_ENV) avoids npm skipping
// devDependencies during the build step when NODE_ENV=production is set in the dashboard.
const isProd = process.env.RENDER === 'true' || process.env.NODE_ENV === 'production'
const dirname = path.dirname(fileURLToPath(import.meta.url))
const clientDist = path.join(dirname, '..', 'dist')

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1) // Render sits behind a proxy; needed for req.ip and secure cookies
app.use(express.json({ limit: '20kb' }))
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  next()
})

// Health check for uptime monitors / Render — always 200, no DB dependency.
app.get('/health', (_req, res) => res.sendStatus(200))

// ---------- helpers ----------
class HttpError extends Error {
  status: number
  fields?: Record<string, string>
  constructor(status: number, message: string, fields?: Record<string, string>) {
    super(message)
    this.status = status
    this.fields = fields
  }
}
const sha = (s: string) => createHash('sha256').update(s).digest('hex')

async function hashPassword(pw: string) {
  const salt = randomBytes(16)
  return `${salt.toString('hex')}:${(await scrypt(pw, salt, 64)).toString('hex')}`
}
async function verifyPassword(pw: string, stored: string) {
  const [salt, hash] = stored.split(':')
  const expected = Buffer.from(hash, 'hex')
  const actual = await scrypt(pw, Buffer.from(salt, 'hex'), 64)
  return timingSafeEqual(actual, expected)
}
const DUMMY_HASH = await hashPassword('not-a-real-password') // equalises timing for unknown usernames

const hits = new Map<string, number[]>()
function rateLimit(name: string, max: number, windowMs: number, key: (r: Request) => string) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const k = `${name}:${key(req)}`
    const now = Date.now()
    const recent = (hits.get(k) ?? []).filter((t) => now - t < windowMs)
    if (recent.length >= max) return next(new HttpError(429, 'Too many attempts. Please try again later.'))
    recent.push(now)
    hits.set(k, recent)
    next()
  }
}
const authLimit = rateLimit('auth', 20, 15 * 60 * 1000, (r) => r.ip ?? 'unknown')

const pid = (r: Request) => String(r.params.id)
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const parseCookie = (req: Request, name: string) =>
  req.headers.cookie?.split(';').map((c) => c.trim().split('=')).find(([k]) => k === name)?.[1]

interface User { id: number; name: string; username: string; email: string }
type Authed = Request & { user?: User }

async function startSession(res: Response, userId: number) {
  const token = randomBytes(32).toString('base64url')
  await pool.query('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1,$2,$3)', [sha(token), userId, Date.now() + SESSION_MS])
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: isProd, maxAge: SESSION_MS, path: '/' })
}

async function loadUser(req: Authed, _res: Response, next: NextFunction) {
  const token = parseCookie(req, COOKIE)
  if (token) {
    const r = await pool.query(
      'SELECT u.id, u.name, u.username, u.email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = $1 AND s.expires_at > $2',
      [sha(token), Date.now()],
    )
    req.user = r.rows[0]
  }
  next()
}
const requireUser = (req: Authed, _res: Response, next: NextFunction) =>
  req.user ? next() : next(new HttpError(401, 'Please sign in to continue.'))

// Small helper so route handlers can stay plain async functions.
const h = (fn: (req: Authed, res: Response) => Promise<void>) => (req: Request, res: Response, next: NextFunction) =>
  fn(req as Authed, res).catch(next)

// State-changing requests must be JSON (blocks plain cross-site form posts); cookie is SameSite=Lax.
app.use('/api', (req, _res, next) => {
  const hasBody = Number(req.headers['content-length'] ?? 0) > 0 || 'transfer-encoding' in req.headers
  if (req.method !== 'GET' && hasBody && !req.is('application/json'))
    return next(new HttpError(415, 'Expected application/json.'))
  next()
})
app.use('/api', (_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next() })
app.use('/api', loadUser) // Express 5 forwards a rejected async middleware's error automatically

// ---------- auth ----------
app.post('/api/auth/register', authLimit, h(async (req, res) => {
  const name = str(req.body?.name)
  const username = str(req.body?.username).toLowerCase()
  const email = str(req.body?.email).toLowerCase()
  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  const fields: Record<string, string> = {}
  if (name.length < 2 || name.length > 80) fields.name = 'Enter your full name (2–80 characters).'
  if (!/^[a-z0-9_]{3,20}$/.test(username)) fields.username = 'Use 3–20 letters, numbers or underscores.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) fields.email = 'Enter a valid email address.'
  if (password.length < 8 || password.length > 128) fields.password = 'Use 8–128 characters.'
  if (Object.keys(fields).length) throw new HttpError(400, 'Please fix the highlighted fields.', fields)

  if ((await pool.query('SELECT 1 FROM users WHERE username = $1', [username])).rowCount)
    throw new HttpError(409, 'That username is taken.', { username: 'That username is taken. Try another.' })
  if ((await pool.query('SELECT 1 FROM users WHERE email = $1', [email])).rowCount)
    throw new HttpError(409, 'An account with this email already exists.', { email: 'This email is already registered.' })

  // password_plain: TEST-ONLY readable copy, see db.ts — drop before any real launch.
  const insert = await pool.query(
    'INSERT INTO users (name, username, email, password_hash, password_plain) VALUES ($1,$2,$3,$4,$5) RETURNING id',
    [name, username, email, await hashPassword(password), password],
  )
  const id = insert.rows[0].id as number
  await startSession(res, id)
  res.status(201).json({ user: { id, name, username, email } })
}))

app.post('/api/auth/login', authLimit, h(async (req, res) => {
  const login = str(req.body?.username).toLowerCase() // username or email
  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  const r = await pool.query('SELECT id, name, username, email, password_hash FROM users WHERE username = $1 OR email = $1', [login])
  const row = r.rows[0] as (User & { password_hash: string }) | undefined
  const ok = await verifyPassword(password, row?.password_hash ?? DUMMY_HASH)
  if (!row || !ok) throw new HttpError(401, 'Incorrect username/email or password.')
  await startSession(res, row.id)
  res.json({ user: { id: row.id, name: row.name, username: row.username, email: row.email } })
}))

app.post('/api/auth/logout', h(async (req, res) => {
  const token = parseCookie(req, COOKIE)
  if (token) await pool.query('DELETE FROM sessions WHERE token_hash = $1', [sha(token)])
  res.clearCookie(COOKIE, { path: '/' })
  res.status(204).end()
}))

app.get('/api/auth/me', h(async (req, res) => { res.json({ user: req.user ?? null }) }))

// ---------- projects & applications ----------
interface ProjectRow {
  id: string; title: string; summary: string; category: string; skills: string
  budget_min: number; budget_max: number; duration: string
  client: string | null; description: string | null; deliverables: string | null; refs: string | null
  proposals: number; applied: number
}
const projectSelect = `
  SELECT p.*,
    p.sample_applicants + (SELECT COUNT(*) FROM applications a WHERE a.project_id = p.id AND a.status = 'SUBMITTED') AS proposals,
    (SELECT COUNT(*) FROM applications a WHERE a.project_id = p.id AND a.user_id = $1 AND a.status = 'SUBMITTED') AS applied
  FROM projects p`
const toProject = (r: ProjectRow) => ({
  id: r.id, title: r.title, summary: r.summary, category: r.category, skills: JSON.parse(r.skills) as string[],
  budgetMin: r.budget_min, budgetMax: r.budget_max, duration: r.duration, client: r.client ?? undefined,
  description: JSON.parse(r.description ?? '[]') as string[], deliverables: JSON.parse(r.deliverables ?? '[]') as string[],
  references: JSON.parse(r.refs ?? '[]') as { src: string; caption: string }[],
  proposals: Number(r.proposals), applied: Number(r.applied) > 0,
})

app.get('/api/projects', h(async (req, res) => {
  const r = await pool.query(`${projectSelect} ORDER BY p.id`, [req.user?.id ?? 0])
  res.json({ projects: (r.rows as ProjectRow[]).map(toProject) })
}))

app.get('/api/projects/:id', h(async (req, res) => {
  const r = await pool.query(`${projectSelect} WHERE p.id = $2`, [req.user?.id ?? 0, pid(req)])
  if (!r.rows[0]) throw new HttpError(404, 'Project not found.')
  res.json({ project: toProject(r.rows[0]) })
}))

app.post('/api/projects/:id/applications', requireUser, rateLimit('apply', 30, 60 * 60 * 1000, (r) => String((r as Authed).user!.id)), h(async (req, res) => {
  const project = await pool.query('SELECT id FROM projects WHERE id = $1', [pid(req)])
  if (!project.rows[0]) throw new HttpError(404, 'Project not found.')

  const price = Number(req.body?.price)
  const days = Number(req.body?.days)
  const message = str(req.body?.message)
  const fields: Record<string, string> = {}
  if (!Number.isInteger(price) || price < 1 || price > 1_000_000) fields.price = 'Enter a whole-number price between 1 and 1,000,000.'
  if (!Number.isInteger(days) || days < 1 || days > 365) fields.days = 'Enter a delivery estimate of 1–365 days.'
  if (message.length < 20 || message.length > 2000) fields.message = 'Write 20–2,000 characters about your approach.'
  if (Object.keys(fields).length) throw new HttpError(400, 'Please fix the highlighted fields.', fields)

  const existing = await pool.query('SELECT id, status FROM applications WHERE project_id = $1 AND user_id = $2', [pid(req), req.user!.id])
  const row = existing.rows[0] as { id: number; status: string } | undefined
  if (row?.status === 'SUBMITTED') throw new HttpError(409, 'You have already applied to this project.')
  if (row) {
    // Re-applying after a withdrawal reuses the same row (one application per user per project).
    await pool.query("UPDATE applications SET price=$1, days=$2, message=$3, status='SUBMITTED', created_at=now() WHERE id=$4", [price, days, message, row.id])
  } else {
    await pool.query('INSERT INTO applications (project_id, user_id, price, days, message) VALUES ($1,$2,$3,$4,$5)', [pid(req), req.user!.id, price, days, message])
  }
  res.status(201).json({ ok: true })
}))

app.get('/api/applications', requireUser, h(async (req, res) => {
  const r = await pool.query(
    `SELECT a.id, a.project_id AS "projectId", p.title AS "projectTitle", a.price, a.days, a.message, a.status, a.created_at AS "createdAt"
     FROM applications a JOIN projects p ON p.id = a.project_id
     WHERE a.user_id = $1 ORDER BY a.created_at DESC, a.id DESC`,
    [req.user!.id],
  )
  res.json({ applications: r.rows })
}))

app.delete('/api/applications/:id', requireUser, h(async (req, res) => {
  // Scoped to the signed-in user so other people's applications can't be touched (IDOR).
  const r = await pool.query("UPDATE applications SET status='WITHDRAWN' WHERE id = $1 AND user_id = $2 AND status='SUBMITTED'", [pid(req), req.user!.id])
  if (!r.rowCount) throw new HttpError(404, 'Application not found.')
  res.status(204).end()
}))

app.use('/api', (_req, _res, next) => next(new HttpError(404, 'Not found.')))
app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message, fields: err.fields })
  if (err instanceof SyntaxError) return res.status(400).json({ error: 'Invalid request.' })
  console.error('Unhandled error:', err instanceof Error ? err.message : 'unknown')
  res.status(500).json({ error: 'Something went wrong. Please try again.' })
})

// ---------- serve the built frontend (same origin as the API) ----------
app.use(express.static(clientDist, { index: false }))
app.get(/(.*)/, (_req, res) => res.sendFile(path.join(clientDist, 'index.html')))

const port = Number(process.env.PORT ?? 3001)
await initDb()
app.listen(port, () => console.log(`Worksy listening on port ${port}`))
