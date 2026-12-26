// Pages « Marque ».
export type Marque = { slug: string; name: string; aliases: string[]; type: string; produits: string; garantie: string; avis: string; promoMid?: number };
export const MARQUES: Marque[] = [
  { slug: 'philips-hue', name: 'Philips Hue', aliases: ['Philips Hue'], type: 'Fabricant (éclairage connecté)', produits: '3 ampoules E27 connectées', garantie: '2 ans fabricant', avis: 'La référence pour un éclairage connecté évolutif ; IRC 80 seulement.' },
  { slug: 'osram-ledvance', name: 'OSRAM (LEDVANCE)', aliases: ['Osram', 'OSRAM'], type: 'Fabricant + boutique partenaire', produits: 'Ampoule radar Star A75 + boutique officielle', garantie: '3 à 5 ans selon la gamme (lampes)', avis: 'Fiches techniques complètes et garanties longues sur les gammes listées.', promoMid: 98739 },
  { slug: 'luminaire-fr', name: 'Luminaire.fr', aliases: [], type: 'Marchand partenaire', produits: 'Catalogue luminaires, ampoules, extérieur', garantie: 'Retour 30 jours + garanties fabricants', avis: 'Très large choix multimarque ; retours à vos frais.', promoMid: 7498 },
  { slug: 'steinel', name: 'Steinel', aliases: ['STEINEL', 'Steinel'], type: 'Fabricant (détecteurs, extérieur)', produits: '5 produits (applique solaire, détecteurs, applique)', garantie: '3 ans fabricant (5 ans XLED home)', avis: 'Le spécialiste des détecteurs ; lisez bien le rôle de chaque produit.' },
  { slug: 'tapo', name: 'Tapo (TP-Link)', aliases: ['Tapo'], type: 'Fabricant (connecté Wi-Fi)', produits: 'Ampoule Wi-Fi L530E (seule ou par 2)', garantie: '2 ans TP-Link France', avis: 'Le moins cher pour débuter sans pont ; classe F.' },
  { slug: 'imalent', name: 'Imalent', aliases: ['Imalent', 'IMALENT'], type: 'Fabricant (lampes torches LED)', produits: 'Test GR35 (torche 4 en 1 + coffret)', garantie: 'À confirmer auprès du vendeur', avis: 'Torche puissante et simple d’emploi ; notice pas toujours en français.' },
];
/** Libellés du tableau « Marques » par langue (fr = valeurs ci-dessus ; uk et ca réutilisent en). */
type MarqueTxt = Pick<Marque, 'type' | 'produits' | 'garantie' | 'avis'>;
export const MARQUES_I18N: Record<'en' | 'de' | 'es' | 'it' | 'nl', Record<string, MarqueTxt>> = {
  en: {
    'philips-hue': { type: 'Manufacturer (smart lighting)', produits: '3 connected E27 bulbs', garantie: '2-year manufacturer warranty', avis: 'The benchmark for expandable smart lighting; CRI 80 only.' },
    'osram-ledvance': { type: 'Manufacturer + partner shop', produits: 'Star A75 radar bulb + official shop', garantie: '3 to 5 years depending on the range (lamps)', avis: 'Complete datasheets and long warranties on the ranges listed.' },
    'luminaire-fr': { type: 'Partner retailer', produits: 'Catalogue of light fittings, bulbs and outdoor lighting', garantie: '30-day returns + manufacturer warranties', avis: 'Very wide multi-brand choice; return shipping at your expense.' },
    steinel: { type: 'Manufacturer (sensors, outdoor)', produits: '5 products (solar wall light, sensors, wall light)', garantie: '3-year manufacturer warranty (5 years on XLED home)', avis: 'The sensor specialist; read each product’s role carefully.' },
    tapo: { type: 'Manufacturer (Wi-Fi smart lighting)', produits: 'L530E Wi-Fi bulb (single or 2-pack)', garantie: '2-year TP-Link France warranty', avis: 'The cheapest way to start without a hub; energy class F.' },
    imalent: { type: 'Manufacturer (LED torches)', produits: 'GR35 test (4-in-1 torch + case)', garantie: 'To be confirmed with the seller', avis: 'Powerful, easy-to-use torch; the instructions are not always available in French.' },
  },
  de: {
    'philips-hue': { type: 'Hersteller (vernetzte Beleuchtung)', produits: '3 vernetzte E27-Lampen', garantie: '2 Jahre Herstellergarantie', avis: 'Die Referenz für erweiterbare smarte Beleuchtung; nur CRI 80.' },
    'osram-ledvance': { type: 'Hersteller + Partnershop', produits: 'Radar-Lampe Star A75 + offizieller Shop', garantie: '3 bis 5 Jahre je nach Serie (Lampen)', avis: 'Vollständige Datenblätter und lange Garantien für die aufgeführten Serien.' },
    'luminaire-fr': { type: 'Partnerhändler', produits: 'Katalog mit Leuchten, Lampen und Außenbeleuchtung', garantie: '30 Tage Rückgaberecht + Herstellergarantien', avis: 'Sehr große Multimarken-Auswahl; Rücksendung auf eigene Kosten.' },
    steinel: { type: 'Hersteller (Sensoren, Außenbereich)', produits: '5 Produkte (Solar-Wandleuchte, Sensoren, Wandleuchte)', garantie: '3 Jahre Herstellergarantie (5 Jahre bei XLED home)', avis: 'Der Spezialist für Bewegungsmelder; lesen Sie die Rolle jedes Produkts genau.' },
    tapo: { type: 'Hersteller (WLAN-Beleuchtung)', produits: 'WLAN-Lampe L530E (einzeln oder im 2er-Pack)', garantie: '2 Jahre Garantie über TP-Link Frankreich', avis: 'Der günstigste Einstieg ohne Bridge; Energieklasse F.' },
  },
  es: {
    'philips-hue': { type: 'Fabricante (iluminación conectada)', produits: '3 bombillas E27 conectadas', garantie: '2 años de garantía del fabricante', avis: 'La referencia en iluminación conectada ampliable; solo IRC 80.' },
    'osram-ledvance': { type: 'Fabricante + tienda asociada', produits: 'Bombilla con radar Star A75 + tienda oficial', garantie: '3 a 5 años según la gama (lámparas)', avis: 'Fichas técnicas completas y garantías largas en las gamas indicadas.' },
    'luminaire-fr': { type: 'Comercio asociado', produits: 'Catálogo de luminarias, bombillas y alumbrado exterior', garantie: 'Devolución en 30 días + garantías del fabricante', avis: 'Muy amplia oferta multimarca; la devolución corre por tu cuenta.' },
    steinel: { type: 'Fabricante (detectores, exterior)', produits: '5 productos (aplique solar, detectores, aplique)', garantie: '3 años de garantía del fabricante (5 años en XLED home)', avis: 'El especialista en detectores; lee bien la función de cada producto.' },
    tapo: { type: 'Fabricante (conectado por Wi-Fi)', produits: 'Bombilla Wi-Fi L530E (sola o en pack de 2)', garantie: '2 años de garantía de TP-Link Francia', avis: 'La más barata para empezar sin puente; clase F.' },
  },
  it: {
    'philips-hue': { type: 'Produttore (illuminazione connessa)', produits: '3 lampadine E27 connesse', garantie: '2 anni di garanzia del produttore', avis: 'Il riferimento per l’illuminazione connessa espandibile; solo CRI 80.' },
    'osram-ledvance': { type: 'Produttore + negozio partner', produits: 'Lampadina radar Star A75 + negozio ufficiale', garantie: 'Da 3 a 5 anni a seconda della gamma (lampade)', avis: 'Schede tecniche complete e garanzie lunghe sulle gamme elencate.' },
    'luminaire-fr': { type: 'Rivenditore partner', produits: 'Catalogo di lampadari, lampadine e illuminazione da esterni', garantie: 'Reso entro 30 giorni + garanzie dei produttori', avis: 'Vastissima scelta multimarca; spese di reso a carico tuo.' },
    steinel: { type: 'Produttore (sensori, esterni)', produits: '5 prodotti (applique solare, sensori, applique)', garantie: '3 anni di garanzia del produttore (5 anni su XLED home)', avis: 'Lo specialista dei sensori; leggi bene il ruolo di ogni prodotto.' },
    tapo: { type: 'Produttore (connesso Wi-Fi)', produits: 'Lampadina Wi-Fi L530E (singola o in confezione da 2)', garantie: '2 anni di garanzia TP-Link Francia', avis: 'La più economica per iniziare senza bridge; classe F.' },
  },
  nl: {
    'philips-hue': { type: 'Fabrikant (slimme verlichting)', produits: '3 slimme E27-lampen', garantie: '2 jaar fabrieksgarantie', avis: 'Het referentiemerk voor uitbreidbare slimme verlichting; alleen CRI 80.' },
    'osram-ledvance': { type: 'Fabrikant + partnerwinkel', produits: 'Star A75 radar-lamp + officiële winkel', garantie: '3 tot 5 jaar afhankelijk van de serie (lampen)', avis: 'Volledige technische fiches en lange garanties op de genoemde series.' },
    'luminaire-fr': { type: 'Partnerwinkel', produits: 'Catalogus armaturen, lampen en buitenverlichting', garantie: '30 dagen retour + fabrieksgaranties', avis: 'Zeer brede multimerkenkeuze; retourverzending op eigen kosten.' },
    steinel: { type: 'Fabrikant (sensoren, buiten)', produits: '5 producten (solar wandlamp, sensoren, wandlamp)', garantie: '3 jaar fabrieksgarantie (5 jaar op XLED home)', avis: 'De specialist in bewegingsdetectie; lees goed de rol van elk product.' },
    tapo: { type: 'Fabrikant (Wi-Fi slimme verlichting)', produits: 'Wi-Fi-lamp L530E (enkel of 2-pack)', garantie: '2 jaar garantie via TP-Link Frankrijk', avis: 'De goedkoopste instap zonder hub; energieklasse F.' },
  },
};
export const marquesFor = (lang: string): Marque[] => {
  const k = lang === 'uk' || lang === 'ca' ? 'en' : lang;
  const dict = (MARQUES_I18N as Record<string, Record<string, MarqueTxt>>)[k];
  return dict ? MARQUES.map((m) => ({ ...m, ...(dict[m.slug] ?? {}) })) : MARQUES;
};
export const brandPage = (brand: string) => MARQUES.find((m) => m.aliases.includes(brand));
