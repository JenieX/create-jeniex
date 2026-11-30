#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
// import path from 'node:path';

// import mri from 'mri';

// const args = mri(process.argv.slice(2), {
//   boolean: ['help', 'version'],
//   alias: {
//     h: 'help',
//     v: 'version',
//   },
// });

import * as p from '@clack/prompts';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cyan, green, red } from 'kolorist';
import { root, templates, parseArgs } from './utils.js';

const { version } = JSON.parse(
  await readFile(
    path.resolve(import.meta.dirname, '..', 'package.json'),
    'utf-8',
  ),
);

console.log({ version });

const args = parseArgs(process.argv.slice(2));

async function main() {
  p.intro(cyan('create-jeniex'));

  const projectName =
    args._[0] ||
    (await p.text({
      message: 'Project name:',
      placeholder: 'my-project',
      validate(value) {
        if (value === undefined || !value.trim()) {
          return 'Project name is required.';
        }
      },
    }));

  if (p.isCancel(projectName)) {
    p.cancel('Operation cancelled.');
    return;
  }

  const template = await p.select({
    message: 'Select a template:',
    options: templates,
  });

  if (p.isCancel(template)) {
    p.cancel('Operation cancelled.');
    return;
  }

  const targetDir = path.resolve(process.cwd(), projectName);
  const sourceDir = path.join(root, 'templates', template);

  console.log({
    targetDir,
    sourceDir,
  });

  let entries: string[] = [];

  try {
    entries = await fs.readdir(targetDir);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error;
    }
  }

  if (entries.length) {
    const overwrite = await p.confirm({
      message: `Directory "${projectName}" is not empty. Continue?`,
      initialValue: false,
    });

    if (p.isCancel(overwrite) || !overwrite) {
      p.cancel('Operation cancelled.');
      return;
    }
  }

  await fs.mkdir(targetDir, { recursive: true });

  await fs.cp(sourceDir, targetDir, {
    recursive: true,
    force: true,
  });

  const packageJsonPath = path.join(targetDir, 'package.json');

  try {
    const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf8'));

    packageJson.name = path.basename(targetDir);

    await fs.writeFile(
      packageJsonPath,
      `${JSON.stringify(packageJson, null, 2)}\n`,
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }

  p.log.success(`Created project at ${green(targetDir)}`);

  p.outro('Happy coding!');
}

main().catch((error: NodeJS.ErrnoException) => {
  p.log.error(red(error.message));
  process.exitCode = 1;
});
