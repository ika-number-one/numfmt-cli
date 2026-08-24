import { formatNumber, normalizeDecimals } from './format.ts';
import { pathToFileURL } from 'node:url';

export interface CliOptions {
  value: string | null;
  decimals: number;
  help: boolean;
}

const HELP = `Usage: numfmt <number> [--decimals N]

Format a number with locale-independent thousands separators.

Options:
  --decimals N   Decimal places, 0 through 10 (default: 2)
  -h, --help     Show this message
`;

export function parseArgs(argv: string[]): CliOptions {
  let decimals = 2;
  let help = false;
  const positionals: string[] = [];

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '-h' || arg === '--help') {
      help = true;
      continue;
    }
    if (arg === '--decimals') {
      const next = argv[index + 1];
      if (next === undefined) {
        throw new Error('--decimals needs a value');
      }
      decimals = normalizeDecimals(Number(next));
      index += 1;
      continue;
    }
    if (arg.startsWith('--decimals=')) {
      decimals = normalizeDecimals(Number(arg.slice('--decimals='.length)));
      continue;
    }
    if (arg.startsWith('-')) {
      throw new Error(`unknown option: ${arg}`);
    }
    positionals.push(arg);
  }

  if (help) {
    return { value: null, decimals, help: true };
  }
  if (positionals.length !== 1) {
    throw new Error('expected exactly one number');
  }
  return { value: positionals[0], decimals, help: false };
}

export function run(argv: string[], write: (text: string) => void = (text) => process.stdout.write(text)): number {
  try {
    const options = parseArgs(argv);
    if (options.help) {
      write(HELP);
      return 0;
    }
    write(`${formatNumber(options.value ?? '', { decimals: options.decimals })}\n`);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown error';
    write(`error: ${message}\n`);
    return 1;
  }
}

export function main(argv: string[] = process.argv.slice(2)): number {
  return run(argv);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main();
}
