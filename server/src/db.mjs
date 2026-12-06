import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const INQUIRY_STATUSES = ['new', 'in_progress', 'replied', 'archived'];

export function openDatabase(dbPath) {
  const dir = path.dirname(dbPath);
  if (dbPath !== ':memory:' && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      organization TEXT NOT NULL DEFAULT '',
      project_type TEXT NOT NULL,
      stage TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      email_status TEXT NOT NULL DEFAULT 'pending',
      admin_notes TEXT NOT NULL DEFAULT '',
      source_ip TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries (status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries (created_at DESC);
  `);

  return db;
}

export function createInquiryRepository(db) {
  const insertStmt = db.prepare(`
    INSERT INTO inquiries (
      reference_code, name, email, phone, organization,
      project_type, stage, message, status, email_status,
      admin_notes, source_ip, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, '', ?, ?, ?)
  `);

  const updateEmailStatusStmt = db.prepare(
    `UPDATE inquiries SET email_status = ?, updated_at = ? WHERE id = ?`
  );

  const getByIdStmt = db.prepare(`SELECT * FROM inquiries WHERE id = ?`);

  const updateInquiryStmt = db.prepare(`
    UPDATE inquiries
    SET status = ?, admin_notes = ?, updated_at = ?
    WHERE id = ?
  `);

  const deleteStmt = db.prepare(`DELETE FROM inquiries WHERE id = ?`);

  const countsStmt = db.prepare(`
    SELECT status, COUNT(*) as count
    FROM inquiries
    GROUP BY status
  `);

  return {
    create(record) {
      const now = new Date().toISOString();
      const rand = Math.floor(1000 + Math.random() * 9000);
      const refCode = `THZ-${now.slice(0, 10).replaceAll('-', '')}-${rand}`;
      const info = insertStmt.run(
        refCode,
        record.name,
        record.email,
        record.phone || '',
        record.organization || '',
        record.projectType,
        record.stage,
        record.message,
        record.emailStatus || 'pending',
        record.sourceIp || '',
        now,
        now
      );
      return getByIdStmt.get(Number(info.lastInsertRowid));
    },

    setEmailStatus(id, emailStatus) {
      updateEmailStatusStmt.run(emailStatus, new Date().toISOString(), id);
      return getByIdStmt.get(id);
    },

    getById(id) {
      return getByIdStmt.get(id);
    },

    list({ status, search, limit = 100, offset = 0 } = {}) {
      const clauses = [];
      const params = [];

      if (status && INQUIRY_STATUSES.includes(status)) {
        clauses.push('status = ?');
        params.push(status);
      }

      if (search) {
        const pattern = `%${search}%`;
        clauses.push(
          '(name LIKE ? OR email LIKE ? OR organization LIKE ? OR message LIKE ? OR reference_code LIKE ?)'
        );
        params.push(pattern, pattern, pattern, pattern, pattern);
      }

      const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
      const rows = db
        .prepare(
          `SELECT id, reference_code, name, email, phone, organization, project_type, stage, message, status, email_status, admin_notes, created_at, updated_at
           FROM inquiries
           ${whereSql}
           ORDER BY id DESC
           LIMIT ? OFFSET ?`
        )
        .all(...params, limit, offset);

      return rows;
    },

    getCounts() {
      const counts = { all: 0, new: 0, in_progress: 0, replied: 0, archived: 0 };
      for (const row of countsStmt.all()) {
        if (row.status in counts) {
          counts[row.status] = Number(row.count);
        }
        counts.all += Number(row.count);
      }
      return counts;
    },

    update(id, { status, adminNotes }) {
      const existing = getByIdStmt.get(id);
      if (!existing) return null;
      const nextStatus = status ?? existing.status;
      const nextNotes = adminNotes !== undefined ? adminNotes : existing.admin_notes;
      updateInquiryStmt.run(nextStatus, nextNotes, new Date().toISOString(), id);
      return getByIdStmt.get(id);
    },

    remove(id) {
      const result = deleteStmt.run(id);
      return result.changes > 0;
    },
  };
}
