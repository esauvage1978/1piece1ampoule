import type { PiloteGuide } from '../types';
import { DIMMABLE_ASINS as A, ILLUSTRATION, MARKETS_DIMMER, MARKETS_E27, MARKETS_GU10 } from './products';

const PROSE = `
<h2 id="wat-dimbaar-betekent">Wat „dimbaar“ precies betekent</h2>
<p>Een dimmer verlaagt de spanning niet zoals een kraan: hij <strong>knipt</strong> bij elke halve golf een stuk van de netspanning weg, zodat de lamp kortere of langere stukjes stroom krijgt. Een gloeilamp had daar geen last van – de gloeidraad werd gewoon minder heet. Een ledlamp wordt gevoed door een kleine elektronische schakeling in de voet: de <strong>driver</strong>.</p>
<p>In een <strong>dimbare</strong> lamp kan die driver de afgeknipte stroom lezen en het licht zacht verlagen. In een <strong>niet-dimbare</strong> lamp kan dat niet: op een dimmer flikkert ze, zoemt ze, valt ze halverwege uit of gaat ze snel stuk. Op een gewone aan/uit-schakelaar gedragen beide types zich precies hetzelfde.</p>
<p>Alle schakelingen en instellingen staan in onze <a href="/nl/gidsen/dimbare-led-lampen/">gids over dimbare ledlampen en dimmers</a>.</p>
<h2 id="herkennen">Zo herkent u een dimbare lamp</h2>
<ol>
<li><strong>De verpakking</strong>: „dimbaar“, vaak met een dimmersymbool. Niet-dimbare lampen tonen soms hetzelfde symbool doorgestreept.</li>
<li><strong>De productpagina</strong>: „dimbaar“ staat meestal in de titel. Staat het nergens, ga dan uit van een niet-dimbare lamp.</li>
<li><strong>De voet of het glas</strong> van de geplaatste lamp: daar staat de typecode, waarmee u het datablad terugvindt.</li>
</ol>
<div class="gp1-callout"><strong>Goede gewoonte:</strong> koop voor één dimmercircuit alle lampen van hetzelfde model en merk. Twee verschillende drivers op één dimmer reageren zelden hetzelfde.</div>
<h2 id="fase-aansnijding-of-afsnijding">Fase-aansnijding of fase-afsnijding</h2>
<ul>
<li><strong>Fase-aansnijding</strong> („leading edge“ of „TRIAC“): de techniek van dimmers voor halogeen- en gloeilampen. Met leds geeft die vaker gezoem en flikkering bij laag niveau.</li>
<li><strong>Fase-afsnijding</strong> („trailing edge“): de methode die de meeste fabrikanten van ledlampen in hun handleiding aanraden.</li>
<li><strong>Universele dimmer</strong>: hij herkent de belasting of is op een van beide methoden in te stellen. De eenvoudigste keuze om een oude dimmer te vervangen.</li>
</ul>
<p>De handleidingen van dimmer en lamp vermelden de verwachte methode. Komen ze niet overeen, dan werkt geen enkele dimbare lamp perfect. Blijven GU10-spots flikkeren, volg dan onze <a href="/nl/gidsen/gu10-led-flikker-dimmer-diagnose/">diagnose voor flikkerende GU10-leds op een dimmer</a>.</p>
<h2 id="minimale-belasting">Minimale en maximale belasting berekenen</h2>
<p>Een dimmer werkt binnen een vermogensbereik dat in de handleiding staat, vaak met een apart bereik voor leds. Een oude halogeendimmer verwacht meestal enkele tientallen watt als minimum, terwijl een ledlamp er maar een paar verbruikt: de eerste oorzaak van flikkering.</p>
<p>Tel het <strong>werkelijke vermogen</strong> van de leds op – de watt op de doos, niet de „vervangt“-waarde. Voorbeeld met de GU10-spots van 3,8 W uit onze selectie:</p>
<div class="gp1-tablebox"><table><thead><tr><th>Aantal GU10-spots van 3,8 W</th><th>Totale belasting van het circuit</th></tr></thead><tbody><tr><td>1</td><td>3,8 W</td></tr><tr><td>3</td><td>11,4 W</td></tr><tr><td>6</td><td>22,8 W</td></tr><tr><td>10</td><td>38 W</td></tr></tbody></table></div>
<p>Vergelijk dat totaal met het led-bereik in de handleiding. Onder het minimum trilt het licht of dimt het niet ver genoeg; boven het maximum wordt de dimmer warm. Een extra lamp op hetzelfde circuit of een dimmer met instelbaar minimum lost het vaak op.</p>
<h2 id="zonder-dimmer">Dimmen zonder dimmer</h2>
<ul>
<li><strong>Stapsgewijs dimbare lampen</strong> wisselen van niveau als u met de gewone schakelaar snel uit- en weer aanzet. Philips noemt dat SceneSwitch. Handig in een slaapkamer, zonder nieuwe bedrading.</li>
<li><strong>Slimme lampen</strong> dimmen via de app, spraak of afstandsbediening. Ze horen op een gewone schakelaar, <strong>nooit achter een dimmer</strong>. Kiezen? Lees <a href="/nl/artikelen/smarte-lamp-wifi-of-zigbee/">slimme lamp: wifi of Zigbee</a> en onze <a href="/nl/vergelijkingen/smart/">vergelijking van slimme lampen</a>.</li>
</ul>
<h2 id="warmglow">WarmGlow: licht dat warmer wordt bij het dimmen</h2>
<p>Een gloeilamp werd oranjer als u ze dimde; een gewone led houdt dezelfde kleur en wordt alleen donkerder. De <strong>WarmGlow</strong>-lampen van Philips bootsen het oude effect na: hun kleur schuift bij het dimmen van ongeveer 2.700 K naar 2.200 K. In een woon- of eetkamer voelt dat gezelliger. Decoratieve filamentmodellen staan in ons artikel <a href="/nl/artikelen/vintage-filament-lamp/">vintage filamentlamp</a>.</p>
<h2 id="dimmer-vervangen">Een oude dimmer vervangen: de stappen</h2>
<ol>
<li><strong>Zet de installatieautomaat uit</strong> van de verlichtingsgroep in de meterkast, niet alleen de schakelaar.</li>
<li><strong>Controleer of er geen spanning meer is</strong> met een spanningstester, voordat u een draad aanraakt.</li>
<li><strong>Fotografeer de bestaande bedrading</strong> en benoem de draden: een 2-draadsdimmer zoals de Legrand dooxie uit onze selectie heeft geen nul nodig.</li>
<li><strong>Sluit de nieuwe dimmer aan</strong> volgens de handleiding, monteer de afdekplaat en zet de stroom weer aan.</li>
<li><strong>Stel het minimum in</strong> als dat kan: tot het laagste stabiele licht, zonder flikkering.</li>
</ol>
<p>Twijfelt u over de draden of een hotelschakeling, schakel dan een erkende installateur in.</p>
<h2 id="flikkert-nog">Als de led blijft flikkeren of zoemen</h2>
<p>Ook een goed gekozen dimbare lamp kan problemen geven op een ongeschikte dimmer. Voor spots helpt de <a href="/nl/gidsen/gu10-led-flikker-dimmer-diagnose/">GU10-flikkerdiagnose</a>; uitgebreider is ons artikel <a href="https://1piece1ampoule.fr/articles/ampoule-led-qui-clignote/" hreflang="fr">flikkerende ledlamp</a> (in het Frans). Onze <a href="/nl/vergelijkingen/gu10/">GU10-vergelijking</a> en <a href="/nl/vergelijkingen/e27/">E27-vergelijking</a> geven telkens de dimbare modellen aan.</p>
`;

export const DIMMABLE_NL: PiloteGuide = {
  lang: 'nl',
  breadcrumb: [
    { label: 'Home', href: '/nl/' },
    { label: 'Artikelen', href: '/nl/artikelen/' },
    { label: 'Dimbare of niet-dimbare lamp' },
  ],
  kicker: 'Vergelijken · lampen en dimmers',
  h1: 'Dimbare of niet-dimbare ledlamp: welke kiezen?',
  lede:
    '„Dimbaar“ betekent dat de lamp met een dimmer werkt. Heeft u een gewone aan/uit-schakelaar, dan volstaat een niet-dimbare lamp. Een lamp dimmen zonder dimmer kan ook, met een stapdimbare of slimme lamp. Is het een dimmer, dan heeft u een dimbare lamp én een led-geschikte dimmer nodig. Zo controleert u dat in twee minuten, dit zijn de fouten die leds laten flikkeren en deze drie producten raden we aan.',
  authorRole: 'Auteur gespecialiseerd in ledverlichting en huisinstallatie',
  illustration: {
    ...ILLUSTRATION,
    alt: 'Een hand draait aan de knop van een witte wanddimmer; in de woonkamer ernaast verlicht een heldere ledlamp in een hanglamp zacht een houten tafel.',
    caption: 'Een draaidimmer aan de muur: daarvoor is een lamp met de vermelding „dimbaar“ nodig. Illustratie: Emmanuel Sauvage (Canva).',
  },
  answer: {
    title: 'Het antwoord in 30 seconden',
    html:
      'Kijk naar uw schakelaar. <strong>Gewone aan/uit-schakelaar</strong>: een <strong>niet-dimbare</strong> lamp volstaat. <strong>Dimmer</strong> (draaiknop, lang indrukken verandert het licht): u heeft een lamp met de vermelding <strong>„dimbaar“</strong> <em>én</em> een led-geschikte dimmer nodig. Een <strong>slimme lamp</strong> dimt in de app en komt nooit achter een dimmer.',
    ctaLabel: 'Bekijk de drie producten',
  },
  pointsTitle: 'De 4 punten om te controleren vóór de aankoop',
  pointsIntro: 'Deze vier controles voorkomen de meeste retouren: flikkeren, zoemen of een led die niet laag genoeg dimt.',
  points: [
    { icon: 'logo', title: 'De vermelding „dimbaar“ op de doos', text: 'Zoek „dimbaar“ op de verpakking en de productpagina. Een lamp zonder die vermelding is niet dimbaar, ook al lijkt ze op een andere.' },
    { icon: 'dimmer', title: 'Het type dimmer dat er hangt', text: 'Een oude dimmer voor halogeen kan slecht overweg met leds. Kies liever een universele of led-geschikte dimmer. De handleiding zegt of hij met fase-aansnijding of -afsnijding werkt.' },
    { icon: 'load', title: 'De minimale en maximale belasting', text: 'Een dimmer heeft een vermogensbereik. Tel het werkelijke vermogen van de leds op het circuit op (niet de gloeilamp-equivalent) en controleer of het tussen minimum en maximum van de handleiding ligt.' },
    { icon: 'need', title: 'Wat u echt nodig heeft', text: 'Geen dimmer? Een niet-dimbare lamp volstaat. Dimmen zonder nieuwe bedrading? Stapsgewijs dimbare of slimme lampen dimmen met een gewone schakelaar.' },
  ],
  productsTitle: 'Drie producten voor een circuit met dimmer',
  productsIntro:
    'Twee dimbare Philips-lampen – E27 voor hang- en staande lampen, GU10 voor spots – en een universele Legrand-dimmer om een oude halogeendimmer te vervangen. De kenmerken komen van de Amazon-productpagina’s.',
  products: [
    {
      id: 'philips-e27-dimbaar', asin: A.e27.asin, markets: [...MARKETS_E27],
      name: 'Philips led E27, vervangt 100 W, dimbaar', kicker: 'Philips · dimbare E27-lamp',
      image: A.e27.image, imageWidth: A.e27.w, imageHeight: A.e27.h, imageAlt: 'Heldere Philips ledlamp E27, dimbaar',
      type: 'Dimbare E27-lamp', specs: 'Fitting E27, vervangt 100 W, warm wit, transparant', use: 'Hanglamp of woonkamerlamp op een dimmer',
      forWho: 'Een hang- of staande lamp in woon- of eetkamer op een dimmer, als u veel licht wilt wanneer nodig en ’s avonds sfeer.',
      strengths: 'Klassieke vorm, warm wit licht, lichtopbrengst als een vroegere gloeilamp van 100 W: genoeg om een kamer op vol vermogen te verlichten.',
      toKnow: 'Alleen op een led-geschikte dimmer gebruiken. Helder glas kan verblinden in een open kap op ooghoogte.',
    },
    {
      id: 'philips-gu10-dimbaar', asin: A.gu10.asin, markets: [...MARKETS_GU10],
      name: 'Philips led-spot GU10 dimbaar, set van 6', kicker: 'Philips · dimbare GU10-spots',
      image: A.gu10.image, imageWidth: A.gu10.w, imageHeight: A.gu10.h, imageAlt: 'Set van zes dimbare Philips led-spots GU10',
      type: 'Dimbare GU10-spot', specs: 'Fitting GU10, 345 lm, 3,8 W (vervangt 50 W), warm wit, set van 6', use: 'Inbouwspots in woonkamer of keuken op een dimmer',
      forWho: 'Een plafond met GU10-inbouwspots op een dimmer, meestal bij het vervangen van oude halogeenspots.',
      strengths: 'Zes identieke spots in de doos voor een egaal beeld over het hele plafond; 3,8 W per spot voor 345 lumen, zoveel als een halogeenspot van 50 W.',
      toKnow: 'Zes spots verbruiken samen ongeveer 23 W: controleer of dat boven de minimale belasting van uw dimmer ligt. Meng geen merken op één dimmer.',
    },
    {
      id: 'legrand-dooxie-dimmer', asin: A.dimmer.asin, markets: [...MARKETS_DIMMER],
      name: 'Legrand dooxie universele dimmer', kicker: 'Legrand · wanddimmer',
      image: A.dimmer.image, imageWidth: A.dimmer.w, imageHeight: A.dimmer.h, imageAlt: 'Legrand dooxie dimmer met ronde aluminium afdekplaat',
      type: 'Wanddimmer', specs: 'Voor alle belastingen, 2-draads (zonder nul), met afdekplaat', use: 'Een oude halogeendimmer vervangen',
      forWho: 'Een oude dimmer waarop dimbare leds flikkeren, of een schakelaar die dimmer moet worden in een inbouwdoos zonder nuldraad.',
      strengths: 'Universele dimmer voor dimbare leds, 2-draads montage (geen nul nodig), geleverd met afdekplaat. Het is een product uit het Franse assortiment: controleer of het in uw inbouwdoos past.',
      toKnow: 'Dit is elektrisch werk: zet de automaat uit en controleer of er geen spanning is. Bij twijfel een installateur inschakelen.',
    },
  ],
  compareTitle: 'Prijzen en winkels vergelijken',
  compareIntro: 'De tabel toont elk product met de laatst op Amazon.nl geregistreerde prijs. Prijzen veranderen vaak: de prijs op de productpagina bij het bestellen telt.',
  proseHtml: PROSE,
  proseToc: [
    { id: 'wat-dimbaar-betekent', label: 'Wat „dimbaar“ precies betekent' },
    { id: 'herkennen', label: 'Zo herkent u een dimbare lamp' },
    { id: 'fase-aansnijding-of-afsnijding', label: 'Fase-aansnijding of fase-afsnijding' },
    { id: 'minimale-belasting', label: 'Minimale en maximale belasting berekenen' },
    { id: 'zonder-dimmer', label: 'Dimmen zonder dimmer' },
    { id: 'warmglow', label: 'WarmGlow: licht dat warmer wordt' },
    { id: 'dimmer-vervangen', label: 'Een oude dimmer vervangen' },
    { id: 'flikkert-nog', label: 'Als de led blijft flikkeren of zoemen' },
  ],
  faqTitle: 'Veelgestelde vragen',
  faq: [
    { q: 'Kan ik een dimbare lamp zonder dimmer gebruiken?', aHtml: 'Ja. Op een gewone schakelaar werkt ze normaal, altijd op vol vermogen. Ze kan iets duurder zijn en is dus alleen zinvol als u een dimmer plant.' },
    { q: 'Mag een niet-dimbare lamp op een dimmer die volledig open staat?', aHtml: 'Nee. Ook volledig open knipt de dimmer de stroom: een niet-dimbare led kan flikkeren, zoemen en sneller verouderen. Vervang de lamp door een dimbare of de dimmer door een gewone schakelaar.' },
    { q: 'Hoe weet ik of mijn schakelaar een dimmer is?', aHtml: 'Een dimmer heeft een draaiknop of een toets die het licht met lang indrukken hoger en lager zet. Een gewone schakelaar heeft maar twee standen. Bij twijfel leidt de typecode achter de afdekplaat naar de handleiding.' },
    { q: 'Mag een slimme lamp achter een dimmer?', aHtml: 'Nee. Een slimme lamp (Philips Hue, WiZ, Tapo …) heeft de volle spanning nodig; dimmen gebeurt in de app. Laat de dimmer op maximum of vervang hem door een gewone schakelaar. Ons artikel <a href="/nl/artikelen/smarte-lamp-wifi-of-zigbee/">slimme lamp: wifi of Zigbee</a> helpt bij de keuze.' },
    { q: 'Waarom flikkert mijn dimbare led bij laag niveau?', aHtml: 'Meestal ligt het totale ledvermogen onder de minimale belasting van de dimmer, of werkt de dimmer met fase-aansnijding terwijl de lamp fase-afsnijding verwacht. Verhoog het minimum als dat kan, voeg een lamp toe of vervang de dimmer. Voor spots: <a href="/nl/gidsen/gu10-led-flikker-dimmer-diagnose/">GU10-flikkerdiagnose</a>.' },
  ],
  readAlsoTitle: 'Lees ook',
  readAlso: [
    { title: 'Dimbare ledlampen en dimmers: de gids', href: '/nl/gidsen/dimbare-led-lampen/', image: '/pins/dimmable.png', text: 'Compatibiliteit van lamp en dimmer, minimum instellen, gangbare schakelingen.' },
    { title: 'GU10-led flikkert op dimmer', href: '/nl/gidsen/gu10-led-flikker-dimmer-diagnose/', image: '/pins/dimmable.png', text: 'Stapsgewijze diagnose voor flikkerende spots.' },
    { title: 'GU10-vergelijking', href: '/nl/vergelijkingen/gu10/', image: '/pins/gu10-gu53.png', text: 'Onze vergelijking van GU10-spots, met dimbare modellen.' },
  ],
  ui: {
    home: 'Home', crumbAria: 'Kruimelpad', by: 'Door', aboutHref: '/nl/colofon/', updated: 'Bijgewerkt op', minRead: 'min lezen', toc: 'Inhoud',
    forWho: 'Voor wie?', strengths: 'Sterke punten', toKnow: 'Goed om te weten', on: 'bij', checked: 'Prijs geregistreerd op',
    seeOffer: 'Bekijk het aanbod op Amazon', seePrice: 'Bekijk de prijs op Amazon', affiliate: 'Affiliatelink',
    colProduct: 'Product', colType: 'Type', colSpecs: 'Opgegeven kenmerken', colUse: 'Geschikt voor', colPrice: 'Prijs Amazon.nl',
    priceNote: 'Amazon.nl-prijzen automatisch geregistreerd op',
    disclosureHtml: 'Affiliatelinks: we kunnen een commissie ontvangen, zonder extra kosten voor u. <a href="/nl/affiliatebeleid/">Ons affiliatebeleid</a>.',
    dateLocale: 'nl-NL',
  },
};
