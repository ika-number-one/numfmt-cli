export interface FormatOptions {
  decimals: number;
}

const MAX_DECIMALS = 10;

export function normalizeDecimals(value: number): number {
  if (!Number.isInteger(value)) {
    throw new RangeError('decimals must be an integer');
  }
  if (value < 0 || value > MAX_DECIMALS) {
    throw new RangeError(`decimals must be between 0 and ${MAX_DECIMALS}`);
  }
  return value;
}

export function formatNumber(input: number | string, options: FormatOptions = { decimals: 2 }): string {
  const decimals = normalizeDecimals(options.decimals);
  const raw = typeof input === 'number' ? input : Number(input.trim());

  if (!Number.isFinite(raw)) {
    throw new TypeError('value must be a finite number');
  }

  const fixed = Math.abs(raw).toFixed(decimals);
  const [integerPart, fractionPart] = fixed.split('.');
  const grouped = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const sign = raw < 0 ? '-' : '';
  return fractionPart ? `${sign}${grouped}.${fractionPart}` : `${sign}${grouped}`;
}
