import type { PiloteGuide } from '../types';
import { DIMMABLE_ASINS as A, ILLUSTRATION, MARKETS_DIMMER, MARKETS_E27, MARKETS_GU10 } from './products';

const PROSE = `
<h2 id="cosa-significa-dimmerabile">Cosa significa esattamente «dimmerabile»</h2>
<p>Un dimmer non abbassa la tensione come un rubinetto: <strong>taglia</strong> la forma d’onda della corrente a ogni semiperiodo, così la lampadina riceve porzioni di corrente più o meno lunghe. A una lampadina a incandescenza non importava: il filamento si scaldava semplicemente meno. Una lampadina LED invece è alimentata da un piccolo circuito elettronico nascosto nell’attacco, il <strong>driver</strong>.</p>
<p>In una lampadina <strong>dimmerabile</strong> il driver sa leggere la corrente tagliata e abbassare la luce dolcemente. In una lampadina <strong>non dimmerabile</strong> no: con un dimmer sfarfalla, ronza, si spegne a metà corsa o si guasta presto. Con un normale interruttore acceso/spento, i due tipi si comportano esattamente allo stesso modo.</p>
<p>Tutti i collegamenti e le regolazioni sono nella nostra <a href="/it/guide/lampadine-led-dimmerabili/">guida alle lampadine LED dimmerabili e ai dimmer</a>.</p>
<h2 id="come-riconoscerla">Come capire se una lampadina è dimmerabile</h2>
<ol>
<li><strong>La confezione</strong>: «dimmerabile», spesso con il simbolo del dimmer. Le non dimmerabili mostrano a volte lo stesso simbolo barrato.</li>
<li><strong>La scheda prodotto</strong>: «dimmerabile» compare di solito nel titolo. Se non compare da nessuna parte, consideratela non dimmerabile.</li>
<li><strong>L’attacco o il vetro</strong> della lampadina già montata: lì è stampato il codice, che porta alla scheda tecnica.</li>
</ol>
<div class="gp1-callout"><strong>Buona abitudine:</strong> su uno stesso circuito con dimmer, comprate tutte le lampadine dello stesso modello e marca. Due driver diversi sullo stesso dimmer raramente si comportano allo stesso modo.</div>
<h2 id="taglio-inizio-o-fine">Dimmer a taglio di inizio o di fine fase</h2>
<ul>
<li><strong>Taglio di inizio fase</strong> («leading edge» o «TRIAC»): la tecnica dei dimmer pensati per alogene e incandescenza. Con i LED provoca più spesso ronzio e sfarfallio a bassa intensità.</li>
<li><strong>Taglio di fine fase</strong> («trailing edge»): la modalità consigliata dalla maggior parte dei produttori di lampadine LED nelle istruzioni.</li>
<li><strong>Dimmer universale</strong>: riconosce il carico o si imposta su una delle due modalità. È la scelta più semplice per sostituire un vecchio dimmer.</li>
</ul>
<p>Le istruzioni del dimmer e della lampadina indicano la modalità prevista. Se non coincidono, nessuna lampadina dimmerabile funzionerà perfettamente. Se i faretti GU10 continuano a sfarfallare, seguite la nostra <a href="/it/guide/sfarfallio-gu10-led-dimmer-diagnosi/">diagnosi dello sfarfallio GU10 LED con dimmer</a>.</p>
<h2 id="carico-minimo">Calcolare il carico minimo e massimo</h2>
<p>Un dimmer lavora in un intervallo di potenza indicato nelle istruzioni, spesso con un intervallo specifico per i LED. Un vecchio dimmer per alogene si aspetta di solito alcune decine di watt come minimo, mentre una lampadina LED ne consuma pochi: è la prima causa di sfarfallio.</p>
<p>Sommate la <strong>potenza reale</strong> dei LED, cioè i watt stampati sulla scatola, non l’«equivalente». Esempio con i faretti GU10 da 3,8 W della nostra selezione:</p>
<div class="gp1-tablebox"><table><thead><tr><th>Numero di faretti GU10 da 3,8 W</th><th>Carico totale del circuito</th></tr></thead><tbody><tr><td>1</td><td>3,8 W</td></tr><tr><td>3</td><td>11,4 W</td></tr><tr><td>6</td><td>22,8 W</td></tr><tr><td>10</td><td>38 W</td></tr></tbody></table></div>
<p>Confrontate il totale con l’intervallo LED delle istruzioni. Sotto il minimo la luce trema o non scende abbastanza; sopra il massimo il dimmer si scalda. Aggiungere una lampadina sullo stesso circuito o scegliere un dimmer con regolazione del minimo spesso risolve.</p>
<h2 id="senza-dimmer">Regolare la luce senza dimmer</h2>
<ul>
<li><strong>Lampadine a livelli</strong>: cambiano intensità quando spegnete e riaccendete rapidamente con l’interruttore abituale. Philips chiama questa funzione SceneSwitch. Comodo in camera da letto, senza toccare l’impianto.</li>
<li><strong>Lampadine smart</strong>: si regolano con l’app, la voce o un telecomando. Vanno su un interruttore normale, <strong>mai dietro un dimmer</strong>. Per scegliere leggete <a href="/it/articoli/lampadina-smart-wifi-o-zigbee/">lampadina smart: Wi-Fi o Zigbee</a> e il nostro <a href="/it/confronti/smart/">confronto delle lampadine smart</a>.</li>
</ul>
<h2 id="warmglow">WarmGlow: la luce che diventa più calda abbassandola</h2>
<p>Una lampadina a incandescenza diventava più arancione quando la si abbassava; un LED normale mantiene la stessa tonalità e sembra solo più scuro. Le lampadine <strong>WarmGlow</strong> di Philips riproducono l’effetto: la loro tonalità passa da circa 2.700 K a 2.200 K abbassando l’intensità. In soggiorno o in sala da pranzo l’effetto è più accogliente. I modelli decorativi a filamento sono presentati in <a href="/it/articoli/lampadina-filamento-vintage/">lampadina a filamento vintage</a>.</p>
<h2 id="sostituire-dimmer">Sostituire un vecchio dimmer: i passaggi</h2>
<ol>
<li><strong>Abbassate l’interruttore magnetotermico</strong> del circuito luci nel quadro elettrico, non solo l’interruttore a muro.</li>
<li><strong>Verificate l’assenza di tensione</strong> con un cercafase o un tester prima di toccare qualsiasi filo.</li>
<li><strong>Fotografate il cablaggio esistente</strong> e identificate i fili: un dimmer a 2 fili come il Legrand dooxie della nostra selezione non ha bisogno del neutro.</li>
<li><strong>Collegate il nuovo dimmer</strong> secondo le istruzioni, rimontate la placca e ridate corrente.</li>
<li><strong>Regolate il minimo</strong> se il dimmer lo consente: fino alla luce più bassa stabile, senza sfarfallio.</li>
</ol>
<p>In caso di dubbi sui fili o su un impianto deviato, rivolgetevi a un elettricista abilitato.</p>
<h2 id="sfarfalla-ancora">Se il LED sfarfalla o ronza ancora</h2>
<p>Anche una lampadina dimmerabile ben scelta può dare problemi con un dimmer inadatto. Per i faretti seguite la <a href="/it/guide/sfarfallio-gu10-led-dimmer-diagnosi/">diagnosi dello sfarfallio GU10</a>; più completo è il nostro articolo <a href="https://1piece1ampoule.fr/articles/ampoule-led-qui-clignote/" hreflang="fr">lampadina LED che sfarfalla</a> (in francese). Il nostro <a href="/it/confronti/gu10/">confronto GU10</a> e il <a href="/it/confronti/e27/">confronto E27</a> segnalano i modelli dimmerabili.</p>
`;

export const DIMMABLE_IT: PiloteGuide = {
  lang: 'it',
  breadcrumb: [
    { label: 'Home', href: '/it/' },
    { label: 'Articoli', href: '/it/articoli/' },
    { label: 'Lampadina dimmerabile o no' },
  ],
  kicker: 'Confrontare · lampadine e dimmer',
  h1: 'Lampadina LED dimmerabile o non dimmerabile: quale scegliere?',
  lede:
    '«Dimmerabile» significa che la lampadina funziona con un dimmer. Se il vostro interruttore è un semplice acceso/spento, basta una lampadina non dimmerabile. Se è un dimmer, servono una lampadina dimmerabile e un dimmer compatibile con i LED. Ecco come verificarlo in due minuti, gli errori che fanno sfarfallare i LED e i tre prodotti che consigliamo.',
  authorRole: 'Redattore specializzato in illuminazione LED e impianti elettrici domestici',
  illustration: {
    ...ILLUSTRATION,
    alt: 'Una mano gira la manopola di un dimmer da parete bianco; nel soggiorno accanto, una lampadina LED trasparente in una sospensione illumina debolmente un tavolo di legno.',
    caption: 'Un dimmer rotativo a parete: è lui che richiede una lampadina «dimmerabile». Illustrazione: Emmanuel Sauvage (Canva).',
  },
  answer: {
    title: 'La risposta in 30 secondi',
    html:
      'Guardate il vostro interruttore. <strong>Interruttore semplice</strong>: basta una lampadina <strong>non dimmerabile</strong>. <strong>Dimmer</strong> (manopola, comando rotativo, pressione lunga che varia la luce): servono una lampadina con la scritta <strong>«dimmerabile»</strong> <em>e</em> un dimmer compatibile LED. Una <strong>lampadina smart</strong> si regola nell’app e non va mai dietro un dimmer.',
    ctaLabel: 'Vedere i tre prodotti',
  },
  pointsTitle: 'I 4 punti da verificare prima dell’acquisto',
  pointsIntro: 'Questi quattro controlli evitano la maggior parte dei resi: sfarfallio, ronzio o un LED che non scende.',
  points: [
    { icon: 'logo', title: 'La scritta «dimmerabile» sulla confezione', text: 'Cercate «dimmerabile» sulla confezione e sulla scheda prodotto. Una lampadina senza questa scritta non è dimmerabile, anche se somiglia a un’altra.' },
    { icon: 'dimmer', title: 'Il tipo di dimmer installato', text: 'Un vecchio dimmer per alogene si trova male con i LED. Meglio un dimmer universale o compatibile LED. Le istruzioni dicono se taglia a inizio o a fine fase.' },
    { icon: 'load', title: 'Il carico minimo e massimo', text: 'Un dimmer ha un intervallo di potenza. Sommate la potenza reale dei LED del circuito (non l’equivalente a incandescenza) e verificate che stia tra il minimo e il massimo delle istruzioni.' },
    { icon: 'need', title: 'Ciò che vi serve davvero', text: 'Niente dimmer? Basta una non dimmerabile. Volete regolare la luce senza toccare l’impianto? Le lampadine a livelli o smart variano la luce con un interruttore normale.' },
  ],
  productsTitle: 'Tre prodotti per un circuito con dimmer',
  productsIntro:
    'Due lampadine dimmerabili Philips –E27 per sospensioni e lampade, GU10 per faretti– e un dimmer universale Legrand per sostituire un vecchio dimmer per alogene. Le caratteristiche sono quelle delle schede Amazon.',
  products: [
    {
      id: 'philips-e27-dimmerabile', asin: A.e27.asin, markets: [...MARKETS_E27],
      name: 'Philips LED E27, equivalente 100 W, dimmerabile', kicker: 'Philips · lampadina E27 dimmerabile',
      image: A.e27.image, imageWidth: A.e27.w, imageHeight: A.e27.h, imageAlt: 'Lampadina LED Philips E27 trasparente, dimmerabile',
      type: 'Lampadina E27 dimmerabile', specs: 'Attacco E27, equivalente 100 W, luce bianca calda, trasparente', use: 'Sospensione o lampada da soggiorno con dimmer',
      forWho: 'Una sospensione o una lampada da terra in soggiorno o sala da pranzo con dimmer, quando si vuole molta luce se serve e un’atmosfera soffusa la sera.',
      strengths: 'Forma classica, luce bianca calda, flusso equivalente a una vecchia lampadina da 100 W: sufficiente per illuminare una stanza alla massima potenza.',
      toKnow: 'Da usare con un dimmer compatibile LED. Il vetro trasparente può abbagliare in un paralume aperto all’altezza degli occhi.',
    },
    {
      id: 'philips-gu10-dimmerabile', asin: A.gu10.asin, markets: [...MARKETS_GU10],
      name: 'Philips faretto LED GU10 dimmerabile, confezione da 6', kicker: 'Philips · faretti GU10 dimmerabili',
      image: A.gu10.image, imageWidth: A.gu10.w, imageHeight: A.gu10.h, imageAlt: 'Confezione da sei faretti LED Philips GU10 dimmerabili',
      type: 'Faretto GU10 dimmerabile', specs: 'Attacco GU10, 345 lm, equivalente 50 W, luce bianca calda, confezione da 6', use: 'Faretti a incasso in soggiorno o cucina con dimmer',
      forWho: 'Un soffitto con faretti GU10 a incasso collegati a un dimmer, tipicamente quando si sostituiscono vecchi faretti alogeni.',
      strengths: 'Sei faretti identici nella confezione per un effetto uniforme su tutto il soffitto; 345 lumen ciascuno, quanto un faretto alogeno da 50 W.',
      toKnow: 'Con 3,8 W per faretto, sei faretti assorbono circa 23 W: verificate che sia sopra il carico minimo del dimmer. Non mescolate marche sullo stesso dimmer.',
    },
    {
      id: 'legrand-dooxie-dimmer', asin: A.dimmer.asin, markets: [...MARKETS_DIMMER],
      name: 'Legrand dooxie, dimmer universale', kicker: 'Legrand · dimmer da parete',
      image: A.dimmer.image, imageWidth: A.dimmer.w, imageHeight: A.dimmer.h, imageAlt: 'Dimmer Legrand dooxie con placca rotonda in alluminio',
      type: 'Dimmer da parete', specs: 'Per tutti i carichi, 2 fili (senza neutro), con placca', use: 'Sostituire un vecchio dimmer per alogene',
      forWho: 'Un vecchio dimmer con cui sfarfallano LED pur dimmerabili, o un interruttore da trasformare in dimmer in una scatola senza neutro.',
      strengths: 'Dimmer universale pensato per LED dimmerabili, montaggio a 2 fili (neutro non necessario), fornito con placca. È un prodotto della gamma francese: verificate che sia compatibile con la vostra scatola da incasso.',
      toKnow: 'È un intervento elettrico: abbassate il magnetotermico e verificate l’assenza di tensione. In caso di dubbio, chiamate un elettricista.',
    },
  ],
  compareTitle: 'Confrontare prezzi e negozi',
  compareIntro: 'La tabella riporta ogni prodotto con l’ultimo prezzo rilevato su Amazon.it. I prezzi cambiano spesso: fa fede il prezzo sulla scheda al momento dell’ordine.',
  proseHtml: PROSE,
  proseToc: [
    { id: 'cosa-significa-dimmerabile', label: 'Cosa significa «dimmerabile»' },
    { id: 'come-riconoscerla', label: 'Come capire se una lampadina è dimmerabile' },
    { id: 'taglio-inizio-o-fine', label: 'Taglio di inizio o di fine fase' },
    { id: 'carico-minimo', label: 'Calcolare il carico minimo e massimo' },
    { id: 'senza-dimmer', label: 'Regolare la luce senza dimmer' },
    { id: 'warmglow', label: 'WarmGlow: luce più calda abbassandola' },
    { id: 'sostituire-dimmer', label: 'Sostituire un vecchio dimmer' },
    { id: 'sfarfalla-ancora', label: 'Se il LED sfarfalla ancora' },
  ],
  faqTitle: 'Domande frequenti',
  faq: [
    { q: 'Si può usare una lampadina dimmerabile senza dimmer?', aHtml: 'Sì. Con un interruttore normale funziona regolarmente, sempre alla massima potenza. Può costare un po’ di più, quindi ha senso solo se prevedete un dimmer.' },
    { q: 'Una lampadina non dimmerabile può andare su un dimmer al massimo?', aHtml: 'No. Anche al massimo il dimmer continua a tagliare la corrente: un LED non dimmerabile può sfarfallare, ronzare e invecchiare prima. Sostituite la lampadina con una dimmerabile o il dimmer con un interruttore semplice.' },
    { q: 'Come capisco se il mio interruttore è un dimmer?', aHtml: 'Un dimmer ha una manopola, un comando rotativo o un tasto che alza e abbassa la luce con pressione lunga. Un interruttore semplice ha solo due posizioni. Nel dubbio, il codice dietro la placca porta alle istruzioni del produttore.' },
    { q: 'Si può mettere una lampadina smart dietro un dimmer?', aHtml: 'No. Una lampadina smart (Philips Hue, WiZ, Tapo…) ha bisogno della tensione piena; la regolazione avviene nell’app. Lasciate il dimmer al massimo o sostituitelo con un interruttore semplice. Il nostro articolo <a href="/it/articoli/lampadina-smart-wifi-o-zigbee/">lampadina smart: Wi-Fi o Zigbee</a> aiuta a scegliere.' },
    { q: 'Perché il mio LED dimmerabile sfarfalla quando lo abbasso?', aHtml: 'Quasi sempre la potenza totale dei LED è sotto il carico minimo del dimmer, oppure il dimmer taglia a inizio fase mentre la lampadina si aspetta il taglio di fine fase. Alzate il minimo se regolabile, aggiungete una lampadina o cambiate dimmer. Per i faretti: <a href="/it/guide/sfarfallio-gu10-led-dimmer-diagnosi/">diagnosi dello sfarfallio GU10</a>.' },
  ],
  readAlsoTitle: 'Da leggere anche',
  readAlso: [
    { title: 'Lampadine LED dimmerabili e dimmer: la guida', href: '/it/guide/lampadine-led-dimmerabili/', image: '/pins/dimmable.png', text: 'Compatibilità tra lampadina e dimmer, regolazione del minimo, collegamenti tipici.' },
    { title: 'Sfarfallio GU10 LED con dimmer', href: '/it/guide/sfarfallio-gu10-led-dimmer-diagnosi/', image: '/pins/dimmable.png', text: 'Diagnosi passo passo dei faretti che sfarfallano.' },
    { title: 'Confronto GU10', href: '/it/confronti/gu10/', image: '/pins/dimmable.png', text: 'Il nostro confronto di faretti GU10, con modelli dimmerabili.' },
  ],
  ui: {
    home: 'Home', crumbAria: 'Percorso', by: 'Di', aboutHref: '/it/note-legali/', updated: 'Aggiornato il', minRead: 'min di lettura', toc: 'Indice',
    forWho: 'Per chi?', strengths: 'Punti di forza', toKnow: 'Da sapere', on: 'su', checked: 'Prezzo rilevato il',
    seeOffer: 'Vedi l’offerta su Amazon', seePrice: 'Vedi il prezzo su Amazon', affiliate: 'Link affiliato',
    colProduct: 'Prodotto', colType: 'Tipo', colSpecs: 'Caratteristiche dichiarate', colUse: 'Uso consigliato', colPrice: 'Prezzo Amazon.it',
    priceNote: 'Prezzi Amazon.it rilevati automaticamente il',
    disclosureHtml: 'Link affiliati: possiamo ricevere una commissione senza costi aggiuntivi per voi. <a href="/it/affiliazione/">La nostra politica di affiliazione</a>.',
    dateLocale: 'it-IT',
  },
};
