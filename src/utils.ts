import mri from 'mri';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const templates = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue' },
];

function parseArgs(args: string[]) {
  return mri(args, {
    alias: {
      t: 'template',
      h: 'help',
    },
    boolean: ['help'],
  });
}

export { root, templates, parseArgs };
