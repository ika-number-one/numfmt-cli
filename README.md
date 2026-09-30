# numfmt-cli

A small TypeScript CLI for formatting numbers with locale-independent thousands separators. It keeps the output stable across machines by avoiding locale detection and by using a fixed decimal count.

## Motivation

The command is useful when logs, fixtures, or documentation need readable numbers without depending on the host locale. This project is intentionally small: one formatter module, one command wrapper, and tests that describe the expected behavior.

## What it does

- Groups the integer part with commas.
- Rounds to the requested number of decimal places.
- Accepts positive, negative, and zero values.
- Supports `--decimals` values from 0 through 10.
- Returns a non-zero exit code and a short error message for invalid input.

## Usage

```
node --experimental-strip-types src/cli.ts 1234567.891 --decimals 2
# 1,234,567.89
```

The same command is available through npm:

```
npm start -- 1234567.891 --decimals 2
```

## Edge cases

- Rounding can carry into the grouped part: `999.999` with two decimals becomes `1,000.00`.
- Negative zero prints as `0.00`, not `-0.00`.
- Non-finite values and decimal counts outside the supported range are rejected.
- The formatter does not parse localized input, currency symbols, or arbitrary-precision decimals.

## Development

```
npm test
```

The tests use `node:test` and `node:assert/strict`. There are no npm dependencies. Run `npm run check` to syntax-check the TypeScript entry points.

## Limitations

This is a display helper, not a full internationalization layer. It always uses commas for grouping and a dot for the decimal point. See the MIT license for reuse terms.
