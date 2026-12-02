import type { PiloteGuide } from '../types';
import { DIMMABLE_ASINS as A, ILLUSTRATION, MARKETS_DIMMER, MARKETS_E27, MARKETS_GU10 } from './products';

const PROSE = `
<h2 id="was-dimmbar-bedeutet">Was „dimmbar“ genau bedeutet</h2>
<p>Ein Dimmer senkt die Spannung nicht wie ein Wasserhahn: Er <strong>schneidet</strong> bei jeder Halbwelle ein Stück der Netzspannung ab, die Lampe erhält also kürzere oder längere Stromabschnitte. Einer Glühlampe war das egal – ihr Glühfaden wurde einfach weniger heiß. Eine LED-Lampe wird dagegen von einer kleinen Elektronik im Sockel versorgt, dem <strong>Treiber</strong>.</p>
<p>In einer <strong>dimmbaren</strong> Lampe kann dieser Treiber den angeschnittenen Strom auswerten und das Licht sanft absenken. In einer <strong>nicht dimmbaren</strong> Lampe kann er das nicht: Am Dimmer flackert sie, summt, geht auf halbem Weg aus oder fällt früh aus. An einem normalen Ein/Aus-Schalter verhalten sich beide Typen genau gleich.</p>
<p>Alle Schaltungen und Einstellungen erklärt unser <a href="/de/ratgeber/dimmbare-led-lampen/">Ratgeber zu dimmbaren LED-Lampen und Dimmern</a>.</p>
<h2 id="erkennen">So erkennen Sie eine dimmbare Lampe</h2>
<ol>
<li><strong>Die Verpackung</strong>: „dimmbar“, oft mit einem Dimmer-Symbol. Nicht dimmbare Lampen zeigen manchmal dasselbe Symbol durchgestrichen.</li>
<li><strong>Das Produktangebot</strong>: „dimmbar“ steht meist im Titel. Fehlt das Wort überall, gilt die Lampe als nicht dimmbar.</li>
<li><strong>Sockel oder Glas</strong> der bereits eingesetzten Lampe: Dort steht die Typenbezeichnung, über die Sie das Datenblatt finden.</li>
</ol>
<div class="gp1-callout"><strong>Tipp:</strong> Kaufen Sie für einen Dimmer-Stromkreis alle Lampen desselben Modells und derselben Marke. Zwei verschiedene Treiber an einem Dimmer verhalten sich selten gleich.</div>
<h2 id="phasenan-oder-abschnitt">Phasenanschnitt oder Phasenabschnitt</h2>
<ul>
<li><strong>Phasenanschnitt</strong> (oft „TRIAC“ oder „leading edge“): die Technik der Dimmer für Halogen- und Glühlampen. Mit LEDs verursacht sie häufiger Summen und Flackern bei geringer Helligkeit.</li>
<li><strong>Phasenabschnitt</strong> („trailing edge“): das Verfahren, das die meisten Hersteller von LED-Lampen in ihren Anleitungen empfehlen.</li>
<li><strong>Universaldimmer</strong>: Er erkennt die Last oder lässt sich auf eines der beiden Verfahren einstellen. Die einfachste Wahl, um einen alten Dimmer zu ersetzen.</li>
</ul>
<p>Die Anleitungen von Dimmer und Lampe nennen das erwartete Verfahren. Passen sie nicht zusammen, funktioniert keine dimmbare Lampe einwandfrei. Flackern GU10-Spots weiter, hilft unsere <a href="/de/ratgeber/gu10-led-flackern-dimmer-diagnose/">Diagnose für flackernde GU10-LEDs am Dimmer</a>.</p>
<h2 id="mindestlast">Mindest- und Höchstlast berechnen</h2>
<p>Ein Dimmer arbeitet in einem Leistungsbereich, der in seiner Anleitung steht, oft mit einem eigenen Bereich für LEDs. Ein alter Halogen-Dimmer erwartet meist mehrere zehn Watt als Mindestlast, eine LED-Lampe braucht nur wenige Watt: Das ist die häufigste Ursache für Flackern.</p>
<p>Addieren Sie die <strong>tatsächliche Leistung</strong> der LEDs – die Watt auf der Verpackung, nicht den „Ersatz für“-Wert. Beispiel mit den GU10-Spots zu 3,8 W aus unserer Auswahl:</p>
<div class="gp1-tablebox"><table><thead><tr><th>Anzahl GU10-Spots zu 3,8 W</th><th>Gesamtlast des Stromkreises</th></tr></thead><tbody><tr><td>1</td><td>3,8 W</td></tr><tr><td>3</td><td>11,4 W</td></tr><tr><td>6</td><td>22,8 W</td></tr><tr><td>10</td><td>38 W</td></tr></tbody></table></div>
<p>Vergleichen Sie diese Summe mit dem LED-Bereich der Anleitung. Unter der Mindestlast zittert das Licht oder lässt sich nicht weit herunterdimmen; über der Höchstlast wird der Dimmer heiß. Eine zusätzliche Lampe im selben Stromkreis oder ein Dimmer mit einstellbarer Grundhelligkeit löst das Problem oft.</p>
<h2 id="ohne-dimmer">Dimmen ohne Dimmer</h2>
<ul>
<li><strong>Stufendimmbare Lampen</strong> wechseln die Helligkeit, wenn Sie mit dem normalen Schalter kurz aus- und wieder einschalten. Philips nennt das SceneSwitch. Praktisch im Schlafzimmer, ganz ohne neue Verkabelung.</li>
<li><strong>Smarte Lampen</strong> dimmen per App, Sprache oder Fernbedienung. Sie gehören an einen normalen Schalter, <strong>nie hinter einen Dimmer</strong>. Zur Auswahl: <a href="/de/artikel/smarte-lampe-wifi-oder-zigbee/">smarte Lampe: WLAN oder Zigbee</a> und unser <a href="/de/vergleiche/smart/">Vergleich smarter Lampen</a>.</li>
</ul>
<h2 id="warmglow">WarmGlow: Licht, das beim Dimmen wärmer wird</h2>
<p>Eine Glühlampe wurde beim Dimmen orangener; eine normale LED behält ihre Farbe und wirkt nur dunkler. Die <strong>WarmGlow</strong>-Lampen von Philips ahmen den alten Effekt nach: Ihre Lichtfarbe wandert beim Dimmen von etwa 2.700 K zu 2.200 K. Im Wohn- oder Esszimmer wirkt das gemütlicher. Dekorative Filament-Modelle stellt unser Artikel <a href="/de/artikel/vintage-filament-lampe/">Vintage-Filament-Lampe</a> vor.</p>
<h2 id="dimmer-tauschen">Einen alten Dimmer ersetzen: die Schritte</h2>
<ol>
<li><strong>Sicherung ausschalten</strong>: den Leitungsschutzschalter des Lichtstromkreises im Verteiler, nicht nur den Schalter.</li>
<li><strong>Spannungsfreiheit prüfen</strong> – mit einem zweipoligen Spannungsprüfer, bevor Sie einen Draht berühren.</li>
<li><strong>Die vorhandene Verdrahtung fotografieren</strong> und die Adern zuordnen: Ein 2-Draht-Dimmer wie der Legrand dooxie aus unserer Auswahl braucht keinen Neutralleiter.</li>
<li><strong>Den neuen Dimmer anschließen</strong> laut Anleitung, Abdeckung montieren, Strom wieder einschalten.</li>
<li><strong>Grundhelligkeit einstellen</strong>, falls möglich: bis zur geringsten Helligkeit, die ohne Flackern stabil bleibt.</li>
</ol>
<p>Arbeiten an der Elektroinstallation sind in Deutschland grundsätzlich Sache einer Elektrofachkraft. Im Zweifel beauftragen Sie einen Elektriker.</p>
<h2 id="flackert-noch">Wenn die LED weiter flackert oder summt</h2>
<p>Auch eine passende dimmbare Lampe kann an einem ungeeigneten Dimmer Probleme machen. Für Spots hilft die <a href="/de/ratgeber/gu10-led-flackern-dimmer-diagnose/">GU10-Flacker-Diagnose</a>; ausführlicher ist unser Artikel <a href="https://1piece1ampoule.fr/articles/ampoule-led-qui-clignote/" hreflang="fr">LED-Lampe flackert</a> (auf Französisch). Unser <a href="/de/vergleiche/gu10/">GU10-Vergleich</a> und der <a href="/de/vergleiche/e27/">E27-Vergleich</a> kennzeichnen jeweils die dimmbaren Modelle.</p>
`;

export const DIMMABLE_DE: PiloteGuide = {
  lang: 'de',
  breadcrumb: [
    { label: 'Startseite', href: '/de/' },
    { label: 'Artikel', href: '/de/artikel/' },
    { label: 'Dimmbare oder nicht dimmbare Lampe' },
  ],
  kicker: 'Vergleichen · Lampen und Dimmer',
  h1: 'Dimmbare oder nicht dimmbare LED-Lampe: welche kaufen?',
  lede:
    '„Dimmbar“ heißt, dass die Lampe mit einem Dimmer funktioniert. Haben Sie einen normalen Ein/Aus-Schalter, reicht eine nicht dimmbare Lampe. Ist es ein Dimmer, brauchen Sie eine dimmbare Lampe und einen LED-tauglichen Dimmer. So prüfen Sie das in zwei Minuten, das sind die Fehler, die LEDs flackern lassen, und diese drei Produkte empfehlen wir.',
  authorRole: 'Autor mit Schwerpunkt LED-Beleuchtung und Hauselektrik',
  illustration: {
    ...ILLUSTRATION,
    alt: 'Eine Hand dreht am Knopf eines weißen Wanddimmers; im Wohnzimmer daneben beleuchtet eine klare LED-Lampe in einer Pendelleuchte gedämpft einen Holztisch.',
    caption: 'Ein Drehdimmer an der Wand: Er verlangt eine als „dimmbar“ gekennzeichnete Lampe. Illustration: Emmanuel Sauvage (Canva).',
  },
  answer: {
    title: 'Die Antwort in 30 Sekunden',
    html:
      'Schauen Sie auf Ihren Schalter. <strong>Einfacher Ein/Aus-Schalter</strong>: Eine <strong>nicht dimmbare</strong> Lampe genügt. <strong>Dimmer</strong> (Drehknopf, Drehregler, langes Drücken verändert die Helligkeit): Sie brauchen eine Lampe mit der Angabe <strong>„dimmbar“</strong> <em>und</em> einen LED-tauglichen Dimmer. Eine <strong>smarte Lampe</strong> wird per App gedimmt und gehört nie hinter einen Dimmer.',
    ctaLabel: 'Die drei Produkte ansehen',
  },
  pointsTitle: 'Die 4 Punkte, die Sie vor dem Kauf prüfen sollten',
  pointsIntro: 'Diese vier Prüfungen verhindern die meisten Rücksendungen: Flackern, Summen oder eine LED, die sich nicht herunterdimmen lässt.',
  points: [
    { icon: 'logo', title: 'Die Angabe „dimmbar“ auf der Packung', text: 'Suchen Sie „dimmbar“ auf Verpackung und Produktseite. Eine Lampe ohne diese Angabe ist nicht dimmbar, auch wenn sie einer anderen gleicht.' },
    { icon: 'dimmer', title: 'Der eingebaute Dimmertyp', text: 'Ein alter Dimmer für Halogen kommt mit LEDs schlecht zurecht. Besser ist ein Universal- oder LED-Dimmer. Seine Anleitung sagt, ob er im Phasenanschnitt oder -abschnitt arbeitet.' },
    { icon: 'load', title: 'Mindest- und Höchstlast', text: 'Ein Dimmer hat einen Leistungsbereich. Addieren Sie die tatsächliche Leistung der LEDs im Stromkreis (nicht den Glühlampen-Ersatzwert) und prüfen Sie, ob sie zwischen Minimum und Maximum der Anleitung liegt.' },
    { icon: 'need', title: 'Ihr tatsächlicher Bedarf', text: 'Kein Dimmer? Eine nicht dimmbare Lampe genügt. Dimmen ohne neue Verkabelung? Stufendimmbare oder smarte Lampen dimmen am normalen Schalter.' },
  ],
  productsTitle: 'Drei Produkte für einen Stromkreis mit Dimmer',
  productsIntro:
    'Zwei dimmbare Philips-Lampen – E27 für Pendel- und Stehleuchten, GU10 für Spots – und ein Legrand-Universaldimmer als Ersatz für einen alten Halogen-Dimmer. Die Angaben stammen aus den Amazon-Produktseiten.',
  products: [
    {
      id: 'philips-e27-dimmbar', asin: A.e27.asin, markets: [...MARKETS_E27],
      name: 'Philips LED E27, Ersatz für 100 W, dimmbar', kicker: 'Philips · dimmbare E27-Lampe',
      image: A.e27.image, imageWidth: A.e27.w, imageHeight: A.e27.h, imageAlt: 'Klare Philips LED-Lampe E27, dimmbar',
      type: 'Dimmbare E27-Lampe', specs: 'Sockel E27, Ersatz für 100 W, warmweiß, klar', use: 'Pendel- oder Wohnzimmerleuchte am Dimmer',
      forWho: 'Eine Pendel- oder Stehleuchte im Wohn- oder Esszimmer an einem Dimmer, wenn Sie bei Bedarf viel Licht und abends gedämpfte Stimmung möchten.',
      strengths: 'Klassische Form, warmweißes Licht, Helligkeit wie eine frühere 100-W-Glühlampe: genug, um einen Raum bei voller Leistung auszuleuchten.',
      toKnow: 'Nur an einem LED-tauglichen Dimmer betreiben. Klares Glas kann in einer offenen Leuchte auf Augenhöhe blenden.',
    },
    {
      id: 'philips-gu10-dimmbar', asin: A.gu10.asin, markets: [...MARKETS_GU10],
      name: 'Philips LED-Spot GU10 dimmbar, 6er-Pack', kicker: 'Philips · dimmbare GU10-Spots',
      image: A.gu10.image, imageWidth: A.gu10.w, imageHeight: A.gu10.h, imageAlt: 'Sechserpack dimmbarer Philips LED-Spots GU10',
      type: 'Dimmbarer GU10-Spot', specs: 'Sockel GU10, 345 lm, Ersatz für 50 W, warmweiß, 6 Stück', use: 'Einbauspots in Wohnzimmer oder Küche am Dimmer',
      forWho: 'Eine Decke mit GU10-Einbauspots an einem Dimmer, typischerweise beim Ersatz alter Halogenspots.',
      strengths: 'Sechs gleiche Spots in der Packung für ein einheitliches Lichtbild an der ganzen Decke; je 345 Lumen, so viel wie ein 50-W-Halogenspot.',
      toKnow: 'Mit 3,8 W pro Spot ziehen sechs Spots etwa 23 W: Prüfen Sie, ob das über der Mindestlast Ihres Dimmers liegt. Keine Marken an einem Dimmer mischen.',
    },
    {
      id: 'legrand-dooxie-dimmer', asin: A.dimmer.asin, markets: [...MARKETS_DIMMER],
      name: 'Legrand dooxie Universaldimmer', kicker: 'Legrand · Wanddimmer',
      image: A.dimmer.image, imageWidth: A.dimmer.w, imageHeight: A.dimmer.h, imageAlt: 'Legrand dooxie Dimmer mit runder Aluminium-Abdeckung',
      type: 'Wanddimmer', specs: 'Für alle Lasten, 2-Draht (ohne Neutralleiter), mit Abdeckung', use: 'Ersatz für einen alten Halogen-Dimmer',
      forWho: 'Ein alter Dimmer, an dem dimmbare LEDs flackern, oder ein Schalter, der in einer Dose ohne Neutralleiter zum Dimmer werden soll.',
      strengths: 'Universaldimmer für dimmbare LEDs in 2-Draht-Technik (kein Neutralleiter nötig), mit Abdeckrahmen geliefert. Es ist ein Produkt aus dem französischen Sortiment: Prüfen Sie, ob es zu Ihrer Unterputzdose passt.',
      toKnow: 'Arbeiten an der Elektroinstallation gehören in Deutschland in die Hände einer Elektrofachkraft.',
    },
  ],
  compareTitle: 'Preise und Shops vergleichen',
  compareIntro: 'Die Tabelle zeigt jedes Produkt mit dem zuletzt auf Amazon.de erfassten Preis. Preise ändern sich oft: Maßgeblich ist der Preis auf der Produktseite bei der Bestellung.',
  proseHtml: PROSE,
  proseToc: [
    { id: 'was-dimmbar-bedeutet', label: 'Was „dimmbar“ genau bedeutet' },
    { id: 'erkennen', label: 'So erkennen Sie eine dimmbare Lampe' },
    { id: 'phasenan-oder-abschnitt', label: 'Phasenanschnitt oder Phasenabschnitt' },
    { id: 'mindestlast', label: 'Mindest- und Höchstlast berechnen' },
    { id: 'ohne-dimmer', label: 'Dimmen ohne Dimmer' },
    { id: 'warmglow', label: 'WarmGlow: Licht, das beim Dimmen wärmer wird' },
    { id: 'dimmer-tauschen', label: 'Einen alten Dimmer ersetzen' },
    { id: 'flackert-noch', label: 'Wenn die LED weiter flackert oder summt' },
  ],
  faqTitle: 'Häufige Fragen',
  faq: [
    { q: 'Kann ich eine dimmbare Lampe ohne Dimmer verwenden?', aHtml: 'Ja. An einem normalen Schalter funktioniert sie ganz normal, immer mit voller Helligkeit. Sie kann etwas mehr kosten und lohnt sich daher nur, wenn Sie einen Dimmer planen.' },
    { q: 'Darf eine nicht dimmbare Lampe an einen voll aufgedrehten Dimmer?', aHtml: 'Nein. Auch ganz aufgedreht schneidet der Dimmer den Strom an oder ab: Eine nicht dimmbare LED kann flackern, summen und schneller altern. Tauschen Sie die Lampe gegen eine dimmbare oder den Dimmer gegen einen normalen Schalter.' },
    { q: 'Woran erkenne ich, ob mein Schalter ein Dimmer ist?', aHtml: 'Ein Dimmer hat einen Drehknopf, einen Drehregler oder eine Taste, die die Helligkeit per langem Druck verändert. Ein normaler Schalter hat nur zwei Stellungen. Im Zweifel führt die Typenbezeichnung hinter der Abdeckung zur Herstelleranleitung.' },
    { q: 'Darf eine smarte Lampe hinter einen Dimmer?', aHtml: 'Nein. Eine smarte Lampe (Philips Hue, WiZ, Tapo …) braucht die volle Spannung; gedimmt wird in der App. Lassen Sie den Dimmer auf Maximum oder ersetzen Sie ihn durch einen normalen Schalter. Unser Artikel <a href="/de/artikel/smarte-lampe-wifi-oder-zigbee/">smarte Lampe: WLAN oder Zigbee</a> hilft bei der Wahl.' },
    { q: 'Warum flackert meine dimmbare LED beim Herunterdimmen?', aHtml: 'Meist liegt die LED-Gesamtleistung unter der Mindestlast des Dimmers, oder der Dimmer arbeitet im Phasenanschnitt, während die Lampe Phasenabschnitt erwartet. Erhöhen Sie die Grundhelligkeit, falls einstellbar, ergänzen Sie eine Lampe oder wechseln Sie den Dimmer. Für Spots: <a href="/de/ratgeber/gu10-led-flackern-dimmer-diagnose/">GU10-Flacker-Diagnose</a>.' },
  ],
  readAlsoTitle: 'Weiterlesen',
  readAlso: [
    { title: 'Dimmbare LED-Lampen und Dimmer: der Ratgeber', href: '/de/ratgeber/dimmbare-led-lampen/', image: '/pins/dimmable.png', text: 'Verträglichkeit von Lampe und Dimmer, Grundhelligkeit, typische Schaltungen.' },
    { title: 'GU10-LED flackert am Dimmer', href: '/de/ratgeber/gu10-led-flackern-dimmer-diagnose/', image: '/pins/led-clignote.png', text: 'Schritt-für-Schritt-Diagnose für flackernde Spots.' },
    { title: 'GU10-Vergleich', href: '/de/vergleiche/gu10/', image: '/pins/gu10-gu53.png', text: 'Unser Vergleich von GU10-Spots, mit dimmbaren Modellen.' },
  ],
  ui: {
    home: 'Startseite', crumbAria: 'Brotkrümelnavigation', by: 'Von', aboutHref: '/de/impressum/', updated: 'Aktualisiert am', minRead: 'Min. Lesezeit', toc: 'Inhalt',
    forWho: 'Für wen?', strengths: 'Stärken', toKnow: 'Gut zu wissen', on: 'bei', checked: 'Preis erfasst am',
    seeOffer: 'Angebot bei Amazon ansehen', seePrice: 'Preis bei Amazon ansehen', affiliate: 'Affiliate-Link',
    colProduct: 'Produkt', colType: 'Typ', colSpecs: 'Angegebene Merkmale', colUse: 'Geeignet für', colPrice: 'Preis Amazon.de',
    priceNote: 'Amazon.de-Preise automatisch erfasst am',
    disclosureHtml: 'Affiliate-Links: Wir erhalten ggf. eine Provision, für Sie ohne Mehrkosten. <a href="/de/werbehinweis/">Unser Werbehinweis</a>.',
    dateLocale: 'de-DE',
  },
};
