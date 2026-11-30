#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { version } = JSON.parse(
  await readFile(
    path.resolve(import.meta.dirname, '..', 'package.json'),
    'utf-8',
  ),
);

console.log({ version });
console.log(6);
