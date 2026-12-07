import { copyFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(root, 'dist');
const source = join(distDir, 'app.html');
const target = join(distDir, 'index.html');

if (!existsSync(source)) {
  throw new Error('Missing dist/app.html. Run the Vite build first.');
}

copyFileSync(source, target);
rmSync(source);

console.log('Production build finalized at dist/index.html');