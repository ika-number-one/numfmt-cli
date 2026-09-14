import test from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, run } from '../src/cli.ts';

test('parses a positional value and decimals flag', () => {
  const options = parseArgs(['1234.5', '--decimals', '1']);
  assert.equal(options.value, '1234.5');
  assert.equal(options.decimals, 1);
  assert.equal(options.help, false);
});

test('parses the equals form of decimals', () => {
  assert.equal(parseArgs(['7', '--decimals=0']).decimals, 0);
});

test('prints a formatted value', () => {
  let output = '';
  const code = run(['1234.5', '--decimals', '1'], (text) => {
    output += text;
  });
  assert.equal(code, 0);
  assert.equal(output, '1,234.5\n');
});

test('reports unknown options without throwing', () => {
  let output = '';
  const code = run(['10', '--wat'], (text) => {
    output += text;
  });
  assert.equal(code, 1);
  assert.match(output, /unknown option/);
});

test('requires exactly one number', () => {
  assert.throws(() => parseArgs([]), /exactly one number/);
});
