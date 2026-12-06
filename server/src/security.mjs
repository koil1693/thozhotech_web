import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 25,
  organization: 150,
  message: 2000,
  adminNotes: 1000,
  search: 100,
};

export const PROJECT_TYPES = [
  'Software Development',
  'Web Development',
  'Mobile Application Development',
  'Educational Technology Solutions',
  'Digital Transformation Consulting',
  'Cloud & Infrastructure Services',
  'Data Analytics & Intelligence',
  'Cybersecurity Solutions',
  'UI/UX Design',
  'Branding & Digital Presence',
  'General Consultation',
];

export const PROJECT_STAGES = [
  'New Platform / Idea',
  'Modernizing Existing Systems',
  'Scaling or Upgrading Infrastructure',
  'Ongoing Maintenance & Support',
];

const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{7,25}$/;

export function sanitizeSingleLine(value, maxLength) {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeMultiline(value, maxLength) {
  if (typeof value !== 'string') return '';
  const normalized = value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  // eslint-disable-next-line no-control-regex
  return normalized.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export function isValidEmail(email) {
  return Boolean(email) && email.length <= FIELD_LIMITS.email && EMAIL_PATTERN.test(email);
}

export function resolveAllowlistedValue(candidate, allowlist, fallback) {
  if (typeof candidate !== 'string') return fallback;
  return allowlist.includes(candidate) ? candidate : fallback;
}

export function validateContactBody(body) {
  const input = body && typeof body === 'object' ? body : {};

  if (typeof input.honeypot === 'string' && input.honeypot.trim().length > 0) {
    return { ok: false, errors: { form: 'Submission rejected.' } };
  }

  const name = sanitizeSingleLine(input.name, FIELD_LIMITS.name);
  const email = sanitizeSingleLine(input.email, FIELD_LIMITS.email);
  const phone = sanitizeSingleLine(input.phone ?? '', FIELD_LIMITS.phone);
  const organization = sanitizeSingleLine(input.organization ?? '', FIELD_LIMITS.organization);
  const message = sanitizeMultiline(input.message, FIELD_LIMITS.message);
  const projectType = resolveAllowlistedValue(input.projectType, PROJECT_TYPES, PROJECT_TYPES[0]);
  const stage = resolveAllowlistedValue(input.stage, PROJECT_STAGES, PROJECT_STAGES[0]);

  const errors = {};
  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phone.length > 0 && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief summary (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { name, email, phone, organization, projectType, stage, message },
  };
}

/**
 * Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) and quotes CSV cells safely.
 */
export function escapeCsvCell(value) {
  const str = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replaceAll('"', '""')}"`;
}

/**
 * Resolves a runtime JWT secret from env or generates & persists one inside the data volume.
 */
export function resolveJwtSecret(dataDir, envSecret) {
  if (envSecret && envSecret.trim().length >= 32) {
    return envSecret.trim();
  }
  const secretPath = path.join(dataDir, 'jwt.secret');
  if (fs.existsSync(secretPath)) {
    const existing = fs.readFileSync(secretPath, 'utf8').trim();
    if (existing.length >= 32) return existing;
  }
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const generated = crypto.randomBytes(48).toString('base64url');
  fs.writeFileSync(secretPath, generated, { mode: 0o600 });
  return generated;
}
