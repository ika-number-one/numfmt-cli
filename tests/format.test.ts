import test from 'node:test';
import assert from 'node:assert/strict';
import { formatNumber, normalizeDecimals } from '../src/format.ts';

test('groups thousands and keeps two decimals', () => {
  assert.equal(formatNumber(1234567.891, { decimals: 2 }), '1,234,567.89');
});

test('supports zero decimals', () => {
  assert.equal(formatNumber(1234.6, { decimals: 0 }), '1,235');
});

test('handles negative values', () => {
  assert.equal(formatNumber(-9876.5, { decimals: 1 }), '-9,876.5');
});

test('normalizes negative zero to zero', () => {
  assert.equal(formatNumber(-0, { decimals: 2 }), '0.00');
});

test('rejects non-finite input', () => {
  assert.throws(() => formatNumber(Number.NaN), /finite number/);
});

test('rejects decimal places outside the supported range', () => {
  assert.throws(() => normalizeDecimals(11), /between 0 and 10/);
});
