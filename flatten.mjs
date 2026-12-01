// Preview-only: flatten dist into single files so no directory-index
// resolution is needed, and rewrite internal links to match.
import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'fs';
import { join, relative, dirname } from 'path';

const src = 'dist/client', out = 'preview';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const files = walk(src);
const pages = files.filter((f) => f.endsWith('.html'));

// route "/services/accessibility-testing" -> "services-accessibility-testing.html"
const flat = (route) => {
  const r = route.replace(/^\/+|\/+$/g, '');
  return r === '' ? 'index.html' : `${r.replace(/\//g, '-')}.html`;
};

const routeOf = (file) => '/' + relative(src, dirname(file)).replace(/\\/g, '/');

for (const file of pages) {
  let html = readFileSync(file, 'utf8');
  html = html.replace(/fetch\((["'])\/assistant-index\.json\1\)/g, 'fetch("assistant-index.json")');
  html = html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (m, attr, path) => {
    if (/^(https?:|mailto:|tel:|#)/.test(path)) return m;
    if (/\.[a-z0-9]{2,4}$/i.test(path)) return `${attr}="${path}"`;   // asset
    return `${attr}="${flat('/' + path)}"`;                            // page
  });
  writeFileSync(join(out, flat(routeOf(file))), html);
}

for (const f of files.filter((f) => !f.endsWith('.html'))) {
  const name = relative(src, f);
  // keep assistant-index.json at its own name so the fetch finds it
  copyFileSync(f, join(out, name === 'assistant-index.json' ? name : name.replace(/\//g, '-')));
}
console.log(readdirSync(out).join('\n'));
