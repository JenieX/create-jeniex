import mri from 'mri';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const templates = [
  {
    value: 'vue',
    label: 'Vue',
  },
  {
    value: 'react',
    label: 'React',
  },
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
