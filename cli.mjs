#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { compare } from './compare.mjs';
try {
  const args = process.argv.slice(2);
  const fields = args.length === 1 && args[0] === '-' ? readFileSync(0, 'utf8').trim().split(/\s+/) : args;
  if (fields.length !== 2) throw new Error('Usage: age-verdict GUESS CALIBRATION, or pipe two values into age-verdict -');
  console.log(JSON.stringify(compare(...fields)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
