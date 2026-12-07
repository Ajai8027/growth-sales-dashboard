import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(root, 'dist-offline');
const outputDir = join(root, 'offline');
const outputFile = join(outputDir, 'index.html');
const htmlFile = join(distDir, 'index.html');

if (!existsSync(htmlFile)) {
  throw new Error('Missing dist-offline/index.html. Run the offline Vite build first.');
}

const readAsset = (reference) =>
  readFileSync(join(distDir, reference.replace(/^\.?\//, '')), 'utf8');

const svg = readFileSync(join(root, 'public', 'growth-mark.svg'));
const logoDataUri = `data:image/svg+xml;base64,${svg.toString('base64')}`;

let html = readFileSync(htmlFile, 'utf8');

html = html.replace(/<link[^>]+rel="modulepreload"[^>]*>/g, '');

html = html.replace(/<link[^>]+rel="stylesheet"[^>]*>/g, (tag) => {
  const href = tag.match(/href="([^"]+)"/)?.[1];
  if (!href) {
    return tag;
  }
  const css = readAsset(href).replace(/<\/style/gi, '<\\/style');
  return `<style>\n${css}\n</style>`;
});

let inlineScript = '';

html = html.replace(
  /<script[^>]*src="([^"]+)"[^>]*><\/script>/g,
  (_tag, src) => {
    const js = readAsset(src).replace(/<\/script/gi, '<\\/script');
    inlineScript += `<script>\n${js}\n</script>\n`;
    return '';
  },
);

if (inlineScript) {
  html = html.replace('</body>', `${inlineScript}  </body>`);
}

html = html
  .replaceAll('./growth-mark.svg', logoDataUri)
  .replaceAll('/growth-mark.svg', logoDataUri)
  .replaceAll('growth-mark.svg', logoDataUri);

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, html, 'utf8');
rmSync(distDir, { recursive: true, force: true });

const sizeKb = (Buffer.byteLength(html) / 1024).toFixed(1);
console.log(`Offline build written to ${outputFile}`);
console.log(`Single-file size: ${sizeKb} kB`);
