import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Database from 'better-sqlite3'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, '..', 'data', 'ofuq.db')

const app = express()
const PORT = 3001
const JWT_SECRET = process.env.JWT_SECRET || 'ofuq-dev-secret-change-in-production'

app.use(cors())
app.use(express.json())

const db = new Database(dbPath)

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    credits INTEGER DEFAULT 1000,
    balance REAL DEFAULT 5000,
    theme TEXT DEFAULT 'premium-light',
    notifications INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL,
    amount REAL NOT NULL,
    description TEXT NOT NULL,
    deal_ref TEXT,
    contract_ref TEXT,
    business_unit TEXT,
    status TEXT DEFAULT 'completed',
    date TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`)

interface AuthRequest extends express.Request {
  userId?: string
}

function authMiddleware(req: AuthRequest, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET) as { userId: string }
    req.userId = payload.userId
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

function formatUser(row: Record<string, unknown>) {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    phone: row.phone || '',
    company: row.company || '',
    credits: row.credits,
    balance: row.balance,
    settings: {
      theme: row.theme,
      notifications: Boolean(row.notifications),
    },
  }
}

app.post('/api/auth/register', async (req, res) => {
  const { email, password, fullName } = req.body
  if (!email || !password || !fullName) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email)
  if (existing) {
    return res.status(409).json({ message: 'Email already registered' })
  }

  const id = uuidv4()
  const passwordHash = await bcrypt.hash(password, 10)

  db.prepare(`
    INSERT INTO users (id, email, password_hash, full_name, credits, balance)
    VALUES (?, ?, ?, ?, 1000, 5000)
  `).run(id, email, passwordHash, fullName)

  const welcomeTxId = uuidv4()
  db.prepare(`
    INSERT INTO transactions (id, user_id, type, amount, description, deal_ref, business_unit, status)
    VALUES (?, ?, 'credit', 5000, 'Welcome bonus — OFUQ Gateway Account', 'DEAL-WELCOME-001', 'Corporate', 'completed')
  `).run(welcomeTxId, id)

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as Record<string, unknown>
  const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: '7d' })

  res.json({ token, user: formatUser(user), transactions: [] })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ message: 'Missing email or password' })
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as Record<string, unknown> | undefined
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const valid = await bcrypt.compare(password, user.password_hash as string)
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const transactions = db.prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC').all(user.id)
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })

  res.json({
    token,
    user: formatUser(user),
    transactions: transactions.map((tx: Record<string, unknown>) => ({
      id: tx.id,
      type: tx.type,
      amount: tx.amount,
      description: tx.description,
      dealRef: tx.deal_ref,
      contractRef: tx.contract_ref,
      businessUnit: tx.business_unit,
      date: tx.date,
      status: tx.status,
    })),
  })
})

app.get('/api/auth/me', authMiddleware, (req: AuthRequest, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.userId!) as Record<string, unknown>
  if (!user) return res.status(404).json({ message: 'User not found' })
  res.json({ user: formatUser(user) })
})

app.put('/api/auth/profile', authMiddleware, (req: AuthRequest, res) => {
  const { fullName, phone, company } = req.body
  db.prepare(`
    UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone), company = COALESCE(?, company)
    WHERE id = ?
  `).run(fullName, phone, company, req.userId)

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.userId!) as Record<string, unknown>
  res.json({ user: formatUser(user) })
})

app.put('/api/auth/settings', authMiddleware, (req: AuthRequest, res) => {
  const { theme, notifications } = req.body
  db.prepare(`
    UPDATE users SET theme = COALESCE(?, theme), notifications = COALESCE(?, notifications)
    WHERE id = ?
  `).run(theme, notifications !== undefined ? (notifications ? 1 : 0) : null, req.userId)

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.userId!) as Record<string, unknown>
  res.json({ user: formatUser(user) })
})

app.get('/api/transactions', authMiddleware, (req: AuthRequest, res) => {
  const transactions = db.prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC').all(req.userId!)
  res.json({
    transactions: transactions.map((tx: Record<string, unknown>) => ({
      id: tx.id,
      type: tx.type,
      amount: tx.amount,
      description: tx.description,
      dealRef: tx.deal_ref,
      contractRef: tx.contract_ref,
      businessUnit: tx.business_unit,
      date: tx.date,
      status: tx.status,
    })),
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'OFUQ API' })
})

app.listen(PORT, () => {
  console.log(`OFUQ API running on http://localhost:${PORT}`)
})
