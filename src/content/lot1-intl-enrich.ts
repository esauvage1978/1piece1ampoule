/**
 * Enrichissement structuré (sommaire, illustrations locales, tableau, profondeur technique,
 * FAQ + FAQPage JSON-LD, liens /go/) pour les pages traduites du Lot 1 top trafic.
 * Source unique : aucun test sur le slug dans les gabarits .astro.
 */
import type { HubLang } from './hub-pages-i18n';

export interface Lot1EnrichBlock {
  tocLabel: string;
  tocItems: { id: string; label: string }[];
  images: { src: string; alt: string; caption: string; width: number; height: number }[];
  table?: { title: string; headers: string[]; rows: string[][] };
  sections: { id: string; h2: string; body: string }[];
  amzPicks?: { asin: string; label: string; detail: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
}

const SHOP: Record<Exclude<HubLang, 'fr'>, { host: string; tag: string; cta: string }> = {
  en: { host: 'www.amazon.com', tag: 'roboteducatif-20', cta: 'Check price on Amazon' },
  de: { host: 'www.amazon.de', tag: 'roboteducat00-21', cta: 'Preis auf Amazon.de' },
  nl: { host: 'www.amazon.nl', tag: 'manuso0607-21', cta: 'Bekijk prijs op Amazon.nl' },
  es: { host: 'www.amazon.es', tag: 'roboteducat07-21', cta: 'Ver precio en Amazon.es' },
  it: { host: 'www.amazon.it', tag: 'roboteducat0f-21', cta: 'Vedi prezzo su Amazon.it' },
};

export function amzUrlFor(lang: string, asin: string): { href: string; cta: string } {
  const normL = (lang === 'uk' || lang === 'ca' ? 'en' : lang) as HubLang;
  const s = normL === 'fr' ? { host: 'www.amazon.fr', tag: 'manuso06-21', cta: 'Voir sur Amazon' } : (SHOP[normL] || SHOP.en);
  return { href: 'https://' + s.host + '/dp/' + asin + '?tag=' + s.tag, cta: s.cta };
}

type TopicKey = 'fix-fairy' | 'timer-fairy' | 'oven-fridge' | 'dusk-bulb' | 'motion-sensor' | 'gu10-gu53';

const PATH_TO_TOPIC: Record<string, TopicKey> = {
  'tutorials/fix-led-fairy-lights-section-out': 'fix-fairy',
  'tutorials/outdoor-christmas-lights-timer-dusk-smart-plug': 'timer-fairy',
  'articles/oven-fridge-bulb': 'oven-fridge',
  'artikel/backofen-kuehlschrank-lampe': 'oven-fridge',
  'artikelen/oven-koelkast-lamp': 'oven-fridge',
  'articulos/bombilla-horno-nevera': 'oven-fridge',
  'articoli/lampadina-forno-frigo': 'oven-fridge',
  'articles/dusk-to-dawn-bulb': 'dusk-bulb',
  'artikel/daemmerungslampe': 'dusk-bulb',
  'artikelen/schemerlamp': 'dusk-bulb',
  'articulos/bombilla-crepusculo': 'dusk-bulb',
  'articoli/lampadina-creatore': 'dusk-bulb',
  'best/rechargeable-motion-sensor-light': 'motion-sensor',
  'vergleiche/sensor': 'motion-sensor',
  'vergelijkingen/sensor': 'motion-sensor',
  'comparativas/sensor': 'motion-sensor',
  'confronti/sensor': 'motion-sensor',
  'articles/gu10-or-gu5-3': 'gu10-gu53',
};

const DATA: Record<TopicKey, Partial<Record<Exclude<HubLang, 'fr'>, Lot1EnrichBlock>>> = {
  'fix-fairy': {
    en: {
      tocLabel: 'On this page',
      tocItems: [
        { id: 'visual-check', label: 'Visual safety & IP44 check' },
        { id: 'repair-limits', label: 'When to repair vs replace' },
        { id: 'partenaires-pertinents', label: 'Partner stores' },
        { id: 'faq', label: 'Frequently asked questions' },
      ],
      images: [
        { src: '/pins/terrasse.png', alt: 'Outdoor LED string lights on a patio with IP44 weather protection', caption: 'Always verify IP44 rating before returning outdoor string lights to service.', width: 640, height: 400 },
        { src: '/pins/jardin.png', alt: 'Low-voltage garden LED fairy lights installation', caption: 'A 24V or 31V SELV transformer keeps the light string safe outdoors.', width: 640, height: 400 },
        { src: '/pins/led-clignote.png', alt: 'Diagnosing flickering or dead LED section on a light string', caption: 'A dead segment usually points to one broken wire or oxidized solder joint in a series group.', width: 640, height: 400 },
        { src: '/pins/lumens.png', alt: 'Checking voltage and brightness output of LED lighting', caption: 'Test continuity only on the low-voltage secondary side with the plug disconnected.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'repair-limits', h2: 'Repair vs replacement: safety checklist', body: 'Only repair the low-voltage secondary side (24V or 31V DC/AC) after unplugging the transformer. Never splice a damaged mains cable or a cracked plug housing. If water has entered the controller box or corrosion covers several LED legs, replacing the set with an IP44/IP65 low-voltage LED string is safer and more durable.' },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Why does half of my LED fairy light string stay off?', a: 'Most LED strings wire diodes in parallel groups of 10 to 50 LEDs in series. A single broken conductor or failed diode inside one group switches off that entire section while the rest stays lit.' },
        { q: 'Can I repair outdoor LED fairy lights safely?', a: 'Yes, only on the low-voltage side (24V/31V) using waterproof heat-shrink tubing with adhesive lining. Never patch mains-voltage insulation or an unsealed controller.' },
        { q: 'How do I find the faulty LED in a dead section?', a: 'Inspect the first and last LEDs of the dark section for bent legs, green oxidation or loose insulation, then test continuity with a multimeter on diode mode while unplugged.' },
      ],
    },
  },
  'timer-fairy': {
    en: {
      tocLabel: 'On this page',
      tocItems: [
        { id: 'visual-check', label: 'Outdoor timer & IP44 setup' },
        { id: 'timer-choice', label: 'Mechanical timer vs dusk sensor vs smart plug' },
        { id: 'partenaires-pertinents', label: 'Partner stores' },
        { id: 'faq', label: 'Frequently asked questions' },
      ],
      images: [
        { src: '/pins/terrasse.png', alt: 'Outdoor patio string lights automated with an IP44 timer plug', caption: 'Keep outdoor connections inside an IP44/IP54 weatherproof socket or box.', width: 640, height: 400 },
        { src: '/pins/jardin.png', alt: 'Garden lighting schedule with dusk-to-dawn automation', caption: 'Dusk sensors adapt automatically to shorter winter days without reprogramming.', width: 640, height: 400 },
        { src: '/pins/detecteur.png', alt: 'Automatic outdoor light sensor and timer control', caption: 'Position the photocell away from porch lamps so it does not cycle on and off.', width: 640, height: 400 },
        { src: '/pins/economies.png', alt: 'Energy savings from scheduling outdoor LED string lights', caption: 'Limiting runtime to 5–6 evening hours cuts standby waste and extends transformer life.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'timer-choice', h2: 'Choosing the right automation for outdoor lights', body: 'A built-in 6h/18h timer is simplest when you turn lights on once at dusk, whereas an outdoor IP44 mechanical or digital timer plug lets you set exact on/off hours. For multi-string setups, an outdoor Wi-Fi or Zigbee smart plug with sunset/sunrise schedules adjusts automatically every week of the year.' },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'What IP rating is required for an outdoor timer plug?', a: 'Use at least IP44 for sheltered outdoor sockets and IP54 or IP65 inside a waterproof junction box if exposed to driving rain.' },
        { q: 'Does an outdoor smart plug work if Wi-Fi signal is weak?', a: 'Check signal strength at the outdoor socket first. If Wi-Fi drops, choose a digital astronomical timer plug or a Zigbee plug with an indoor repeater.' },
        { q: 'How many hours should outdoor Christmas lights run?', a: 'Running from dusk until 10:30 or 11:00 PM (about 5 to 6 hours) gives full evening visibility while keeping electricity cost negligible.' },
      ],
    },
  },
  'oven-fridge': {
    en: {
      tocLabel: 'On this page',
      tocItems: [
        { id: 'oven-fridge-table', label: 'Oven vs fridge bulb comparison' },
        { id: 'oven-fridge-tech', label: 'Technical rules: 300 °C heat vs cold' },
        { id: 'partenaires-pertinents', label: 'Partner stores' },
        { id: 'faq', label: 'Frequently asked questions' },
      ],
      images: [
        { src: '/pins/cuisine.png', alt: 'Kitchen appliance lighting: oven 300°C bulb versus refrigerator E14 LED bulb', caption: 'Ovens require 300°C high-temperature halogen or incandescent bulbs; fridges accept compact E14 LEDs.', width: 640, height: 400 },
        { src: '/pins/lumens.png', alt: 'Checking bulb base E14 or G9 and lumen output for appliances', caption: 'Always match the exact socket (E14 screw or G9 pins) and maximum clearance inside the glass cover.', width: 640, height: 400 },
      ],
      table: {
        title: 'Oven bulb vs refrigerator bulb at a glance',
        headers: ['Criterion', 'Oven bulb (300 °C)', 'Refrigerator bulb'],
        rows: [
          ['Technology', 'Halogen or incandescent (never LED)', 'Compact LED (1.5–3 W) or incandescent'],
          ['Temperature rating', '300 °C continuous (500 °C pyrolysis)', '-20 °C to +40 °C, humidity resistant'],
          ['Common bases', 'E14 (SES) or G9 bi-pin', 'E14 (SES) T25 tubular or E12/E17'],
          ['Typical power', '15 W, 25 W or 40 W', '1.5 W to 3 W LED (150–250 lm)'],
          ['Color temperature', '2700 K warm white', '4000 K neutral or 6000 K cool white'],
        ],
      },
      sections: [
        { id: 'oven-fridge-tech', h2: 'Why you must never put an LED bulb inside an oven', body: 'Standard LED electronics fail above 85–100 °C because the driver capacitors and solder joints degrade rapidly. A domestic oven reaches 220–250 °C in normal baking and up to 500 °C during pyrolytic cleaning. Always buy a bulb explicitly stamped "300 °C" (or "T300") with heat-resistant brass base and silicone-free high-temperature cement. For pyrolytic ovens, verify the appliance manual: some models use a protected G9 halogen lamp rated for high thermal shock. Before replacing either bulb, unplug the appliance or switch off its circuit breaker, let the cavity cool completely, and avoid touching a G9 halogen capsule with bare fingers—use a clean cloth so skin oils do not create hot spots.' },
        { id: 'fridge-led-choice', h2: 'Choosing the right refrigerator LED bulb', body: 'Inside a fridge or freezer, LEDs are ideal because they emit almost no heat, start instantly at 4 °C, and last several years. Check three measurements before ordering: the base (almost always E14 in Europe, E12/E17 in North America), the maximum diameter and length (typically 22–26 mm diameter and 50–55 mm length to fit behind the plastic diffuser), and a neutral white 4000 K color temperature that shows food freshness accurately.' },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Can I use an LED bulb in my oven?', a: 'No. LED drivers and solder fail well below baking temperatures. Always use an oven-rated 300 °C incandescent or halogen bulb.' },
        { q: 'Can I replace my fridge incandescent bulb with an E14 LED?', a: 'Yes, provided the LED is compact (T25 shape, around 50 mm long), rated for cold environments, and matches the E14 socket.' },
        { q: 'Why did my new oven bulb burn out quickly?', a: 'Check that it was rated 300 °C (not a standard E14 bulb) and that you did not touch a G9 halogen glass capsule with bare fingers.' },
      ],
    },
    de: {
      tocLabel: 'Inhaltsverzeichnis',
      tocItems: [
        { id: 'oven-fridge-table', label: 'Backofen- vs. Kühlschranklampe' },
        { id: 'oven-fridge-tech', label: '300 °C Hitzeschutz vs. Kälte' },
        { id: 'partenaires-pertinents', label: 'Partnershops' },
        { id: 'faq', label: 'Häufige Fragen' },
      ],
      images: [
        { src: '/pins/cuisine.png', alt: 'Küchengeräte-Beleuchtung: Backofenlampe 300 °C und Kühlschrank-LED E14', caption: 'Im Backofen sind 300-°C-Halogen- oder Glühlampen Pflicht; im Kühlschrank spart eine kompakte E14-LED Energie.', width: 640, height: 400 },
        { src: '/pins/lumens.png', alt: 'Sockel E14 oder G9 und Baugröße für Haushaltsgeräte prüfen', caption: 'Vor dem Kauf Sockel (E14 oder G9) und maximale Länge hinter der Glasabdeckung messen.', width: 640, height: 400 },
      ],
      table: {
        title: 'Backofenlampe und Kühlschranklampe im direkten Vergleich',
        headers: ['Kriterium', 'Backofenlampe (300 °C)', 'Kühlschranklampe'],
        rows: [
          ['Technik', 'Halogen oder Glühlampe (niemals LED)', 'Kompakte LED (1,5–3 W) oder Glühlampe'],
          ['Temperaturbereich', 'Bis 300 °C (Pyrolyse-geeignet prüfen)', '-20 °C bis +40 °C, feuchtigkeitsfest'],
          ['Übliche Sockel', 'E14 oder G9 Stiftsockel', 'E14 (T25 Röhrenform)'],
          ['Typische Leistung', '15 W, 25 W oder 40 W', '1,5–3 W LED (150–250 lm)'],
          ['Lichtfarbe', '2700 K Warmweiß', '4000 K Neutralweiß'],
        ],
      },
      sections: [
        { id: 'oven-fridge-tech', h2: 'Warum eine LED-Lampe im Backofen nicht funktioniert', body: 'Die Elektronik herkömmlicher LED-Lampen versagt bereits ab etwa 85 bis 100 °C. Ein Backofen erreicht beim Backen 220–250 °C und bei der Pyrolyse bis zu 500 °C. Verwenden Sie deshalb ausschließlich eine ausdrücklich für 300 °C (T300) zugelassene Backofenlampe mit hitzebeständigem Sockel. Schalten Sie vor dem Wechsel stets die Sicherung aus, lassen Sie den Garraum vollständig abkühlen und fassen Sie G9-Halogenlampen nur mit einem sauberen Tuch an, damit Hautfette das Quarzglas nicht schädigen.' },
        { id: 'fridge-led-choice', h2: 'Die richtige LED für den Kühlschrank auswählen', body: 'Im Kühlschrank ist eine kompakte E14-LED (T25, ca. 22–26 mm Durchmesser und 50–55 mm Länge) ideal: Sie entwickelt kaum Eigenwärme, leuchtet bei 4 °C sofort mit voller Helligkeit und hält viele Jahre. Mit 4000 K Neutralweiß wirken Lebensmittel besonders frisch und klar erkennbar.' },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [
        { q: 'Darf ich eine LED-Lampe in den Backofen einsetzen?', a: 'Nein. LED-Treiber und Lötstellen halten Backtemperaturen nicht stand. Verwenden Sie nur 300-°C-Backofenlampen (Glüh- oder Halogenlampe).' },
        { q: 'Passt eine normale E14-LED in den Kühlschrank?', a: 'Nur wenn sie als kompakte Röhrenform (T25, ca. 50 mm lang) hinter die Abdeckung passt und für niedrige Temperaturen geeignet ist.' },
        { q: 'Warum brennt eine neue G9-Backofenlampe schnell durch?', a: 'Häufig wurde das Glas mit bloßen Fingern berührt oder eine normale, nicht bis 300 °C zugelassene Halogenlampe eingesetzt.' },
      ],
    },
    nl: {
      tocLabel: 'Inhoudsopgave',
      tocItems: [
        { id: 'oven-fridge-table', label: 'Ovenlamp vs. koelkastlamp' },
        { id: 'oven-fridge-tech', label: 'Hittebestendig 300 °C vs. koude' },
        { id: 'partenaires-pertinents', label: 'Partnershops' },
        { id: 'faq', label: 'Veelgestelde vragen' },
      ],
      images: [
        { src: '/pins/cuisine.png', alt: 'Keukenverlichting: 300°C ovenlamp en E14 LED-koelkastlamp', caption: 'Een oven vereist een 300 °C gloei- of halogeenlamp; een koelkast werkt prima met een compacte E14 LED.', width: 640, height: 400 },
        { src: '/pins/lumens.png', alt: 'Fitting E14 of G9 en afmetingen controleren', caption: 'Controleer altijd de fitting (E14 of G9) en maximale lengte achter het afdekglas.', width: 640, height: 400 },
      ],
      table: {
        title: 'Ovenlamp en koelkastlamp naast elkaar',
        headers: ['Kenmerk', 'Ovenlamp (300 °C)', 'Koelkastlamp'],
        rows: [
          ['Technologie', 'Halogeen of gloeilamp (nooit LED)', 'Compacte LED (1,5–3 W) of gloeilamp'],
          ['Temperatuur', 'Tot 300 °C (controleer pyrolyse)', '-20 °C tot +40 °C, vochtbestendig'],
          ['Fitting', 'E14 of G9 steekfitting', 'E14 (T25 buisvorm)'],
          ['Vermogen', '15 W, 25 W of 40 W', '1,5–3 W LED (150–250 lm)'],
          ['Kleurtemperatuur', '2700 K warm wit', '4000 K neutraal wit'],
        ],
      },
      sections: [
        { id: 'oven-fridge-tech', h2: 'Waarom een LED-lamp nooit in een oven mag', body: 'De elektronica in een standaard LED-lamp raakt boven 85–100 °C defect. Een oven bereikt 220–250 °C tijdens het bakken en tot 500 °C bij pyrolyse. Gebruik daarom altijd een ovenlamp met expliciete 300 °C-markering (T300). Schakel vóór het vervangen altijd de stroom uit, laat de oven volledig afkoelen en raak een G9-halogeenlamp nooit met blote vingers aan.' },
        { id: 'fridge-led-choice', h2: 'De juiste E14 LED-lamp voor uw koelkast', body: 'In een koelkast geeft een compacte E14 LED (T25, 22–26 mm breed en 50–55 mm lang) direct vol licht bij 4 °C zonder extra warmte af te geven. Kies bij voorkeur 4000 K neutraal wit voor een helder zicht op alle producten.' },
      ],
      faqTitle: 'Veelgestelde vragen',
      faq: [
        { q: 'Kan ik een LED-lamp in mijn oven gebruiken?', a: 'Nee. LED-elektronica smelt of begeeft het ruim onder oventemperaturen. Gebruik altijd een 300 °C halogeen- of gloeilamp.' },
        { q: 'Welke fitting heeft een koelkastlamp meestal?', a: 'In Nederland en België is dat vrijwel altijd een kleine E14-fitting in compacte T25-buisvorm.' },
        { q: 'Waarom gaat mijn nieuwe G9-ovenlamp snel kapot?', a: 'Controleer of het een echte 300 °C-ovenlamp is en plaats halogeen altijd met een schone doek zonder vingerafdrukken.' },
      ],
    },
    es: {
      tocLabel: 'Índice de contenidos',
      tocItems: [
        { id: 'oven-fridge-table', label: 'Horno vs. frigorífico' },
        { id: 'oven-fridge-tech', label: 'Resistencia 300 °C y frío' },
        { id: 'partenaires-pertinents', label: 'Tiendas asociadas' },
        { id: 'faq', label: 'Preguntas frecuentes' },
      ],
      images: [
        { src: '/pins/cuisine.png', alt: 'Bombilla de horno 300 °C frente a bombilla LED E14 de frigorífico', caption: 'El horno exige bombillas de 300 °C (halógenas o incandescentes); la nevera admite LED E14 compactas.', width: 640, height: 400 },
        { src: '/pins/lumens.png', alt: 'Comprobar casquillo E14 o G9 y dimensiones para electrodomésticos', caption: 'Comprueba siempre el casquillo (E14 o G9) y la longitud máxima detrás del difusor.', width: 640, height: 400 },
      ],
      table: {
        title: 'Comparativa: bombilla de horno frente a bombilla de nevera',
        headers: ['Criterio', 'Bombilla de horno (300 °C)', 'Bombilla de frigorífico'],
        rows: [
          ['Tecnología', 'Halógena o incandescente (nunca LED)', 'LED compacta (1,5–3 W) o incandescente'],
          ['Temperatura', 'Hasta 300 °C (comprobar pirólisis)', '-20 °C a +40 °C, resistente a humedad'],
          ['Casquillo habitual', 'E14 o pines G9', 'E14 tubular T25'],
          ['Potencia típica', '15 W, 25 W o 40 W', '1,5–3 W LED (150–250 lm)'],
          ['Tono de luz', '2700 K blanco cálido', '4000 K blanco neutro'],
        ],
      },
      sections: [
        { id: 'oven-fridge-tech', h2: 'Por qué nunca debes instalar una bombilla LED en el horno', body: 'Los componentes electrónicos de una LED fallan por encima de 85–100 °C. Un horno doméstico trabaja a 220–250 °C y alcanza 500 °C en pirólisis. Compra siempre una lámpara marcada explícitamente "300 °C" (T300). Desconecta el diferencial antes de cambiarla, espera a que el interior enfríe por completo y sujeta las cápsulas halógenas G9 con un paño limpio.' },
        { id: 'fridge-led-choice', h2: 'Cómo elegir una bombilla LED para el frigorífico', body: 'En la nevera, una bombilla LED E14 tubular T25 (22–26 mm de diámetro y 50–55 mm de largo) enciende al instante a 4 °C, casi no genera calor y ofrece una luz neutra de 4000 K muy cómoda para ver los alimentos.' },
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Puedo poner una bombilla LED en el horno?', a: 'No. El calor del horno destruye rápidamente el driver LED. Usa siempre una bombilla específica de 300 °C.' },
        { q: '¿Qué casquillo llevan casi siempre los frigoríficos?', a: 'En Europa casi siempre llevan casquillo estrecho E14 en formato tubular compacto T25.' },
        { q: '¿Por qué se funde rápido una bombilla de horno G9?', a: 'Suele ocurrir si no es apta para 300 °C o si se tocó el cristal halógeno con los dedos sin paño.' },
      ],
    },
    it: {
      tocLabel: 'Indice della pagina',
      tocItems: [
        { id: 'oven-fridge-table', label: 'Forno vs. frigorifero' },
        { id: 'oven-fridge-tech', label: 'Resistenza 300 °C e freddo' },
        { id: 'partenaires-pertinents', label: 'Negozi partner' },
        { id: 'faq', label: 'Domande frequenti' },
      ],
      images: [
        { src: '/pins/cuisine.png', alt: 'Lampadina da forno 300 °C e lampadina LED E14 da frigorifero', caption: 'Nel forno servono lampadine certificate 300 °C; nel frigorifero una LED E14 compatta è ideale.', width: 640, height: 400 },
        { src: '/pins/lumens.png', alt: 'Verifica attacco E14 o G9 e dimensioni per elettrodomestici', caption: 'Verifica sempre attacco (E14 o G9) e lunghezza massima sotto la copertura in vetro.', width: 640, height: 400 },
      ],
      table: {
        title: 'Confronto tra lampadina da forno e da frigorifero',
        headers: ['Criterio', 'Lampadina forno (300 °C)', 'Lampadina frigorifero'],
        rows: [
          ['Tecnologia', 'Alogena o incandescenza (mai LED)', 'LED compatta (1,5–3 W) o incandescenza'],
          ['Temperatura', 'Fino a 300 °C (verificare pirolisi)', '-20 °C a +40 °C, resistente a umidità'],
          ['Attacco comune', 'E14 o bipin G9', 'E14 tubolare T25'],
          ['Potenza tipica', '15 W, 25 W o 40 W', '1,5–3 W LED (150–250 lm)'],
          ['Temperatura colore', '2700 K bianco caldo', '4000 K bianco neutro'],
        ],
      },
      sections: [
        { id: 'oven-fridge-tech', h2: 'Perché non montare mai una lampadina LED nel forno', body: 'L’elettronica interna di una lampadina LED cede già oltre 85–100 °C, mentre un forno lavora tra 220 e 250 °C (fino a 500 °C in pirolisi). Scegli sempre una lampada certificata "300 °C" (T300). Prima della sostituzione stacca la corrente, lascia raffreddare completamente la cavità e maneggia le capsule alogene G9 con un panno pulito.' },
        { id: 'fridge-led-choice', h2: 'Scegliere la lampadina LED giusta per il frigorifero', body: 'Nel frigorifero una LED E14 tubolare T25 (diametro 22–26 mm, lunghezza 50–55 mm) si accende all’istante a 4 °C, non scalda il vano e con 4000 K bianco neutro mostra i cibi con colori naturali.' },
      ],
      faqTitle: 'Domande frequenti',
      faq: [
        { q: 'Posso usare una lampadina LED nel forno?', a: 'No. Le alte temperature danneggiano subito il driver LED: utilizza solo lampadine certificate 300 °C.' },
        { q: 'Quale attacco usa di solito il frigorifero?', a: 'Quasi sempre un attacco piccolo E14 con bulbo tubolare compatto T25.' },
        { q: 'Perché la nuova lampadina alogena G9 del forno si è bruciata subito?', a: 'Verifica che sia certificata 300 °C e non toccare il vetro a mani nude durante il montaggio.' },
      ],
    },
  },
  'dusk-bulb': {
    en: {
      tocLabel: 'On this page',
      tocItems: [
        { id: 'dusk-tech', label: 'How dusk-to-dawn sensors work' },
        { id: 'dusk-install', label: 'Placement & IP44 outdoor rules' },
        { id: 'partenaires-pertinents', label: 'Partner stores' },
        { id: 'faq', label: 'Frequently asked questions' },
      ],
      images: [
        { src: '/pins/jardin.png', alt: 'Dusk-to-dawn LED bulb lighting an outdoor garden path automatically', caption: 'Built-in photocell turns the bulb on at dusk (~10–15 lux) and off at sunrise.', width: 640, height: 400 },
        { src: '/pins/terrasse.png', alt: 'Porch and terrace wall lantern with automatic dusk-to-dawn LED bulb', caption: 'Use clear or open-bottom lanterns so ambient daylight reaches the photocell.', width: 640, height: 400 },
        { src: '/pins/detecteur.png', alt: 'Difference between dusk photocell sensor and PIR motion sensor', caption: 'Photocells react to daylight levels; PIR sensors react to movement.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'dusk-tech', h2: 'How a dusk-to-dawn LED bulb works', body: 'A dusk-to-dawn bulb houses a tiny light sensor (photocell) inside its body. When outdoor daylight drops below roughly 10 to 15 lux at sunset, the bulb switches on automatically and stays lit until morning daylight rises above 30 to 40 lux. Leave the wall switch permanently ON: no timer, hub or rewiring is required. Choose 800 to 1055 lumens (8–10 W LED) in warm white 2700 K or 3000 K for welcoming porch and driveway visibility without harsh glare for neighbours.' },
        { id: 'dusk-install', h2: 'Avoiding false cycling and moisture damage', body: 'Two installation mistakes cause most complaints. First, frosted or heavily tinted glass fixtures trap the bulb’s own light, tricking the photocell into thinking it is daytime and causing rapid on/off cycling—always use clear glass or an open-bottom wall lantern. Second, the bulb itself is rarely waterproof; rely on an IP44 or IP54 outdoor luminaire, keep two dusk bulbs at least 1.5 metres apart, and never connect one to a dimmer switch.' },
      ],
      amzPicks: [
        { asin: 'B073QSXXCH', label: 'Osram Classic A E27 LED (pack of 3)', detail: 'Reliable E27 LED format for sheltered outdoor porch fixtures' },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Why does my dusk-to-dawn bulb keep blinking on and off?', a: 'Its own light is reflecting back onto the photocell inside a frosted or enclosed shade, or another nearby lamp is shining directly onto it.' },
        { q: 'Can I use a dusk-to-dawn bulb on a dimmer switch?', a: 'No. The internal photocell circuit requires steady mains voltage and will malfunction on a dimmer.' },
        { q: 'How much electricity does a dusk-to-dawn LED bulb use?', a: 'An 8–9 W LED running 10 hours per night uses roughly 30 kWh per year—around one-sixth the consumption of an old 60 W halogen.' },
      ],
    },
    de: {
      tocLabel: 'Inhaltsverzeichnis',
      tocItems: [
        { id: 'dusk-tech', label: 'So funktioniert der Dämmerungssensor' },
        { id: 'dusk-install', label: 'Montage & IP44 im Außenbereich' },
        { id: 'partenaires-pertinents', label: 'Partnershops' },
        { id: 'faq', label: 'Häufige Fragen' },
      ],
      images: [
        { src: '/pins/jardin.png', alt: 'Außenbeleuchtung im Garten mit LED-Dämmerungslampe', caption: 'Der integrierte Lichtsensor schaltet bei ca. 10–15 Lux automatisch ein.', width: 640, height: 400 },
        { src: '/pins/terrasse.png', alt: 'Außenwandleuchte auf der Terrasse mit Dämmerungssensor', caption: 'Klare oder nach unten offene Leuchten verhindern Fehlschaltungen.', width: 640, height: 400 },
        { src: '/pins/detecteur.png', alt: 'Unterschied Dämmerungssensor und Bewegungsmelder', caption: 'Dämmerungssensoren reagieren auf Helligkeit, PIR-Melder auf Bewegung.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'dusk-tech', h2: 'Funktionsweise und Lichtleistung einer Dämmerungslampe', body: 'Eine LED-Lampe mit Dämmerungssensor misst fortlaufend das Umgebungslicht. Sinkt die Helligkeit abends unter etwa 10 bis 15 Lux, schaltet sie selbstständig ein; im Morgengrauen (ab ca. 30–40 Lux) schaltet sie wieder aus. Der Wandschalter bleibt einfach eingeschaltet. Für Hauseingang, Carport oder Hof empfehlen sich 800 bis 1055 Lumen (8–10 W LED) in warmweißem Licht (2700 K–3000 K), das angenehm wirkt und Insekten weniger anzieht als kaltweißes Licht.' },
        { id: 'dusk-install', h2: 'Typische Montagefehler vermeiden', body: 'Verwenden Sie im Außenbereich stets eine Leuchte mit mindestens Schutzart IP44 und klarem Glas. Milchglas oder zu enge Gehäuse reflektieren das eigene Licht auf den Sensor, sodass die Lampe im Takt ein- und ausschaltet. Halten Sie mindestens 1,5 m Abstand zwischen zwei Sensorlampen und betreiben Sie die Lampe niemals an einem Dimmer.' },
      ],
      amzPicks: [
        { asin: 'B073QSXXCH', label: 'Osram Classic A E27 LED (3er-Pack)', detail: 'Robuste E27-LED für geschützte Außenleuchten' },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [
        { q: 'Warum blinkt meine Dämmerungslampe rhythmisch?', a: 'Eigenlicht wird von einer matten Abdeckung reflektiert oder eine Nachbarleuchte strahlt direkt auf den Sensor.' },
        { q: 'Funktioniert eine Dämmerungslampe am Dimmer?', a: 'Nein, die interne Sensorelektronik benötigt volle Netzspannung ohne Dimmer.' },
        { q: 'Wie hoch ist der jährliche Stromverbrauch?', a: 'Eine 8–9 W LED bei 10 Stunden pro Nacht verbraucht rund 30 kWh im Jahr.' },
      ],
    },
    nl: {
      tocLabel: 'Inhoudsopgave',
      tocItems: [
        { id: 'dusk-tech', label: 'Werking van de schemersensor' },
        { id: 'dusk-install', label: 'Plaatsing & IP44 buiten' },
        { id: 'partenaires-pertinents', label: 'Partnershops' },
        { id: 'faq', label: 'Veelgestelde vragen' },
      ],
      images: [
        { src: '/pins/jardin.png', alt: 'Tuinverlichting met automatische LED-schemerlamp', caption: 'De lichtsensor schakelt rond 10–15 lux automatisch in bij schemering.', width: 640, height: 400 },
        { src: '/pins/terrasse.png', alt: 'Buitenlamp op terras met dag-nachtsensor', caption: 'Gebruik helder glas of een open armatuur zodat daglicht de sensor bereikt.', width: 640, height: 400 },
        { src: '/pins/detecteur.png', alt: 'Verschil schemersensor en bewegingssensor', caption: 'Een schemersensor reageert op lichtniveau, niet op beweging.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'dusk-tech', h2: 'Hoe werkt een LED-lamp met schemersensor?', body: 'Een schemerlamp bevat een ingebouwde lichtsensor die bij zonsondergang (onder 10–15 lux) automatisch inschakelt en bij zonsopkomst (boven 30–40 lux) weer uitschakelt. De wandschakelaar blijft gewoon aan staan. Voor een voordeur of oprit zijn 800 tot 1055 lumen (8–10 W LED) in 2700 K of 3000 K warm wit ideaal.' },
        { id: 'dusk-install', h2: 'Knipperen en vochtschade voorkomen', body: 'Gebruik buiten altijd een armatuur met minimaal IP44 en helder glas. Matglas weerkaatst het eigen licht naar de sensor waardoor de lamp blijft aan- en uitgaan. Plaats twee schemerlampen minimaal 1,5 meter uit elkaar en sluit ze nooit aan op een dimmer.' },
      ],
      amzPicks: [
        { asin: 'B073QSXXCH', label: 'Osram Classic A E27 LED (3-pack)', detail: 'Betrouwbare E27 LED voor buitenarmaturen' },
      ],
      faqTitle: 'Veelgestelde vragen',
      faq: [
        { q: 'Waarom knippert mijn schemerlamp aan en uit?', a: 'Het eigen licht weerkaatst via matglas terug op de sensor, of een andere lamp schijnt er direct op.' },
        { q: 'Mag een schemerlamp op een dimmer?', a: 'Nee, de interne sensor heeft constante netspanning nodig.' },
        { q: 'Wat kost een schemerlamp per jaar aan stroom?', a: 'Een 8–9 W LED verbruikt bij 10 uur per nacht ongeveer 30 kWh per jaar.' },
      ],
    },
    es: {
      tocLabel: 'Índice de contenidos',
      tocItems: [
        { id: 'dusk-tech', label: 'Cómo funciona el sensor crepuscular' },
        { id: 'dusk-install', label: 'Instalación exterior IP44' },
        { id: 'partenaires-pertinents', label: 'Tiendas asociadas' },
        { id: 'faq', label: 'Preguntas frecuentes' },
      ],
      images: [
        { src: '/pins/jardin.png', alt: 'Iluminación exterior de jardín con bombilla LED crepuscular automática', caption: 'La fotocélula integrada enciende la bombilla al caer la luz bajo 10–15 lux.', width: 640, height: 400 },
        { src: '/pins/terrasse.png', alt: 'Aplique de terraza con bombilla LED con sensor día-noche', caption: 'Usa faroles de cristal transparente para evitar que el propio haz confunda al sensor.', width: 640, height: 400 },
        { src: '/pins/detecteur.png', alt: 'Diferencia entre sensor crepuscular y detector de movimiento PIR', caption: 'El sensor crepuscular detecta la oscuridad; el PIR detecta movimiento.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'dusk-tech', h2: 'Cómo funciona una bombilla LED con sensor crepuscular', body: 'Una bombilla crepuscular integra una fotocélula que mide la luz ambiental. Al anochecer, cuando la iluminancia baja de unos 10–15 lux, se enciende sola y permanece activa hasta el amanecer (por encima de 30–40 lux). Basta con dejar el interruptor encendido, sin temporizadores ni domótica. Para una entrada o porche, 800–1055 lúmenes (8–10 W LED) en 2700 K o 3000 K ofrecen una luz cálida y segura.' },
        { id: 'dusk-install', h2: 'Cómo evitar parpadeos y problemas de humedad', body: 'En exteriores utiliza siempre luminarias con grado mínimo IP44 y difusor transparente. Los cristales opacos reflejan la luz propia hacia el sensor provocando ciclos de encendido y apagado. Mantén al menos 1,5 m entre dos bombillas crepusculares y no las conectes nunca a un regulador.' },
      ],
      amzPicks: [
        { asin: 'B073QSXXCH', label: 'Osram Classic A E27 LED (pack de 3)', detail: 'Formato E27 fiable para apliques exteriores protegidos' },
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Por qué mi bombilla crepuscular se enciende y apaga continuamente?', a: 'Porque su propia luz rebota en un difusor opaco o recibe luz directa de otra farola cercana.' },
        { q: '¿Se puede usar con regulador de intensidad?', a: 'No, el circuito del sensor necesita tensión estable y no admite reguladores.' },
        { q: '¿Cuánto consume al año una bombilla crepuscular LED?', a: 'Un modelo de 8–9 W encendido 10 horas cada noche consume unos 30 kWh al año.' },
      ],
    },
    it: {
      tocLabel: 'Indice della pagina',
      tocItems: [
        { id: 'dusk-tech', label: 'Come funziona il sensore crepuscolare' },
        { id: 'dusk-install', label: 'Installazione esterna IP44' },
        { id: 'partenaires-pertinents', label: 'Negozi partner' },
        { id: 'faq', label: 'Domande frequenti' },
      ],
      images: [
        { src: '/pins/jardin.png', alt: 'Illuminazione da giardino con lampadina LED crepuscolare automatica', caption: 'La fotocellula integrata accende la lampada al tramonto sotto 10–15 lux.', width: 640, height: 400 },
        { src: '/pins/terrasse.png', alt: 'Applique da terrazzo con lampadina LED sensore giorno-notte', caption: 'Scegli lanterne con vetro trasparente per non ostacolare il sensore di luce.', width: 640, height: 400 },
        { src: '/pins/detecteur.png', alt: 'Differenza tra sensore crepuscolare e sensore di movimento PIR', caption: 'Il crepuscolare reagisce alla luce naturale, il PIR al passaggio.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'dusk-tech', h2: 'Come funziona una lampadina LED crepuscolare', body: 'La lampadina crepuscolare integra una fotocellula che rileva la luce diurna. Al tramonto, sotto circa 10–15 lux, si accende automaticamente e si spegne all’alba sopra 30–40 lux. È sufficiente lasciare l’interruttore acceso senza timer esterni. Per ingressi, vialetti e porticati, una potenza di 8–10 W LED pari a 800–1055 lumen in bianco caldo 2700 K o 3000 K garantisce visibilità sicura senza abbagliare i passanti né attirare troppi insetti notturni. Controlla anche il grado di resa cromatica (CRI ≥ 80) e l’angolo di fascio ampio (almeno 200°) se la lanterna illumina una scala o un cancello pedonale. Rispetto a un timer meccanico da quadro elettrico, la lampadina crepuscolare si adatta da sola al cambio di stagione: in inverno si accende intorno alle 17 e si spegne verso le 7:30, mentre in estate rimane accesa solo dalle 21:30 alle 5:30 senza alcuna regolazione manuale.' },
        { id: 'dusk-install', h2: 'Come evitare accensioni cicliche e umidità', body: 'All’esterno utilizza sempre un apparecchio con grado minimo IP44 e vetro trasparente. Il vetro satinato riflette la luce emessa sul sensore causando lampeggi continui. Mantieni almeno 1,5 metri tra due lampadine crepuscolari e non collegarle mai a un dimmer o a un interruttore con spia luminosa integrata che potrebbe causare lievi sfarfallii a riposo. Se desideri illuminazione soltanto al passaggio per risparmiare ulteriore energia o evitare luce continua vicino alle finestre della camera da letto, valuta invece una lampadina LED con sensore di movimento radar o PIR integrato, oppure un faretto esterno IP65 con rilevatore orientabile e temporizzazione regolabile da 30 secondi a 5 minuti.' },
      ],
      amzPicks: [
        { asin: 'B073QSXXCH', label: 'Osram Classic A E27 LED (confezione da 3)', detail: 'Lampadina E27 affidabile per apparecchi esterni protetti' },
      ],
      faqTitle: 'Domande frequenti',
      faq: [
        { q: 'Perché la lampadina crepuscolare continua ad accendersi e spegnersi?', a: 'La propria luce si riflette su un diffusore opaco oppure un altro punto luce illumina direttamente il sensore.' },
        { q: 'È compatibile con un dimmer?', a: 'No, il circuito crepuscolare richiede tensione fissa senza variatore.' },
        { q: 'Quanto consuma in un anno una LED crepuscolare?', a: 'Una LED da 8–9 W accesa 10 ore a notte consuma circa 30 kWh all’anno.' },
      ],
    },
  },
  'motion-sensor': {
    en: {
      tocLabel: 'On this page',
      tocItems: [
        { id: 'sensor-criteria', label: 'Key buying criteria (PIR, USB-C, CRI)' },
        { id: 'sensor-placement', label: 'Where to mount rechargeable sensor lights' },
        { id: 'partenaires-pertinents', label: 'Partner stores' },
        { id: 'faq', label: 'Frequently asked questions' },
      ],
      images: [
        { src: '/images/illustrations/regler-detecteur-mouvement-1200.webp', alt: 'PIR motion sensor detection zone: 120 degree angle and 3 metre range', caption: 'A standard PIR sensor covers roughly 120° up to 3 metres—aim it across the walking path.', width: 1200, height: 675 },
        { src: '/pins/detecteur.png', alt: 'Rechargeable LED motion sensor bar for closets and hallways', caption: 'Pick a model with a night-only dusk sensor so it stays off during daylight.', width: 640, height: 400 },
        { src: '/pins/couloir.png', alt: 'Wire-free hallway and staircase automatic night lighting', caption: 'Magnetic mounting plates let you unclip the bar in seconds for USB-C recharging.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'sensor-criteria', h2: 'Key criteria: battery capacity, PIR sensor and light quality', body: 'A reliable rechargeable motion sensor light should combine a 1,500–2,200 mAh USB-C battery, a dual PIR + daylight sensor (so it never wastes charge in daytime), and magnetic 3M mounting strips for effortless recharging. For brightness, aim for 100–180 lumens on a 20 cm bar inside narrow shelves and 250–400 lumens on a 30–40 cm bar for deep wardrobes, kitchen counters or unwired cellars. Three selectable color temperatures (3000 K warm white for nighttime hallways, 4000 K neutral white for wardrobes, 6000 K cool white for utility spaces) plus stepless dimming make the same light bar versatile across rooms.' },
        { id: 'sensor-placement', h2: 'Best placement for closets, stairs and unwired cellars', body: 'Inside a wardrobe, stick the magnetic strip 5 cm back from the front edge of the top shelf so light falls onto clothes instead of the back wall. Along stairs or hallways, mount bars low at 25–35 cm in 3000 K warm white to guide steps without waking the household. Keep PIR sensors away from heaters or fridge vents, whose warm drafts trigger constant false activations.' },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'How long does a rechargeable motion sensor light last between charges?', a: 'In auto night-sensor mode with 10 to 15 triggers per day, a 1,500–2,000 mAh USB-C model typically lasts 3 to 6 weeks per charge.' },
        { q: 'Do rechargeable sensor bars work in an unwired cellar or loft?', a: 'Yes—that is one of their best uses. Mount one 40 cm bar near the entrance and another over shelves, then unclip magnetically to recharge upstairs.' },
        { q: 'Why does my motion sensor light turn on in daylight?', a: 'Switch it from "All-day motion" mode to "Night / Auto-dark" mode so the built-in photocell blocks daytime triggers.' },
      ],
    },
    de: {
      tocLabel: 'Inhaltsverzeichnis',
      tocItems: [
        { id: 'sensor-criteria', label: 'Kaufkriterien: Akku, PIR & Lichtfarbe' },
        { id: 'sensor-placement', label: 'Optimale Montage im Schrank & Flur' },
        { id: 'partenaires-pertinents', label: 'Partnershops' },
        { id: 'faq', label: 'Häufige Fragen' },
      ],
      images: [
        { src: '/images/illustrations/regler-detecteur-mouvement-1200.webp', alt: 'Erfassungsbereich eines PIR-Bewegungsmelders: 120 Grad und 3 Meter', caption: 'PIR-Sensoren erfassen Bewegungen im Winkel von ca. 120° bis 3 m Reichweite.', width: 1200, height: 675 },
        { src: '/pins/detecteur.png', alt: 'Wiederaufladbare LED-Sensorleuchte für Schrank und Flur', caption: 'Der Nachtmodus verhindert unnötiges Einschalten bei Tageslicht.', width: 640, height: 400 },
        { src: '/pins/couloir.png', alt: 'Kabellose Orientierungsbeleuchtung für Flur und Treppe', caption: 'Dank Magnethalterung lässt sich die Leiste zum USB-C-Laden einfach abnehmen.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'sensor-criteria', h2: 'Worauf es bei kabellosen LED-Sensorleuchten ankommt', body: 'Achten Sie auf einen Lithium-Akku mit 1.500 bis 2.200 mAh und USB-C-Anschluss, einen kombinierten PIR- und Dämmerungssensor (Nachtmodus) sowie eine magnetische Halterung. Für kleine Fächer reichen 100–180 Lumen (20 cm), für tiefe Kleiderschränke, Küchenunterschränke oder stromlose Keller empfehlen sich 250–400 Lumen (30–40 cm). Wählbare Lichtfarben (3000 K Warmweiß im Flur, 4000 K Neutralweiß im Schrank) und stufenloses Dimmen verlängern zudem die Akkulaufzeit.' },
        { id: 'sensor-placement', h2: 'Richtige Platzierung in Schrank, Treppe und Keller', body: 'Befestigen Sie die Magnetstreifen im Schrank etwa 5 cm hinter der Vorderkante, damit die Kleidung gleichmäßig ausgeleuchtet wird. Im Flur oder Treppenhaus sorgt eine Montage in 25–35 cm Höhe mit 3000 K für blendfreies Nachtlicht. Meiden Sie Wärmequellen wie Heizkörper direkt vor dem PIR-Sensor.' },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [
        { q: 'Wie lange hält der Akku einer LED-Sensorleuchte?', a: 'Im Automatik-Nachtmodus mit 10–15 Auslösungen pro Tag hält ein 1.500–2.000 mAh Akku meist 3 bis 6 Wochen.' },
        { q: 'Eignen sich diese Leuchten für einen Keller ohne Strom?', a: 'Ja, besonders Modelle ab 30–40 cm mit Magnethalterung zum schnellen Aufladen in der Wohnung.' },
        { q: 'Warum schaltet die Leuchte auch tagsüber ein?', a: 'Stellen Sie den Schalter vom Tagesmodus in den Nachtmodus (Sonne/Mond-Symbol), damit der Lichtsensor aktiv ist.' },
      ],
    },
    nl: {
      tocLabel: 'Inhoudsopgave',
      tocItems: [
        { id: 'sensor-criteria', label: 'Aankoopcriteria: accu, PIR & lichtkleur' },
        { id: 'sensor-placement', label: 'Beste plaatsing in kast, hal & kelder' },
        { id: 'partenaires-pertinents', label: 'Partnershops' },
        { id: 'faq', label: 'Veelgestelde vragen' },
      ],
      images: [
        { src: '/images/illustrations/regler-detecteur-mouvement-1200.webp', alt: 'Detectiebereik van een PIR-bewegingssensor: 120 graden en 3 meter', caption: 'Een PIR-sensor detecteert beweging over ongeveer 120° tot 3 meter.', width: 1200, height: 675 },
        { src: '/pins/detecteur.png', alt: 'Oplaadbare LED-sensorlamp voor kledingkast en hal', caption: 'De nachtmodus voorkomt onnodig inschakelen bij daglicht.', width: 640, height: 400 },
        { src: '/pins/couloir.png', alt: 'Draadloze automatische verlichting voor gang en trap', caption: 'Met magnetische strips klikt u de lamp los om via USB-C op te laden.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'sensor-criteria', h2: 'Waar let u op bij een oplaadbare sensorlamp?', body: 'Kies bij voorkeur een USB-C-accu van 1.500 tot 2.200 mAh, een gecombineerde PIR- en schemersensor (nachtstand) en magnetische montageplaatjes. Reken op 100–180 lumen (20 cm) voor kleine schappen en 250–400 lumen (30–40 cm) voor diepe kledingkasten, keukenkastjes of een kelder zonder stroom. Drie kleurtemperaturen (3000 K voor gangen, 4000 K voor kledingkasten) en traploos dimmen maken de lamp breed inzetbaar.' },
        { id: 'sensor-placement', h2: 'Slim plaatsen in kast, trap en kelder', body: 'Plak de magneetstrip in een kast 5 cm vanaf de voorrand zodat kleding egaal verlicht wordt. Monteer langs trappen of gangen op 25–35 cm hoogte in 3000 K warm wit. Houd de PIR-sensor uit de buurt van radiatoren of warme luchtstromen.' },
      ],
      faqTitle: 'Veelgestelde vragen',
      faq: [
        { q: 'Hoe lang gaat de accu mee tussen laadbeurten?', a: 'In de automatische nachtstand gaat een 1.500–2.000 mAh model gemiddeld 3 tot 6 weken mee.' },
        { q: 'Werkt dit goed in een kelder zonder stopcontact?', a: 'Ja, met een 40 cm magnetische balk heeft u direct licht en laadt u de lamp eenvoudig boven op.' },
        { q: 'Waarom gaat mijn sensorlamp overdag aan?', a: 'Zet de schakelaar van dag-en-nachtstand op de nachtstand zodat de lichtsensor daglicht herkent.' },
      ],
    },
    es: {
      tocLabel: 'Índice de contenidos',
      tocItems: [
        { id: 'sensor-criteria', label: 'Criterios clave: PIR, USB-C y lúmenes' },
        { id: 'sensor-placement', label: 'Dónde colocar la barra LED recargable' },
        { id: 'partenaires-pertinents', label: 'Tiendas asociadas' },
        { id: 'faq', label: 'Preguntas frecuentes' },
      ],
      images: [
        { src: '/images/illustrations/regler-detecteur-mouvement-1200.webp', alt: 'Zona de detección de un sensor PIR: ángulo de 120 grados y 3 metros', caption: 'El sensor PIR cubre unos 120° y 3 metros de alcance frontal.', width: 1200, height: 675 },
        { src: '/pins/detecteur.png', alt: 'Barra LED recargable con sensor de movimiento para armario y pasillo', caption: 'El modo nocturno evita encendidos innecesarios con luz natural.', width: 640, height: 400 },
        { src: '/pins/couloir.png', alt: 'Iluminación inalámbrica automática para pasillos y escaleras', caption: 'La fijación magnética permite retirar la barra en segundos para cargarla por USB-C.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'sensor-criteria', h2: 'Cómo elegir la mejor lámpara recargable con sensor', body: 'Busca una batería USB-C de 1.500 a 2.200 mAh, sensor PIR combinado con sensor crepuscular (modo noche) y fijación magnética 3M. Para baldas pequeñas bastan 100–180 lúmenes (20 cm), mientras que armarios profundos, encimeras o trasteros sin enchufe agradecen 250–400 lúmenes (30–40 cm). Poder alternar entre 3000 K (pasillos nocturnos) y 4000 K (vestidores) junto con atenuación regulable maximiza la autonomía.' },
        { id: 'sensor-placement', h2: 'Colocación ideal en armarios, pasillos y trasteros', body: 'En armarios, coloca la barra a 5 cm del borde frontal para iluminar la ropa sin sombras. En pasillos o escaleras, móntala a 25–35 cm del suelo en blanco cálido 3000 K. Evita orientar el sensor PIR hacia radiadores o rejillas de calor.' },
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Cuánto dura la batería en modo detección?', a: 'Con 10 a 15 activaciones diarias en modo noche, una batería de 1.500–2.000 mAh dura entre 3 y 6 semanas.' },
        { q: '¿Sirve para un trastero o sótano sin electricidad?', a: 'Sí, una barra magnética de 30–40 cm se instala sin cables y se recarga en casa por USB-C.' },
        { q: '¿Por qué se enciende también de día?', a: 'Cambia el selector del modo detección continua al modo noche para activar la fotocélula.' },
      ],
    },
    it: {
      tocLabel: 'Indice della pagina',
      tocItems: [
        { id: 'sensor-criteria', label: 'Criteri chiave: PIR, USB-C e lumen' },
        { id: 'sensor-placement', label: 'Dove montare la barra LED ricaricabile' },
        { id: 'partenaires-pertinents', label: 'Negozi partner' },
        { id: 'faq', label: 'Domande frequenti' },
      ],
      images: [
        { src: '/images/illustrations/regler-detecteur-mouvement-1200.webp', alt: 'Campo di rilevamento sensore PIR: angolo 120 gradi e portata 3 metri', caption: 'Il sensore PIR rileva il movimento su circa 120° fino a 3 metri.', width: 1200, height: 675 },
        { src: '/pins/detecteur.png', alt: 'Barra LED ricaricabile con sensore di movimento per armadio e corridoio', caption: 'La modalità notturna evita accensioni superflue durante il giorno.', width: 640, height: 400 },
        { src: '/pins/couloir.png', alt: 'Illuminazione automatica senza fili per corridoio e scale', caption: 'Le piastrine magnetiche consentono di staccare la barra per la ricarica USB-C.', width: 640, height: 400 },
      ],
      sections: [
        { id: 'sensor-criteria', h2: 'Come scegliere una luce ricaricabile con sensore', body: 'Scegli una batteria USB-C da 1.500–2.200 mAh, un sensore PIR abbinato al sensore crepuscolare (modalità notte) e fissaggio magnetico 3M. Per piccoli ripiani bastano 100–180 lumen (20 cm); per armadi profondi, sottopensili o cantine senza corrente servono 250–400 lumen (30–40 cm). Tre temperature di colore (3000 K per corridoi notturni, 4000 K per cabine armadio) e intensità regolabile ottimizzano l’autonomia.' },
        { id: 'sensor-placement', h2: 'Posizionamento ideale in armadio, scale e cantina', body: 'Nell’armadio posiziona la barra a 5 cm dal bordo anteriore del ripiano. In corridoio o lungo le scale montala a 25–35 cm da terra in luce calda 3000 K. Evita di puntare il sensore PIR verso termosifoni o correnti d’aria calda.' },
      ],
      faqTitle: 'Domande frequenti',
      faq: [
        { q: 'Quanto dura la batteria tra una ricarica e l’altra?', a: 'In modalità notturna automatica con 10–15 passaggi al giorno, una batteria da 1.500–2.000 mAh dura 3–6 settimane.' },
        { q: 'Funziona bene in una cantina senza elettricità?', a: 'Sì, una barra magnetica da 30–40 cm illumina subito all’apertura e si ricarica in casa via USB-C.' },
        { q: 'Perché si accende anche di giorno?', a: 'Sposta il selettore dalla modalità rilevamento continuo alla modalità notte per attivare il sensore di luminosità.' },
      ],
    },
  },
  'gu10-gu53': {
    en: {
      tocLabel: 'On this page',
      tocItems: [
        { id: 'gu10-table', label: 'GU10 vs GU5.3 comparison table' },
        { id: 'gu10-conversion', label: 'Converting 12V GU5.3 to 230V GU10' },
        { id: 'partenaires-pertinents', label: 'Partner stores' },
        { id: 'faq', label: 'Frequently asked questions' },
      ],
      images: [
        { src: '/pins/gu10-gu53.png', alt: 'GU10 twist-and-lock mains spotlight versus GU5.3 MR16 12V two-pin spotlight', caption: 'GU10 has two lugged pins 10 mm apart (230V); GU5.3 has two thin pins 5.3 mm apart (12V).', width: 640, height: 400 },
        { src: '/pins/spots.png', alt: 'Recessed ceiling LED spotlights installation', caption: 'Switching to mains GU10 removes ageing 12V halogen transformers that cause LED flicker.', width: 640, height: 400 },
        { src: '/pins/cuisine.png', alt: 'Kitchen ceiling GU10 LED spotlights in neutral white', caption: 'Choose 3000K–4000K and CRI 90+ for kitchen worktop spotlights.', width: 640, height: 400 },
        { src: '/pins/2700-4000.png', alt: 'Color temperature comparison 2700K warm white vs 4000K neutral white', caption: 'Warm white 2700K suits living rooms; neutral white 4000K suits task zones.', width: 640, height: 400 },
      ],
      table: {
        title: 'GU10 (230 V) vs GU5.3 / MR16 (12 V) comparison',
        headers: ['Specification', 'GU10', 'GU5.3 (MR16)'],
        rows: [
          ['Voltage', 'Mains 220–240 V AC (no transformer)', '12 V AC/DC (requires transformer/driver)'],
          ['Pin spacing & shape', '10 mm, twist-and-lock lugs', '5.3 mm, straight thin pins'],
          ['LED retrofit reliability', 'Direct swap, zero transformer flicker', 'Old halogen transformers often cause flicker'],
          ['Bathroom Zone 1', 'IP65 sealed fixture required', 'SELV 12 V preferred where regulations require it'],
        ],
      },
      sections: [
        { id: 'gu10-conversion', h2: 'When to convert GU5.3 12V spots to GU10 230V', body: 'In dry rooms (kitchen, hallway, living room), replacing old 12 V halogen transformers with simple GU10 lampholders eliminates transformer hum, minimum-load flicker and future driver failures. Always isolate the circuit at the consumer unit first, verify the ceiling fitting accepts a GU10 ceramic holder, and keep 12 V SELV lighting in wet shower zones where local wiring regulations mandate extra-low voltage.' },
      ],
      amzPicks: [
        { asin: 'B073FT1QT2', label: 'Philips GU10 WarmGlow dimmable LED (pack of 6)', detail: '345 lm · 2200–2700 K · reliable mains GU10 replacement' },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Can I put a GU10 bulb into a GU5.3 socket?', a: 'No. The pin spacing (10 mm vs 5.3 mm) and voltage (230 V vs 12 V) are completely incompatible.' },
        { q: 'Why do LED GU5.3 bulbs flicker on my old halogen ceiling lights?', a: 'Halogen electronic transformers usually require a 20–35 W minimum load. A 5 W LED falls below that threshold, causing flicker or shutdown unless you swap to an LED 12 V driver or convert to GU10.' },
        { q: 'Which beam angle should I pick for GU10 ceiling spots?', a: 'Choose 36° to 60° for general room lighting and 110°–120° wide-beam spots for low ceilings or even hallway coverage.' },
      ],
    },
  },
};

export function lot1EnrichFor(lang: string, pagePath: string): Lot1EnrichBlock | null {
  if (lang === 'fr') return null;
  const clean = pagePath.split('/').filter(Boolean).join('/');
  const topic = PATH_TO_TOPIC[clean];
  if (!topic) return null;
  const key = (lang === 'uk' || lang === 'ca' ? 'en' : lang) as Exclude<HubLang, 'fr'>;
  return DATA[topic]?.[key] ?? null;
}
