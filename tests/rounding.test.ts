import test from 'node:test';
import assert from 'node:assert/strict';
import { formatNumber } from '../src/format.ts';

test('rounding carries into a new thousands group', () => {
  assert.equal(formatNumber(999.999, { decimals: 2 }), '1,000.00');
});

test('rounding keeps the sign when carrying', () => {
  assert.equal(formatNumber(-999.999, { decimals: 2 }), '-1,000.00');
});
