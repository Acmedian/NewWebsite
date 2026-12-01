// Preview-only: rewrite root-absolute URLs to relative so the build can be
// served from a sub-path. Not used for the real deploy.
import { readdirSync, statSync, readFileSync, writeFileSync } from 'fs';
import { join, relative, dirname } from 'path';

const root = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

for (const file of walk(root).filter((f) => f.endsWith('.html'))) {
  const depth = relative(root, dirname(file)).split('/').filter(Boolean).length;
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  let html = readFileSync(file, 'utf8');
  html = html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (m, attr, path) => {
    if (path.startsWith('http') || path.startsWith('mailto') || path.startsWith('tel')) return m;
    return `${attr}="${prefix}${path}${path && !path.includes('.') && !path.endsWith('/') ? '/' : ''}"`;
  });
  writeFileSync(file, html);
}
console.log('relativised');
