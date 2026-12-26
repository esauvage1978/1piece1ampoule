import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

function svgCount(html) {
  return (html.match(/<svg\b/gi) || []).length;
}

test('tsconfig.json exclut dist et dist*', () => {
  const ts = JSON.parse(read('tsconfig.json'));
  assert.ok(Array.isArray(ts.exclude));
  assert.ok(ts.exclude.includes('dist'));
  assert.ok(ts.exclude.includes('dist*'));
  assert.ok(ts.exclude.includes('node_modules'));
});

test('package.json lance run-pagefind en dernière étape du build', () => {
  const pkg = JSON.parse(read('package.json'));
  const build = pkg.scripts.build;
  assert.match(build, /node scripts\/run-pagefind\.mjs\s*$/);
});

test('composants recherche sans nouveau <svg>', () => {
  const header = read('src/components/Header.astro');
  assert.equal(svgCount(header), 1, 'Header garde un seul svg (.brand-mark)');

  const dialog = read('src/components/SiteSearchDialog.astro');
  const page = read('src/components/SiteSearchPage.astro');
  assert.equal(svgCount(dialog), 0);
  assert.equal(svgCount(page), 0);
});

test('Layout.astro — balisage Pagefind et SearchAction', () => {
  const layout = read('src/layouts/Layout.astro');
  assert.match(layout, /data-pagefind-body/);
  assert.match(layout, /data-pagefind-filter/);
  assert.match(layout, /data-pagefind-meta="image\[content\]"/);
  assert.match(layout, /@type': 'SearchAction'/);
  assert.match(layout, /search_term_string/);
});

test('les 8 routes de recherche existent', () => {
  const routes = [
    'src/pages/recherche.astro',
    'src/pages/en/search.astro',
    'src/pages/uk/search.astro',
    'src/pages/ca/search.astro',
    'src/pages/de/suche.astro',
    'src/pages/it/cerca.astro',
    'src/pages/es/buscar.astro',
    'src/pages/nl/zoeken.astro',
  ];
  for (const r of routes) {
    assert.ok(existsSync(join(root, r)), `manquant : ${r}`);
  }
});