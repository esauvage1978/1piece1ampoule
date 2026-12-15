import { PRODUCTS } from '../content/products';

export type IntlStickyMarket = 'en' | 'uk' | 'ca';

const STICKY_PATHS = new Set([
  'articles/gu10-or-gu5-3',
  'articles/installing-led-strip',
  'tutorials/fix-led-fairy-lights-section-out',
]);

function pickAsin(path: string, market: IntlStickyMarket): string {
  if (path === 'articles/gu10-or-gu5-3') {
    if (market === 'uk') return 'B0F62SG8Z9';
    if (market === 'ca') return 'B073FT1QT2';
    return '';
  }
  if (path === 'articles/installing-led-strip') {
    if (market === 'uk') return 'B09TQZVFY7';
    if (market === 'ca') return 'B0B9WSBMH4';
    return 'B0B9WSBMH4';
  }
  if (path === 'tutorials/fix-led-fairy-lights-section-out') return 'B01ISAMUA6';
  return '';
}

export function intlStickyPick(path: string, market: IntlStickyMarket) {
  if (!STICKY_PATHS.has(path)) return null;
  const asin = pickAsin(path, market);
  if (!asin) return null;
  const prod = PRODUCTS[asin];
  if (!prod) return null;
  return {
    asin,
    product: prod.name,
    placement: `${path.replaceAll('/', '-')}-sticky`,
  };
}