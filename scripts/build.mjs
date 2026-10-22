// Copy only runtime files; preserve existing dist files (no deletions).
import { cpSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = join(root, 'dist');
mkdirSync(distDir, { recursive: true });
for (const name of ['index.html', 'demo.html', 'parking-utils.js', 'manifest.json', 'sw.js',
  'marketing.html', 'privacy-policy.html', 'terms.html', 'icon-192.png', 'icon-512.png', 'og.png']) {
  cpSync(join(root, name), join(distDir, name));
}
console.log('Built static app into ' + distDir);
