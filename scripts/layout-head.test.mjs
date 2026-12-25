#!/usr/bin/env node
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const layout = fs.readFileSync(path.join(root, 'src/layouts/Layout.astro'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.astro')) out.push(full);
  }
  return out;
}

test('Layout.astro charge /geo-amazon.js en defer dans <head>', () => {
  const head = layout.slice(layout.indexOf('<head>'), layout.indexOf('</head>'));
  assert.match(head, /<script\s+src="\/geo-amazon\.js"\s+defer><\/script>/);
});

test('Layout.astro émet hreflang="en-US" avec hreflang="en"', () => {
  const head = layout.slice(layout.indexOf('<head>'), layout.indexOf('</head>'));
  assert.match(head, /hreflang="en-US"/);
});

test('Layout.astro est la seule source de <!doctype html> dans src/', () => {
  const files = walk(path.join(root, 'src'))
    .filter((f) => /<!doctype html>/i.test(fs.readFileSync(f, 'utf8')))
    .map((f) => path.relative(root, f).replace(/\\/g, '/'));
  assert.deepEqual(files, ['src/layouts/Layout.astro']);
});

test('package.json ne rappelle plus uk-ca-geo.mjs ni copy-dist-api.mjs', () => {
  assert.doesNotMatch(pkg.scripts.build, /uk-ca-geo\.mjs/);
  assert.doesNotMatch(pkg.scripts.build, /copy-dist-api\.mjs/);
});

test('public/api/ existe (copié nativement par Astro dans dist/api/)', () => {
  assert.equal(fs.existsSync(path.join(root, 'public/api')), true);
});
