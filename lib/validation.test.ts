import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCookieConsent, validateEnquiry, wordCount } from './validation';

test('validateEnquiry rejects empty required fields', () => {
  const result = validateEnquiry({
    name: '',
    email: '',
    message: '',
    consent: false,
  });
  assert.equal(result.valid, false);
  assert.equal(result.spam, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
  assert.ok(result.errors.consent);
});

test('validateEnquiry detects honeypot spam silently', () => {
  const result = validateEnquiry({
    name: 'Test User',
    email: 'test@example.com',
    message: 'Looking for a custom ERP quote for our warehouse.',
    consent: true,
    website: 'https://spam-link.example',
  });
  assert.equal(result.valid, false);
  assert.equal(result.spam, true);
  assert.deepEqual(result.errors, {});
});

test('validateEnquiry accepts valid enquiry and normalises email', () => {
  const result = validateEnquiry({
    name: '  Aarav Patel  ',
    email: '  AARAV@Company.co.uk ',
    phone: '+44 20 7946 0000',
    message: 'We need a custom ERP linking sales, stock, and VAT invoicing.',
    consent: true,
  });
  assert.equal(result.valid, true);
  assert.equal(result.spam, false);
  assert.equal(result.sanitized.name, 'Aarav Patel');
  assert.equal(result.sanitized.email, 'aarav@company.co.uk');
});

test('validateEnquiry rejects invalid email and short message', () => {
  const result = validateEnquiry({
    name: 'Sam',
    email: 'not-an-email',
    phone: 'abc',
    message: 'Hi',
    consent: true,
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.message);
});

test('parseCookieConsent handles valid and unknown values', () => {
  assert.equal(parseCookieConsent('accepted'), 'accepted');
  assert.equal(parseCookieConsent('essential'), 'essential');
  assert.equal(parseCookieConsent('other'), null);
  assert.equal(parseCookieConsent(null), null);
});

test('wordCount counts whitespace-separated words accurately', () => {
  assert.equal(wordCount(''), 0);
  assert.equal(wordCount('  One   two\nthree\tfour '), 4);
});
