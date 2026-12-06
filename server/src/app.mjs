import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import { createInquiryRepository, INQUIRY_STATUSES } from './db.mjs';
import {
  escapeCsvCell,
  FIELD_LIMITS,
  sanitizeMultiline,
  sanitizeSingleLine,
  validateContactBody,
} from './security.mjs';

const ADMIN_COOKIE_NAME = 'thozho_admin_token';

function isAllowedOrigin(req) {
  const origin = req.get('origin');
  if (!origin) return true; // Non-browser/same-host requests without Origin
  const host = req.get('host');
  try {
    const parsed = new URL(origin);
    if (parsed.host === host) return true;
    const allowed = (process.env.ALLOWED_ORIGINS || 'https://thozho.tech,http://localhost:5173,http://127.0.0.1:5173')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    return allowed.includes(origin);
  } catch {
    return false;
  }
}

export function createApp({ db, mailer, jwtSecret, adminPasswordHash, isProduction = false }) {
  const app = express();
  const repo = createInquiryRepository(db);

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: Number(process.env.CONTACT_RATE_LIMIT || 10),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many inquiries submitted. Please try again in a few minutes.' },
  });

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: Number(process.env.LOGIN_RATE_LIMIT || 12),
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many login attempts. Please wait 15 minutes and try again.' },
  });

  function requireAdminAuth(req, res, next) {
    const token = req.cookies?.[ADMIN_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required.' });
    }
    try {
      const payload = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] });
      if (payload?.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden.' });
      }
      req.admin = payload;
      return next();
    } catch {
      return res.status(401).json({ error: 'Invalid or expired session.' });
    }
  }

  function requireCsrfGuard(req, res, next) {
    if (!isAllowedOrigin(req)) {
      return res.status(403).json({ error: 'Origin rejected.' });
    }
    if (req.get('x-requested-with') !== 'XMLHttpRequest') {
      return res.status(403).json({ error: 'Missing required CSRF header.' });
    }
    return next();
  }

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, smtpConfigured: mailer.isConfigured() });
  });

  app.post('/api/contact', contactLimiter, async (req, res) => {
    const validated = validateContactBody(req.body);
    if (!validated.ok) {
      return res.status(400).json({ error: 'Validation failed.', errors: validated.errors });
    }

    const created = repo.create({
      ...validated.data,
      emailStatus: mailer.isConfigured() ? 'pending' : 'skipped',
      sourceIp: sanitizeSingleLine(req.ip || '', 64),
    });

    const mailResult = await mailer.sendInquiryNotification(created);
    const updated = repo.setEmailStatus(created.id, mailResult.status);

    return res.status(201).json({
      ok: true,
      inquiry: {
        id: updated.id,
        referenceCode: updated.reference_code,
        emailStatus: updated.email_status,
        createdAt: updated.created_at,
      },
    });
  });

  app.post('/api/admin/login', loginLimiter, async (req, res) => {
    if (!adminPasswordHash) {
      return res.status(503).json({
        error: 'Admin authentication is not configured. Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASH.',
      });
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || password.length > 200) {
      return res.status(400).json({ error: 'Password is required.' });
    }

    const matches = await bcrypt.compare(password, adminPasswordHash);
    if (!matches) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign({ role: 'admin' }, jwtSecret, {
      algorithm: 'HS256',
      expiresIn: '8h',
    });

    const secureCookie = isProduction && (req.secure || req.get('x-forwarded-proto') === 'https');
    res.cookie(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: Boolean(secureCookie),
      maxAge: 8 * 60 * 60 * 1000,
      path: '/',
    });

    return res.json({ ok: true });
  });

  app.post('/api/admin/logout', requireCsrfGuard, (req, res) => {
    const secureCookie = isProduction && (req.secure || req.get('x-forwarded-proto') === 'https');
    res.clearCookie(ADMIN_COOKIE_NAME, {
      httpOnly: true,
      sameSite: 'strict',
      secure: Boolean(secureCookie),
      path: '/',
    });
    return res.json({ ok: true });
  });

  app.get('/api/admin/me', requireAdminAuth, (_req, res) => {
    res.json({ ok: true, role: 'admin', smtpConfigured: mailer.isConfigured() });
  });

  app.get('/api/admin/inquiries', requireAdminAuth, (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const search = sanitizeSingleLine(
      typeof req.query.q === 'string' ? req.query.q : '',
      FIELD_LIMITS.search
    );
    const inquiries = repo.list({ status, search, limit: 200, offset: 0 });
    const counts = repo.getCounts();
    return res.json({ inquiries, counts });
  });

  app.get('/api/admin/inquiries/export.csv', requireAdminAuth, (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const search = sanitizeSingleLine(
      typeof req.query.q === 'string' ? req.query.q : '',
      FIELD_LIMITS.search
    );
    const rows = repo.list({ status, search, limit: 2000, offset: 0 });

    const headers = [
      'Reference',
      'Date (UTC)',
      'Status',
      'Email Delivery',
      'Name',
      'Email',
      'Phone',
      'Organization',
      'Service',
      'Stage',
      'Message',
      'Admin Notes',
    ];

    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((r) =>
        [
          r.reference_code,
          r.created_at,
          r.status,
          r.email_status,
          r.name,
          r.email,
          r.phone,
          r.organization,
          r.project_type,
          r.stage,
          r.message,
          r.admin_notes,
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="thozho-inquiries.csv"');
    return res.send(lines.join('\n'));
  });

  app.patch('/api/admin/inquiries/:id', requireAdminAuth, requireCsrfGuard, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid inquiry ID.' });
    }

    const nextStatus =
      typeof req.body?.status === 'string' && INQUIRY_STATUSES.includes(req.body.status)
        ? req.body.status
        : undefined;
    const nextNotes =
      typeof req.body?.adminNotes === 'string'
        ? sanitizeMultiline(req.body.adminNotes, FIELD_LIMITS.adminNotes)
        : undefined;

    if (nextStatus === undefined && nextNotes === undefined) {
      return res.status(400).json({ error: 'No valid fields to update.' });
    }

    const updated = repo.update(id, { status: nextStatus, adminNotes: nextNotes });
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    return res.json({ inquiry: updated });
  });

  app.delete('/api/admin/inquiries/:id', requireAdminAuth, requireCsrfGuard, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid inquiry ID.' });
    }
    const deleted = repo.remove(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    return res.json({ ok: true });
  });

  return app;
}
