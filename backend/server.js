const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const { randomUUID } = require('crypto');

const app = express();
app.set('trust proxy', 1);
app.use(helmet());

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin is not allowed by CORS.'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// The existing Fund Care frontend sends JSON as text/plain for compatibility
// with its former Apps Script endpoint.
app.use(express.text({ type: ['text/plain', 'application/json'], limit: '20kb' }));
app.use(express.json({ limit: '20kb' }));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many login attempts. Try again in 15 minutes.' },
});

const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many submissions. Please try again later.' },
});

const ALLOWED_SERVICES = [
  'Investment Planning', 'Mutual Fund Education', 'Retirement Planning',
  'Insurance Education', 'Tax Planning Education', 'Estate Planning Awareness',
  'Wealth Management Concepts', 'Goal Planning',
];
const ALLOWED_TIMES = ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:30 PM'];

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body || '{}'); }
    catch { throw Object.assign(new Error('Invalid JSON body.'), { status: 400 }); }
  }
  return {};
}

function clean(value, max = 5000) {
  return String(value ?? '').trim().slice(0, max);
}

function validatePhone(value) {
  const phone = String(value ?? '').trim();
  if (!/^[6-9]\d{9}$/.test(phone)) {
    throw Object.assign(new Error('Enter a valid 10-digit Indian mobile number.'), { status: 400 });
  }
}

function validateEmail(value) {
  const email = clean(value, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw Object.assign(new Error('Enter a valid email address.'), { status: 400 });
  }
}

function validateAppointment(body) {
  if (!ALLOWED_SERVICES.includes(clean(body.service, 160))) {
    throw Object.assign(new Error('Choose a valid Fund Care service.'), { status: 400 });
  }
  const date = clean(body.date, 20);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw Object.assign(new Error('Choose a valid appointment date.'), { status: 400 });
  }
  const parsed = new Date(date + 'T00:00:00.000Z');
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw Object.assign(new Error('Choose a valid appointment date.'), { status: 400 });
  }
  const todayInIndia = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  if (date < todayInIndia) {
    throw Object.assign(new Error('Appointment date cannot be in the past.'), { status: 400 });
  }
  if (!ALLOWED_TIMES.includes(clean(body.time, 40))) {
    throw Object.assign(new Error('Choose a valid appointment time.'), { status: 400 });
  }
}

async function notifyAdmin(subject, details) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ADMIN_NOTIFICATION_EMAIL;
  const sender = process.env.NOTIFICATION_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) return;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        subject,
        text: details,
      }),
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) {
      console.error('Admin notification provider returned status', response.status);
    }
  } catch (error) {
    console.error('Admin notification could not be delivered:', error.message);
  }
}

function required(body, fields) {
  for (const field of fields) {
    if (!clean(body[field], 5000)) {
      throw Object.assign(new Error(`Missing required field: ${field}`), { status: 400 });
    }
  }
}

function adminToken(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : req.body?.token;
  if (!token) throw Object.assign(new Error('Admin session expired. Please log in again.'), { status: 401 });
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw Object.assign(new Error('Admin session expired. Please log in again.'), { status: 401 });
  }
}

async function initializeDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL environment variable is required.');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 characters.');
  }
  if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12) {
    throw new Error('ADMIN_PASSWORD must be set and contain at least 12 characters.');
  }
  if (process.env.NODE_ENV === 'production' && allowedOrigins.length === 0) {
    throw new Error('ALLOWED_ORIGINS must contain the production website origin.');
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New',
      source TEXT NOT NULL DEFAULT 'Contact page',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      consent_at TIMESTAMPTZ
    );
    CREATE TABLE IF NOT EXISTS appointments (
      id TEXT PRIMARY KEY,
      service TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      consent_at TIMESTAMPTZ
    );
    ALTER TABLE leads ADD COLUMN IF NOT EXISTS consent_at TIMESTAMPTZ;
    ALTER TABLE appointments ADD COLUMN IF NOT EXISTS consent_at TIMESTAMPTZ;
    CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
    CREATE INDEX IF NOT EXISTS appointments_created_at_idx ON appointments (created_at DESC);
  `);
}

app.get('/', (req, res) => res.json({ ok: true, service: 'fund-care-api', status: 'healthy' }));
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, service: 'fund-care-api', database: 'connected' });
  } catch {
    res.status(503).json({ ok: false, service: 'fund-care-api', database: 'unavailable' });
  }
});

// Keep the existing frontend action contract so the deployed website can use
// this backend by setting NEXT_PUBLIC_API_URL to the Render service URL.
app.post('/', (req, res, next) => {
  let action;
  try {
    action = clean(parseBody(req).action, 80);
  } catch (error) {
    return res.status(error.status || 400).json({ ok: false, error: error.message });
  }
  if (action === 'adminLogin') return loginLimiter(req, res, next);
  if (action === 'createLead' || action === 'createAppointment') return submissionLimiter(req, res, next);
  return next();
}, async (req, res) => {
  try {
    const body = parseBody(req);
    req.body = body;
    const action = clean(body.action, 80);

    if (action === 'createLead') {
      required(body, ['name', 'phone', 'email']);
      if (body.consent !== true) throw Object.assign(new Error('Please accept the privacy notice to submit this enquiry.'), { status: 400 });
      validatePhone(body.phone);
      validateEmail(body.email);
      const id = `lead_${randomUUID()}`;
      await pool.query(
        'INSERT INTO leads (id, name, phone, email, service, message, consent_at) VALUES ($1,$2,$3,$4,$5,$6,NOW())',
        [id, clean(body.name, 160), clean(body.phone, 10), clean(body.email, 254), clean(body.service, 160), clean(body.message)]
      );
      await notifyAdmin('New Fund Care enquiry', [
        'A new enquiry was submitted on the Fund Care website.',
        '',
        'Name: ' + clean(body.name, 160),
        'Phone: ' + clean(body.phone, 10),
        'Email: ' + clean(body.email, 254),
        'Service: ' + clean(body.service, 160),
        'Message: ' + clean(body.message),
        'Reference: ' + id,
      ].join('\n'));
      return res.status(201).json({ ok: true, id });
    }

    if (action === 'createAppointment') {
      required(body, ['service', 'date', 'time', 'name', 'phone', 'email']);
      if (body.consent !== true) throw Object.assign(new Error('Please accept the privacy notice to submit this appointment request.'), { status: 400 });
      validatePhone(body.phone);
      validateEmail(body.email);
      validateAppointment(body);
      const id = `appt_${randomUUID()}`;
      await pool.query(
        'INSERT INTO appointments (id, service, date, time, name, phone, email, notes, consent_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())',
        [id, clean(body.service, 160), clean(body.date, 20), clean(body.time, 40), clean(body.name, 160), clean(body.phone, 10), clean(body.email, 254), clean(body.notes)]
      );
      await notifyAdmin('New Fund Care appointment request', [
        'A new consultation request was submitted on the Fund Care website.',
        '',
        'Name: ' + clean(body.name, 160),
        'Phone: ' + clean(body.phone, 10),
        'Email: ' + clean(body.email, 254),
        'Service: ' + clean(body.service, 160),
        'Preferred date: ' + clean(body.date, 20),
        'Preferred time: ' + clean(body.time, 40),
        'Notes: ' + clean(body.notes),
        'Reference: ' + id,
      ].join('\n'));
      return res.status(201).json({ ok: true, id });
    }

    if (action === 'adminLogin') {
      const password = clean(body.password, 500);
      if (!password || password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ ok: false, error: 'Invalid admin password.' });
      }
      const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '6h', issuer: 'fund-care-api' });
      return res.json({ ok: true, token });
    }

    if (action === 'adminList') {
      adminToken(req);
      const [leads, appointments] = await Promise.all([
        pool.query('SELECT id,name,phone,email,service,message,status,source,created_at AS "createdAt" FROM leads ORDER BY created_at DESC LIMIT 500'),
        pool.query('SELECT id,service,date,time,name,phone,email,notes,status,created_at AS "createdAt" FROM appointments ORDER BY created_at DESC LIMIT 500'),
      ]);
      return res.json({ ok: true, leads: leads.rows, appointments: appointments.rows });
    }

    if (action === 'adminUpdateStatus') {
      adminToken(req);
      const type = clean(body.type, 30);
      const table = type === 'lead' ? 'leads' : type === 'appointment' ? 'appointments' : null;
      const id = clean(body.id, 100);
      const status = clean(body.status, 40);
      const allowedStatuses = ['New', 'Pending', 'Contacted', 'Confirmed', 'Completed', 'Cancelled'];
      if (!table || !id || !allowedStatuses.includes(status)) {
        return res.status(400).json({ ok: false, error: 'Invalid status update.' });
      }
      const result = await pool.query(`UPDATE ${table} SET status = $1 WHERE id = $2`, [status, id]);
      if (!result.rowCount) return res.status(404).json({ ok: false, error: 'Record not found.' });
      return res.json({ ok: true });
    }

    return res.status(400).json({ ok: false, error: 'Unknown action.' });
  } catch (error) {
    const status = error.status || 500;
    if (status >= 500) console.error(error);
    return res.status(status).json({
      ok: false,
      error: status >= 500 ? 'Request could not be processed.' : error.message,
    });
  }
});

app.use((error, req, res, next) => {
  if (error.message === 'Origin is not allowed by CORS.') {
    return res.status(403).json({ ok: false, error: error.message });
  }
  console.error(error);
  return res.status(400).json({ ok: false, error: 'Invalid request.' });
});

const port = Number(process.env.PORT || 10000);

initializeDatabase()
  .then(() => {
    app.listen(port, '0.0.0.0', () => console.log(`Fund Care API listening on ${port}`));
  })
  .catch((error) => {
    console.error('Fund Care API startup failed:', error.message);
    process.exit(1);
  });

process.on('SIGTERM', async () => {
  await pool.end();
  process.exit(0);
});
