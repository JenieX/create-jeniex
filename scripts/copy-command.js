import clipboard from 'clipboardy';
// import { Clipboard } from '@napi-rs/clipboard';
import { execSync } from 'node:child_process';

const hash = execSync('git rev-parse --short HEAD').toString().trim();

// const clipboard = new Clipboard();
// clipboard.setText('😅');
// console.log(clipboard.getText());

// await clipboard.write('🦄');
// console.log(await clipboard.read());

// clipboard.writeSync(
//   'pnpm dlx git+ssh://git@github.com/JenieX/create-jeniex.git#' + hash,
// );

clipboard.writeSync(`pnpm dlx github:JenieX/create-jeniex#${hash}`);

// console.log(clipboard.readSync());
