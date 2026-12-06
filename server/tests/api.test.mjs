import assert from 'node:assert/strict';
import test from 'node:test';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.mjs';
import { openDatabase } from '../src/db.mjs';
import { escapeCsvCell } from '../src/security.mjs';

async function startTestServer() {
  const db = openDatabase(':memory:');
  const sentEmails = [];
  const mailer = {
    isConfigured: () => true,
    async sendInquiryNotification(inquiry) {
      sentEmails.push(inquiry);
      return { status: 'sent' };
    },
  };
  const adminPasswordHash = bcrypt.hashSync('CorrectHorseBattery99!', 8);
  const app = createApp({
    db,
    mailer,
    jwtSecret: 'test-jwt-secret-must-be-at-least-32-characters-long',
    adminPasswordHash,
    isProduction: false,
  });

  const server = await new Promise((resolve, reject) => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    instance.on('error', reject);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  return { server, baseUrl, db, sentEmails };
}

test('escapeCsvCell neutralizes spreadsheet formula injection', () => {
  assert.equal(escapeCsvCell('=CMD|calc'), '"\'=CMD|calc"');
  assert.equal(escapeCsvCell('+123'), '"\'+123"');
  assert.equal(escapeCsvCell('-123'), '"\'-123"');
  assert.equal(escapeCsvCell('@SUM(A1)'), '"\'@SUM(A1)"');
  assert.equal(escapeCsvCell('Normal "Text"'), '"Normal ""Text"""');
});

test('contact submission, admin auth, CSRF guard, CRUD, and CSV export work end-to-end', async () => {
  const { server, baseUrl, db, sentEmails } = await startTestServer();

  try {
    // 1. Unauthenticated admin check fails
    const unauthRes = await fetch(`${baseUrl}/api/admin/inquiries`);
    assert.equal(unauthRes.status, 401);

    // 2. Honeypot submission rejected
    const spamRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Spam Bot',
        email: 'bot@example.com',
        projectType: 'Web Development',
        stage: 'New Platform / Idea',
        message: 'Spam message payload here',
        honeypot: 'http://spam.example',
      }),
    });
    assert.equal(spamRes.status, 400);

    // 3. Valid contact submission persists to SQLite and triggers mailer
    const createRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '=Kavitha Raj',
        email: 'kavitha@school.edu.in',
        phone: '+91 98765 43210',
        organization: 'St. Xavier School',
        projectType: 'Educational Technology Solutions',
        stage: 'New Platform / Idea',
        message: 'We need an online admission and LMS portal for our campus.',
      }),
    });
    assert.equal(createRes.status, 201);
    const createdJson = await createRes.json();
    assert.equal(createdJson.ok, true);
    assert.ok(createdJson.inquiry.referenceCode.startsWith('THZ-'));
    assert.equal(createdJson.inquiry.emailStatus, 'sent');
    assert.equal(sentEmails.length, 1);

    // 4. Wrong admin password rejected
    const badLogin = await fetch(`${baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'wrong-password' }),
    });
    assert.equal(badLogin.status, 401);

    // 5. Valid admin login sets HttpOnly cookie
    const goodLogin = await fetch(`${baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'CorrectHorseBattery99!' }),
    });
    assert.equal(goodLogin.status, 200);
    const setCookie = goodLogin.headers.get('set-cookie');
    assert.ok(setCookie && setCookie.includes('thozho_admin_token='));
    assert.ok(setCookie.toLowerCase().includes('httponly'));
    const cookieHeader = setCookie.split(';')[0];

    // 6. List inquiries with cookie
    const listRes = await fetch(`${baseUrl}/api/admin/inquiries`, {
      headers: { Cookie: cookieHeader },
    });
    assert.equal(listRes.status, 200);
    const listData = await listRes.json();
    assert.equal(listData.counts.new, 1);
    assert.equal(listData.inquiries.length, 1);
    const inquiryId = listData.inquiries[0].id;

    // 7. PATCH without X-Requested-With fails CSRF guard
    const csrfBlocked = await fetch(`${baseUrl}/api/admin/inquiries/${inquiryId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ status: 'in_progress' }),
    });
    assert.equal(csrfBlocked.status, 403);

    // 8. PATCH with X-Requested-With updates status & notes
    const patchOk = await fetch(`${baseUrl}/api/admin/inquiries/${inquiryId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        Cookie: cookieHeader,
      },
      body: JSON.stringify({
        status: 'replied',
        adminNotes: 'Called principal; scheduled demo for Monday.',
      }),
    });
    assert.equal(patchOk.status, 200);
    const patchJson = await patchOk.json();
    assert.equal(patchJson.inquiry.status, 'replied');
    assert.equal(patchJson.inquiry.admin_notes, 'Called principal; scheduled demo for Monday.');

    // 9. CSV export neutralizes leading '=' in name
    const csvRes = await fetch(`${baseUrl}/api/admin/inquiries/export.csv`, {
      headers: { Cookie: cookieHeader },
    });
    assert.equal(csvRes.status, 200);
    const csvText = await csvRes.text();
    assert.equal(csvText.includes('"\'=Kavitha Raj"'), true);

    // 10. DELETE inquiry
    const delRes = await fetch(`${baseUrl}/api/admin/inquiries/${inquiryId}`, {
      method: 'DELETE',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Cookie: cookieHeader,
      },
    });
    assert.equal(delRes.status, 200);
  } finally {
    server.close();
    db.close();
  }
});
