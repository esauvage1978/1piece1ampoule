/** Produits retenus pour 1 Pièce 1 Ampoule : ampoules, spots, rubans et luminaires. */
const TERMES = [
  'ampoule', 'led', 'luminaire', 'lampe', 'e27', 'e14', 'gu10', 'b22', 'spot', 'applique',
  'suspension', 'ruban', 'bulb', 'leuchtmittel', 'lampe',
];

export function concerneLeSite(nom) {
  const s = String(nom || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  return TERMES.some((mot) => s.includes(mot));
}

/** Produits hors thÃ¨me malgrÃ© un mot-clÃ© (chaussures, outillage, mobilier, vÃ©loâ€¦). */
const EXCLUS = [
  'mocassin', 'chaussure', 'sneaker', 'compresseur', 'tige de selle', 'porte-velo', 'porte velo',
  'sapin de noel', 'etagere', 'table de chevet', 'armoire', 'miroir', 'parasol', 'scie ',
  'microscop', 'manette', 'chauffage', 'powerbank',
];

export function horsTheme(nom) {
  const s = String(nom || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  return EXCLUS.some((mot) => s.includes(mot));
}