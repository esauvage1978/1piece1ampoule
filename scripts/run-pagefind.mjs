#!/usr/bin/env node
/**
 * Indexation Pagefind du dossier de build statique (dernière étape de `npm run build`).
 * Sans `--force-language` : sous-index par langue (`<html lang>`).
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distArg = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'dist';
const distDir = resolve(root, distArg);
const binPath = join(root, 'node_modules', 'pagefind', 'lib', 'runner', 'bin.cjs');

if (!existsSync(distDir)) {
  console.error(`[run-pagefind] Dossier introuvable : ${distDir}`);
  process.exit(1);
}
if (!existsSync(binPath)) {
  console.error(`[run-pagefind] Binaire Pagefind introuvable : ${binPath}`);
  process.exit(1);
}

execFileSync(process.execPath, [binPath, '--site', distDir], { stdio: 'inherit' });