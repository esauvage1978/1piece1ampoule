import type { RubriquePage } from './common';
import { UI_FR, illu, produit } from './common';

function card(href: string, title: string, text: string, image: string) {
  return `<li><a class="gp1-readalso__card" href="${href}"><img class="gp1-readalso__img" src="${image}" alt="${title}" width="400" height="210" loading="lazy" decoding="async" /><span class="gp1-readalso__title">${title}</span><span class="gp1-readalso__text">${text}</span></a></li>`;
}

export const HUB_PEINTURE_LUMIERE: RubriquePage = {
  rubrique: 'peinture-lumiere',
  path: '/peinture/lumiere/',
  slug: '',
  short: 'Peinture et lumière',
  title: 'Peinture et lumière : choisir une couleur selon l’éclairage',
  description:
    'Température des ampoules, IRC, métamérisme, pièces sombres, éclairage pour peindre : nos guides pour choisir une peinture belle sous votre éclairage.',
  brands: ['Osram', 'Brennenstuhl'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Peinture', href: '/peinture/' },
      { label: 'Peinture et lumière' },
    ],
    kicker: 'Rubrique · peinture et lumière',
    h1: 'Peinture et lumière : choisir une couleur de peinture selon l’éclairage',
    lede:
      'La même peinture n’a pas la même couleur à midi près de la fenêtre et le soir sous une ampoule 2700 K. Sur un site consacré à l’éclairage, c’est l’angle que nous traitons : comment la lumière (température de couleur, IRC, intensité, orientation de la pièce) transforme une teinte, et comment en tenir compte avant d’acheter vos pots. Pour les techniques de peinture elles-mêmes, les enseignes de bricolage restent la bonne adresse ; ici, on parle lumière.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'peinture-lumiere-hub',
      'Salon aux murs vert sauge, éclairé à moitié par une lumière chaude et à moitié par une lumière neutre, avec un éventail de nuancier posé sur une table.',
      'Le même mur sous deux lumières : à gauche une lumière chaude, à droite une lumière neutre.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Choisissez vos <strong>ampoules avant la peinture</strong>, avec une seule température de couleur par pièce et un <strong>IRC de 90</strong> si possible. Testez ensuite un <strong>grand échantillon</strong> sur deux murs, le matin, à midi et le soir, lampes allumées. Une pièce exposée au nord ou sombre demande des teintes plus claires et plus chaudes, et davantage de lumens. Les guides ci-dessous détaillent chaque étape.',
      ctaLabel: 'Voir les ampoules pour tester une teinte',
    },
    pointsTitle: 'Les 4 réglages de lumière qui changent une couleur',
    pointsIntro: 'Quatre paramètres expliquent presque toutes les surprises entre le nuancier et le mur fini.',
    points: [
      {
        icon: 'logo',
        title: 'La température de couleur',
        text: '2700 K réchauffe, 4000 K neutralise. Une teinte froide perd de sa fraîcheur sous une lumière chaude. Voir <a href="/peinture/lumiere/couleur-peinture-temperature-ampoule/">couleur et température de l’ampoule</a>.',
      },
      {
        icon: 'bolt',
        title: 'L’indice de rendu des couleurs',
        text: 'Une LED IRC 90 restitue les nuances bien mieux qu’une IRC 80. Voir <a href="/peinture/lumiere/irc-metamerisme-couleur-peinture/">IRC et métamérisme</a>.',
      },
      {
        icon: 'load',
        title: 'La quantité de lumière',
        text: 'Peu éclairée, une teinte paraît plus foncée et plus terne. Une pièce sombre demande des lumens en plus, ou une teinte plus claire.',
      },
      {
        icon: 'need',
        title: 'L’orientation de la pièce',
        text: 'Au nord, une lumière du jour froide et stable ; au sud, une lumière chaude et changeante. La même teinte ne réagit pas pareil.',
      },
    ],
    productsTitle: 'Pour tester une teinte et peindre dans de bonnes conditions',
    productsIntro:
      'Deux ampoules IRC 90 de la même gamme pour comparer un échantillon en lumière chaude et neutre, et un projecteur sur batterie pour repérer les défauts en peignant. Les caractéristiques sont celles des fiches Amazon.fr.',
    products: [
      produit({
        id: 'osram-superstar-plus-chaud',
        'asin': 'B0BG8XXKBP',
        name: 'Osram LED Superstar Plus Classic P filament E27, blanc chaud, dimmable',
        kicker: 'Osram · ampoule E27 IRC 90, blanc chaud',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Ampoule LED Osram Superstar Plus Classic P à filament, verre dépoli, culot E27',
        type: 'Ampoule E27 IRC 90',
        specs: 'E27, 3,4 W (remplace 40 W), blanc chaud, IRC 90, dimmable',
        use: 'Voir une teinte en lumière chaude',
        forWho: 'Tester un échantillon tel qu’il apparaîtra le soir dans un salon ou une chambre.',
        strengths: 'IRC 90 annoncé : les nuances restent lisibles même en lumière chaude.',
        toKnow: 'Équivalent 40 W : à placer dans une lampe proche de l’échantillon.',
      }),
      produit({
        id: 'osram-superstar-plus-froid',
        'asin': 'B0BG8W7JHK',
        name: 'Osram LED Superstar Plus Classic P filament E27, blanc froid, dimmable',
        kicker: 'Osram · ampoule E27 IRC 90, blanc froid',
        imageWidth: 412,
        imageHeight: 500,
        imageAlt: 'Ampoule LED Osram Superstar Plus Classic P à filament dépolie, version blanc froid',
        type: 'Ampoule E27 IRC 90',
        specs: 'E27, 3,4 W (remplace 40 W), blanc froid, IRC 90, dimmable',
        use: 'Voir une teinte en lumière neutre',
        forWho: 'Comparer le même échantillon sous une lumière neutre, avec le même rendu des couleurs.',
        strengths: 'Même gamme que la version chaude : seule la température change.',
        toKnow: 'Le « blanc froid » d’Osram correspond ici à une lumière neutre ; vérifiez le code sur la boîte.',
      }),
      produit({
        id: 'brennenstuhl-rufus-1500',
        'asin': 'B08CNDV8N3',
        name: 'Brennenstuhl projecteur LED Rufus 1500 MA rechargeable',
        kicker: 'Brennenstuhl · projecteur à batterie intégrée',
        imageWidth: 372,
        imageHeight: 500,
        imageAlt: 'Projecteur LED portable Brennenstuhl Rufus 1500 MA noir avec support rabattable',
        type: 'Projecteur à batterie intégrée',
        specs: '1500 lm, IP65, IK08, batterie Li-ion 3,7 V 5 Ah, fonction powerbank USB',
        use: 'Lumière rasante pour peindre',
        forWho: 'Repérer les manques et les reprises pendant les travaux, même circuit coupé au tableau.',
        strengths: 'Batterie intégrée rechargeable en USB, support rabattable pour l’orienter au sol.',
        toKnow: 'Batterie non interchangeable : rechargez-la avant chaque séance.',
      }),
    ],
    compareTitle: 'Comparer les produits et les prix',
    compareIntro: 'Les trois produits avec le dernier prix relevé sur Amazon.fr. Le prix affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'guides', label: 'Nos guides peinture et lumière' },
      { id: 'orientation', label: 'Orientation, lumière et teinte' },
      { id: 'pieces-sombres', label: 'Pièces sombres : lumière d’abord' },
      { id: 'aller-plus-loin', label: 'Aller plus loin' },
    ],
    proseHtml: `
<h2 id="guides">Nos guides peinture et lumière</h2>
<div class="not-prose rl-hubgrid"><ul class="gp1-readalso__grid">
${card('/peinture/lumiere/couleur-peinture-temperature-ampoule/', 'Couleur de peinture et température de l’ampoule', '2700 K, 3000 K ou 4000 K : l’effet sur chaque famille de teintes et la méthode de test.', '/images/illustrations/couleur-peinture-temperature-720.webp')}
${card('/peinture/lumiere/irc-metamerisme-couleur-peinture/', 'IRC et métamérisme', 'Pourquoi deux peintures identiques au magasin divergent chez vous.', '/images/illustrations/irc-metamerisme-720.webp')}
${card('/peinture/lumiere/eclairage-chantier-peinture/', 'Éclairage de chantier pour peindre', 'Lumière rasante, lumens et cinq lampes comparées.', '/images/illustrations/eclairage-chantier-720.webp')}
</ul></div>
<p>Ces trois guides complètent nos pages existantes sur la lumière : <a href="/guides/irc-indice-rendu-couleur/">l’indice de rendu des couleurs</a>, <a href="/guides/kelvin-temperature-couleur/">le choix des kelvins</a> et <a href="/peinture/peinture-eclairage-couleur-finition/">peinture, couleur et éclairage</a>, qui traite des finitions et des reflets.</p>

<h2 id="orientation">Orientation, lumière et teinte</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Pièce</th><th>Lumière du jour</th><th>Effet sur la peinture</th><th>Ampoules conseillées</th></tr></thead>
<tbody>
<tr><td>Exposée au nord</td><td>Froide, stable, assez faible</td><td>Les teintes froides s’assombrissent, les blancs grisent</td><td>2700 à 3000 K, IRC 90, teintes chaudes ou claires</td></tr>
<tr><td>Exposée au sud</td><td>Chaude, intense, changeante</td><td>Les teintes chaudes peuvent saturer en journée</td><td>3000 K, teintes neutres ou légèrement froides</td></tr>
<tr><td>Est</td><td>Claire le matin, plus froide l’après-midi</td><td>Variation forte au cours de la journée</td><td>Tester l’échantillon le matin et le soir</td></tr>
<tr><td>Ouest</td><td>Neutre le matin, chaude en fin de journée</td><td>Les teintes chaudes se renforcent le soir</td><td>Tester en fin d’après-midi</td></tr>
<tr><td>Sans fenêtre (couloir, WC)</td><td>Aucune</td><td>Seules les ampoules comptent</td><td>Choisir teinte et ampoule ensemble</td></tr>
</tbody>
</table>
</div>
<p>Ces tendances se vérifient toujours avec un échantillon : la taille des fenêtres, les arbres ou les bâtiments voisins changent la donne.</p>

<h2 id="pieces-sombres">Pièces sombres : lumière d’abord</h2>
<p>Dans une entrée ou un couloir sans fenêtre, la peinture ne peut pas créer de lumière : une teinte claire renvoie davantage celle des ampoules, mais c’est l’éclairage qui fait l’essentiel. Commencez par vérifier le niveau d’éclairement avec notre <a href="/tutoriels/calculer-eclairage-piece-lux/">calcul en lux</a>, puis choisissez la teinte. Notre page <a href="/peinture/entree-couloir/">peinture pour une entrée ou un couloir</a> propose des teintes adaptées, et la page pièce <a href="/pieces/couloir/">éclairage de couloir</a> des solutions d’éclairage.</p>
<div class="gp1-callout"><strong>Bon réflexe :</strong> dans une pièce sombre, évitez les ampoules sous-dimensionnées. Un couloir trop faiblement éclairé paraîtra terne, quelle que soit la peinture.</div>

<h2 id="aller-plus-loin">Aller plus loin</h2>
<p>La finition joue autant que la couleur : un satin renvoie les reflets des ampoules, un mat les absorbe (<a href="/peinture/finitions-mat-satin-eggshell/">mat, velours ou satin</a>). Pour piloter la lumière d’une pièce peinte, régler l’intensité ou la température selon l’heure, voyez notre rubrique <a href="/eclairage-connecte/">éclairage connecté</a>. L’ensemble de notre rubrique peinture, avec nos teintes partenaires, est sur la page <a href="/peinture/">peinture</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Comment choisir une couleur de peinture selon l’éclairage ?',
        aHtml: 'Fixez d’abord la température de couleur des ampoules de la pièce, puis testez un grand échantillon sous cette lumière et à la lumière du jour, à plusieurs heures. Une ampoule IRC 90 aide à juger les nuances.',
      },
      {
        q: 'Quelle couleur de peinture pour une pièce exposée au nord ?',
        aHtml: 'La lumière du nord est froide : les teintes chaudes ou claires (blancs cassés chauds, beiges, ocres doux) compensent, et des ampoules 2700 à 3000 K réchauffent l’ensemble le soir. Testez toujours un échantillon sur place.',
      },
      {
        q: 'Les ampoules LED changent-elles la couleur de la peinture ?',
        aHtml: 'Elles changent la couleur perçue : une LED 2700 K jaunit les teintes, une LED 4000 K les neutralise, et une LED à faible IRC peut ternir certaines nuances. La peinture elle-même ne change pas.',
      },
      {
        q: 'Faut-il des ampoules spéciales pour choisir une peinture ?',
        aHtml: 'Pas spéciales, mais de bonne qualité : un IRC de 90 ou plus (code commençant par 9 sur la boîte) et la même température de couleur que celle que vous garderez dans la pièce.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Peinture, couleur et éclairage', href: '/peinture/peinture-eclairage-couleur-finition/', image: '/images/illustrations/peinture-lumiere-hub-720.webp', text: 'Finitions, reflets et éclairage d’une pièce peinte.' },
      { title: 'IRC : l’indice de rendu des couleurs', href: '/guides/irc-indice-rendu-couleur/', image: '/pins/lumens.png', text: 'Lire la qualité de lumière d’une ampoule LED.' },
      { title: '2700 K, 3000 K ou 4000 K', href: '/guides/kelvin-temperature-couleur/', image: '/pins/2700-4000.png', text: 'La température de couleur pièce par pièce.' },
    ],
    ui: UI_FR,
  },
};
