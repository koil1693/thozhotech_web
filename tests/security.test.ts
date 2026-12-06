import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  buildSafeMailtoUrl,
  FIELD_LIMITS,
  isValidEmail,
  PROJECT_STAGES,
  PROJECT_TYPES,
  resolveAllowlistedValue,
  sanitizeMultiline,
  sanitizeSingleLine,
  validateInquiryPayload,
} from '../src/utils/security.ts';

const ROOT = path.resolve(import.meta.dirname, '..');

test('sanitizeSingleLine strips CR/LF and control chars and enforces length cap', () => {
  const dirty = 'Jane\r\nBcc: attacker@evil.test\x00\x07  Doe';
  const cleaned = sanitizeSingleLine(dirty, 30);
  assert.equal(cleaned.includes('\r'), false);
  assert.equal(cleaned.includes('\n'), false);
  assert.equal(cleaned.includes('\0'), false);
  assert.ok(cleaned.length <= 30);
});

test('sanitizeMultiline preserves standard newlines but strips null/control bytes', () => {
  const dirty = 'Line 1\r\nLine 2\x00\x07';
  assert.equal(sanitizeMultiline(dirty, FIELD_LIMITS.message), 'Line 1\nLine 2');
});

test('isValidEmail rejects malformed and oversized addresses', () => {
  assert.equal(isValidEmail('user@example.com'), true);
  assert.equal(isValidEmail('bad email@example.com'), false);
  assert.equal(isValidEmail('user@localhost'), false);
  assert.equal(isValidEmail(`${'a'.repeat(250)}@example.com`), false);
});

test('resolveAllowlistedValue falls back when query param is untrusted', () => {
  assert.equal(
    resolveAllowlistedValue('<script>alert(1)</script>', PROJECT_TYPES, PROJECT_TYPES[0]),
    PROJECT_TYPES[0]
  );
  assert.equal(
    resolveAllowlistedValue('Educational Technology Solutions', PROJECT_TYPES, PROJECT_TYPES[0]),
    'Educational Technology Solutions'
  );
});

test('validateInquiryPayload rejects honeypot submissions, invalid phone, and invalid fields', () => {
  const botAttempt = validateInquiryPayload({
    name: 'Bot',
    email: 'bot@example.com',
    phone: '',
    organization: 'Spam Co',
    projectType: PROJECT_TYPES[0],
    stage: PROJECT_STAGES[0],
    message: 'Automated spam payload',
    honeypot: 'https://spam.example',
  });
  assert.equal(botAttempt.ok, false);

  const invalid = validateInquiryPayload({
    name: 'A',
    email: 'invalid',
    phone: 'abc<script>',
    organization: '',
    projectType: 'Untrusted',
    stage: 'Untrusted',
    message: 'short',
  });
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.ok(invalid.errors.name);
    assert.ok(invalid.errors.email);
    assert.ok(invalid.errors.phone);
    assert.ok(invalid.errors.message);
  }
});

test('buildSafeMailtoUrl produces encoded mailto URI without raw CRLF', () => {
  const result = validateInquiryPayload({
    name: 'Arun\r\nInjected',
    email: 'arun@example.com',
    phone: '+91 98765 43210',
    organization: 'Acme School',
    projectType: 'Educational Technology Solutions',
    stage: PROJECT_STAGES[0],
    message: 'Looking for an LMS and admission management system for our campus.',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    const uri = buildSafeMailtoUrl('thozhotech@gmail.com', result.data);
    assert.ok(uri.startsWith('mailto:thozhotech@gmail.com?subject='));
    assert.equal(uri.includes('\r'), false);
    assert.equal(uri.includes('\n'), false);
  }
});

test('build output and source satisfy static security hygiene checks', () => {
  const distDir = path.join(ROOT, 'dist');
  assert.equal(fs.existsSync(distDir), true, 'dist directory must exist after build');

  const files = fs.readdirSync(distDir, { recursive: true }).map(String);
  const sourceMaps = files.filter((f) => f.endsWith('.map'));
  assert.deepEqual(sourceMaps, [], 'production dist must not contain source maps');

  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.equal(indexHtml.includes('fonts.googleapis.com'), false, 'no external Google Fonts CDN');
  assert.equal(indexHtml.includes('strict-origin-when-cross-origin'), true);
  assert.equal(indexHtml.includes('rel="canonical" href="https://thozho.tech/"'), true);
  assert.equal(indexHtml.includes('application/ld+json'), true);

  assert.equal(fs.existsSync(path.join(distDir, 'sitemap.xml')), true, 'sitemap.xml must exist');
  assert.equal(fs.existsSync(path.join(distDir, 'og-image.png')), true, 'og-image.png must exist');
  assert.equal(fs.existsSync(path.join(distDir, '404.html')), true, '404.html must exist');

  const solutionsHtml = fs.readFileSync(path.join(distDir, 'solutions', 'index.html'), 'utf8');
  assert.equal(
    solutionsHtml.includes('rel="canonical" href="https://thozho.tech/solutions"'),
    true,
    'solutions page must have canonical link'
  );
  assert.equal(solutionsHtml.includes('FAQPage'), true, 'solutions page must have FAQPage JSON-LD');

  const notFoundHtml = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
  assert.equal(notFoundHtml.includes('noindex, nofollow'), true, '404 page must be noindex');

  const srcFiles = fs
    .readdirSync(path.join(ROOT, 'src'), { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.ts') || f.endsWith('.tsx'));

  for (const rel of srcFiles) {
    const content = fs.readFileSync(path.join(ROOT, 'src', rel), 'utf8');
    assert.equal(content.includes('dangerouslySetInnerHTML'), false, `unsafe HTML in ${rel}`);
    assert.equal(/\beval\s*\(/.test(content), false, `eval found in ${rel}`);
  }
});
