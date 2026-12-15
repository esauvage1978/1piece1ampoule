import type { EnMarket } from './en-market-adapt';

export const INTL_CTA_FILTER_PATHS = new Set([
  'articles/gu10-or-gu5-3',
  'articles/installing-led-strip',
]);

const ALLOWED: Record<string, Record<EnMarket, ReadonlySet<string>>> = {
  'articles/gu10-or-gu5-3': {
    uk: new Set(['B0F62SG8Z9', 'B073FT1QT2', 'B08R6V74XD']),
    ca: new Set(['B073FT1QT2']),
    en: new Set(),
  },
  'articles/installing-led-strip': {
    uk: new Set(['B09TQZVFY7', 'B08P8T8LN1']),
    ca: new Set(['B0B9WSBMH4']),
    en: new Set(['B0B9WSBMH4']),
  },
};

const EN_AMZ =
  /<a\s[^>]*class="en-amz"[^>]*data-asin="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi;
const QUICK_TABLE = /<table class="en-quick-compare">[\s\S]*?<\/table>/i;
const COMPARE_H2 = /<h2 id="comparatif-rapide">[\s\S]*?<\/h2>\s*/i;

function stripUnauthorizedEnAmz(html: string, allowed: ReadonlySet<string>): string {
  return html.replace(EN_AMZ, (full, asin: string) => (allowed.has(asin) ? full : ''));
}

function tidyQuickCompareTable(html: string): string {
  const tableMatch = html.match(QUICK_TABLE);
  if (!tableMatch) return html;

  let table = tableMatch[0];
  let empty = false;

  table = table.replace(/<tbody>([\s\S]*?)<\/tbody>/i, (_, tbody: string) => {
    const rows = tbody.match(/<tr>[\s\S]*?<\/tr>/gi) ?? [];
    const kept = rows.filter((row) => /<a\s[^>]*class="en-amz"/i.test(row));
    if (kept.length === 0) {
      empty = true;
      return '<tbody></tbody>';
    }
    const fixed = kept.map((row, i) => {
      let r = row.replace(/<span class="en-our-pick">Our pick<\/span>\s*/gi, '');
      if (i === 0) {
        r = r.replace(/<th>/i, '<th><span class="en-our-pick">Our pick</span> ');
      }
      return r;
    });
    return `<tbody>${fixed.join('')}</tbody>`;
  });

  if (empty) {
    return html.replace(COMPARE_H2, '').replace(QUICK_TABLE, '');
  }
  return html.replace(QUICK_TABLE, table);
}

/** Filtre CTA Amazon pour les 2 articles EN/UK/CA ciblés par le brief. */
export function filterIntlCta(path: string, market: EnMarket, html: string): string {
  if (!INTL_CTA_FILTER_PATHS.has(path)) return html;
  const allowed = ALLOWED[path]?.[market];
  if (!allowed) return html;
  const stripped = stripUnauthorizedEnAmz(html, allowed);
  return tidyQuickCompareTable(stripped);
}