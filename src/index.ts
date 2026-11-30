#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
import path from 'node:path';

import mri from 'mri';

const args = mri(process.argv.slice(2), {
  boolean: ['help', 'version'],
  alias: {
    h: 'help',
    v: 'version',
  },
});

const { version } = JSON.parse(
  await readFile(
    path.resolve(import.meta.dirname, '..', 'package.json'),
    'utf-8',
  ),
);

console.log({ version, args });
