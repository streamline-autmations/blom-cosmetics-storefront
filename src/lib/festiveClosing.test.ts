import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closingPhase } from './festiveClosing';

const at = (iso: string) => closingPhase(Date.parse(iso));

test('announces the closure before 20 December (SAST)', () => {
  assert.equal(at('2026-12-15T09:00:00+02:00'), 'before');
  assert.equal(at('2026-12-19T23:59:59+02:00'), 'before');
});

test('is closed from 20 December up to the end of 28 December (SAST)', () => {
  assert.equal(at('2026-12-20T00:00:00+02:00'), 'closed');
  assert.equal(at('2026-12-19T22:30:00Z'), 'closed'); // 00:30 on the 20th in SAST
  assert.equal(at('2026-12-28T23:59:59+02:00'), 'closed');
});

test('stops showing once the shop re-opens on 29 December', () => {
  assert.equal(at('2026-12-29T00:00:00+02:00'), null);
  assert.equal(at('2027-01-05T10:00:00+02:00'), null);
});
