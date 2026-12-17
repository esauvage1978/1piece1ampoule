#!/usr/bin/env node
import assert from 'node:assert/strict';
import {
  offrePourPagePays,
  passeSeuilBaisses,
  produitRetenuBaisses,
} from '../public/cron/baisses-filtres.mjs';

const hrefFr = 'https://www.awin1.com/cread.php?awinmid=1&awinaffid=1&ued=' + encodeURIComponent('https://shop.example.fr/p');
const hrefUs = 'https://www.awin1.com/cread.php?awinmid=1&awinaffid=1&ued=' + encodeURIComponent('https://us.shop.example.com/p');

assert.equal(offrePourPagePays({ href: hrefFr, devise: 'EUR', nom: 'croquettes chien' }, 'FR', 'Maxi Zoo BE'), false);
assert.equal(produitRetenuBaisses({ ratio: 0.12, href: hrefFr, devise: 'EUR', nom: 'croquettes chien' }, 'FR', 'Artsauna FR'), true);
assert.equal(passeSeuilBaisses({ ratio: 0.12 }), true);
assert.equal(produitRetenuBaisses({ ratio: 0.08, href: hrefFr, devise: 'EUR', nom: 'croquettes chien' }, 'FR', 'Artsauna FR'), false);
assert.equal(offrePourPagePays({ href: hrefUs, devise: 'USD', nom: 'dog food' }, 'FR', 'BLUETTI US'), false);
assert.equal(offrePourPagePays({ href: hrefFr, devise: 'EUR', langue: 'en', nom: 'cat litter' }, 'FR', 'Beatbot FR'), true);

console.log('baisses-filtres.test.mjs : 5 assertions OK');