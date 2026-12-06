import path from 'node:path';
import bcrypt from 'bcryptjs';
import { createApp } from './app.mjs';
import { openDatabase } from './db.mjs';
import { createMailer } from './mailer.mjs';
import { resolveJwtSecret } from './security.mjs';

const port = Number(process.env.PORT || 4000);
const dataDir = process.env.DATA_DIR || path.resolve(import.meta.dirname, '..', 'data');
const dbPath = process.env.DB_PATH || path.join(dataDir, 'inquiries.sqlite');
const isProduction = process.env.NODE_ENV === 'production';

const jwtSecret = resolveJwtSecret(dataDir, process.env.JWT_SECRET);

let adminPasswordHash = process.env.ADMIN_PASSWORD_HASH || '';
if (!adminPasswordHash && process.env.ADMIN_PASSWORD) {
  adminPasswordHash = bcrypt.hashSync(process.env.ADMIN_PASSWORD, 12);
}

const db = openDatabase(dbPath);
const mailer = createMailer();
const app = createApp({
  db,
  mailer,
  jwtSecret,
  adminPasswordHash,
  isProduction,
});

app.listen(port, '0.0.0.0', () => {
  console.log(`thozho-api listening on :${port} (db=${dbPath}, smtp=${mailer.isConfigured()})`);
});
