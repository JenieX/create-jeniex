import { execSync } from 'node:child_process';

const hash = execSync('git rev-parse --short HEAD').toString().trim();

console.log(
  'pnpm dlx git+ssh://git@github.com/JenieX/create-jeniex.git#' + hash,
);
