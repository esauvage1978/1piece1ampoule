import type { RubriquePage } from './common';
import { GR35_TEST, UI_FR, card, illu, produit } from './common';

export const HUB_LAMPES_TORCHES: RubriquePage = {
  rubrique: 'lampes-torches',
  path: '/lampes-torches/',
  slug: '',
  short: 'Lampes torches et frontales',
  title: 'Lampes torches et frontales : guides d’achat, comparatifs et test',
  description:
    'Choisir une lampe torche ou une frontale selon l’usage : maison, panne de courant, randonnée, chantier. Nos guides d’achat, comparatifs et notre test Imalent GR35.',
  brands: ['Imalent', 'Ledlenser', 'Fenix', 'Petzl'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Lampes torches et frontales' },
    ],
    kicker: 'Rubrique · lampes torches et frontales',
    h1: 'Lampes torches et frontales : bien choisir selon l’usage',
    lede:
      'Une lampe portable n’est pas une ampoule, mais on y retrouve les mêmes questions : combien de lumens, quelle couleur de lumière, quelle autonomie. Cette rubrique rassemble nos guides pour choisir une torche ou une frontale selon l’usage, de la coupure de courant à la randonnée de nuit en passant par le chantier, et notre test de l’Imalent GR35, la torche que nous avons eue en main.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'lampes-torches-hub',
      'Lampes torches LED et lampes frontales posées sur une table en bois en forêt la nuit, un faisceau éclairant les arbres.',
      'Torches et frontales : le bon modèle dépend d’abord de l’usage, pas des lumens affichés.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Pour la <strong>maison et les coupures de courant</strong>, une torche compacte qui accepte des <strong>piles du commerce</strong> en secours. Pour la <strong>voiture et le quotidien</strong>, une compacte rechargeable en <strong>USB-C</strong>. Pour la <strong>randonnée</strong>, une <strong>frontale légère</strong> avec lumière rouge. Pour le <strong>chantier</strong>, une frontale à faisceau large et <strong>attache casque</strong>. Nos guides détaillent chaque cas.',
      ctaLabel: 'Voir trois valeurs sûres',
    },
    pointsTitle: 'Les 4 questions à se poser',
    pointsIntro: 'Chacune renvoie vers le guide le plus utile.',
    points: [
      {
        icon: 'need',
        title: 'Torche ou frontale ?',
        text: 'Torche pour pointer et éclairer loin, frontale pour garder les mains libres. Voir le <a href="/lampes-torches/meilleure-lampe-torche/">guide des torches</a> et le <a href="/lampes-torches/lampe-frontale-randonnee-chantier/">comparatif des frontales</a>.',
      },
      {
        icon: 'bolt',
        title: 'Éclairer loin ou large ?',
        text: 'La portée en mètres compte plus que les lumens pour voir loin ; un faisceau large est plus confortable de près. Voir notre page <a href="/guides/lumens-vs-watts/">lumens ou watts</a>.',
      },
      {
        icon: 'load',
        title: 'Accu, piles ou les deux ?',
        text: 'Un accu 18650 ou 21700 se remplace ; des piles AA ou AAA de secours sauvent une coupure de courant ou un trek.',
      },
      {
        icon: 'dimmer',
        title: 'Quel environnement ?',
        text: 'Pluie, poussière, chutes : vérifiez l’indice IP annoncé. Voir notre <a href="/guides/ip-indice-protection/">guide des indices IP</a>.',
      },
    ],
    productsTitle: 'Trois valeurs sûres pour commencer',
    productsIntro:
      'Une torche polyvalente, une torche de secours à piles AA et une frontale légère, toutes vendues sur Amazon.fr. Les caractéristiques sont celles des fiches produits (contrôle du 05/12/2026).',
    products: [
      produit({
        id: 'ledlenser-p7r-core',
        'asin': 'B08F2KRQYR',
        name: 'Ledlenser P7R Core, lampe torche rechargeable',
        kicker: 'Ledlenser · torche polyvalente',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe torche Ledlenser P7R Core noire avec son chargeur magnétique',
        type: 'Torche polyvalente',
        specs: '1400 lm, 300 m, IP68, focus réglable, recharge magnétique',
        use: 'Maison, voiture, extérieur',
        forWho: 'Une seule torche pour tout faire, du faisceau large au faisceau concentré.',
        strengths: 'Focus réglable, flux constant (Constant Light), étanche IP68.',
        toKnow: 'Recharge par le câble magnétique de la marque.',
      }),
      produit({
        id: 'fenix-ld22-v2',
        'asin': 'B0B18V3QV7',
        name: 'Fenix LD22 v2.0, lampe de poche 800 lumens',
        kicker: 'Fenix · accu ou 2 piles AA',
        imageWidth: 500,
        imageHeight: 135,
        imageAlt: 'Lampe de poche Fenix LD22 v2.0 noire, vue de profil',
        type: 'Torche de secours',
        specs: '800 lm, accu fourni ou 2 piles AA, jusqu’à 220 h, IP68',
        use: 'Panne de courant, kit d’urgence',
        forWho: 'Le tiroir d’urgence : elle repart avec deux piles AA quand l’accu est vide.',
        strengths: 'Double alimentation, longue autonomie au niveau bas.',
        toKnow: 'Le flux maximal annoncé est associé à l’accu fourni.',
      }),
      produit({
        id: 'petzl-actik-core',
        'asin': 'B0FHJRVP3T',
        name: 'Petzl Actik Core, lampe frontale rechargeable',
        kicker: 'Petzl · frontale légère',
        imageWidth: 500,
        imageHeight: 391,
        imageAlt: 'Lampe frontale Petzl Actik Core avec son bandeau élastique',
        type: 'Frontale légère',
        specs: '625 lm, 88 g, lumière rouge, accu CORE ou 3 piles AAA',
        use: 'Randonnée, bivouac, maison',
        forWho: 'Une frontale légère qui accepte des piles AAA en secours.',
        strengths: 'Poids, lumière rouge, Hybrid Concept.',
        toKnow: 'Recharge micro USB selon la fiche.',
      }),
    ],
    compareTitle: 'Comparer les prix',
    compareIntro: 'Les trois lampes avec le dernier prix relevé sur Amazon.fr. Le prix affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'guides', label: 'Nos guides et comparatifs' },
      { id: 'test', label: 'Notre test : Imalent GR35' },
      { id: 'usages', label: 'Les usages, un par un' },
      { id: 'a-venir', label: 'Prochains guides de la rubrique' },
    ],
    proseHtml: `
<h2 id="guides">Nos guides et comparatifs</h2>
<div class="not-prose rl-hubgrid"><ul class="gp1-readalso__grid">
${card('/lampes-torches/meilleure-lampe-torche/', 'Meilleure lampe torche LED', 'Lumens, portée, accus : sept torches comparées, de la compacte AA à la longue portée.', '/images/illustrations/meilleure-lampe-torche-720.webp')}
${card('/lampes-torches/lampe-frontale-randonnee-chantier/', 'Lampe frontale randonnée et chantier', 'Six frontales comparées, de 88 g sur le sentier à l’attache casque.', '/images/illustrations/frontale-randonnee-chantier-720.webp')}
${card(GR35_TEST, 'Test Imalent GR35', 'Torche compacte, laser vert et coffret powerbank : notre essai.', '/images/tests/imalent-gr35/imalent-gr35-torche-dans-son-coffret.webp')}
</ul></div>

<h2 id="test">Notre test : Imalent GR35</h2>
<figure><img src="/images/tests/imalent-gr35/imalent-gr35-torche-dans-son-coffret.webp" alt="Lampe Imalent GR35 dans son coffret noir et bleu à l’ouverture" width="1600" height="1200" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:1rem" /><figcaption>L’Imalent GR35 dans son coffret, photo prise pendant notre test.</figcaption></figure>
<p>La page phare de la rubrique est notre <a href="${GR35_TEST}">test de l’Imalent GR35</a>, une torche compacte offerte par Imalent pour l’essai. Le fabricant annonce 2800 lumens et 426 m. Ce que nous en avons retenu : une puissance qui fait vite chauffer la lampe au maximum, un variateur simple, un laser vert, des lumières rouge et bleue, un coffret qui sert de powerbank et une pochette en tissu ; la notice n’est pas en français. Elle n’est pas vendue sur Amazon.fr.</p>

<h2 id="usages">Les usages, un par un</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Usage</th><th>Ce qu’il faut</th><th>Où lire</th></tr></thead>
<tbody>
<tr><td>Maison, coupure de courant</td><td>Torche compacte, piles de secours, mode faible longue durée</td><td><a href="/lampes-torches/meilleure-lampe-torche/">Guide des torches</a></td></tr>
<tr><td>Cave, cellier sans prise</td><td>Éclairage sur batterie à poste fixe</td><td><a href="/tutoriels/eclairer-cave-sans-electricite/">Éclairer une cave sans électricité</a></td></tr>
<tr><td>Randonnée, bivouac</td><td>Frontale légère, lumière rouge</td><td><a href="/lampes-torches/lampe-frontale-randonnee-chantier/">Comparatif des frontales</a></td></tr>
<tr><td>Chantier, bricolage</td><td>Frontale à faisceau large, attache casque</td><td><a href="/lampes-torches/lampe-frontale-randonnee-chantier/">Comparatif des frontales</a></td></tr>
<tr><td>Jardin, terrain</td><td>Torche longue portée</td><td><a href="/lampes-torches/meilleure-lampe-torche/">Guide des torches</a></td></tr>
<tr><td>Van, camping-car</td><td>Éclairage fixe en 12 V</td><td><a href="/eclairage-van-amenage/">Éclairage des vans aménagés</a></td></tr>
</tbody>
</table>
</div>
<p>Pour l’éclairage permanent d’une allée ou d’une entrée, une torche n’est pas la bonne réponse : voir notre guide <a href="/zones/entree-allee-exterieure/">éclairer une entrée et une allée extérieure</a>.</p>

<h2 id="a-venir">Prochains guides de la rubrique</h2>
<p>Deux comparatifs par usage sont en préparation : <strong>lampes pour la maison et les pannes de courant</strong> (torches à piles, lanternes, veilleuses de secours) et <strong>lampes de chantier et d’atelier</strong> (torches aimantées, baladeuses). Suivront deux articles techniques : lumens, candela et portée, et les accus 18650 et 21700.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Quelle différence entre lumens et portée ?',
        aHtml: 'Les lumens mesurent la quantité de lumière émise, la portée la distance à laquelle le faisceau éclaire encore. Une torche à faisceau serré éclaire plus loin qu’une torche plus puissante à faisceau large.',
      },
      {
        q: 'Quelle lampe garder pour une coupure de courant ?',
        aHtml: 'Une torche compacte qui accepte des piles du commerce, avec un mode faible longue durée, et une frontale pour garder les mains libres devant le tableau électrique. Voir notre <a href="/lampes-torches/meilleure-lampe-torche/">guide des torches</a>.',
      },
      {
        q: 'Avez-vous testé ces lampes ?',
        aHtml: 'Nous avons testé l’Imalent GR35, offerte par la marque. Les autres modèles sont présentés d’après leurs fiches Amazon.fr, sans test de notre part : c’est indiqué sur chaque page.',
      },
      {
        q: 'Une frontale suffit-elle pour bricoler ?',
        aHtml: 'Pour un placard, un dessous d’évier ou un comble, oui. Pour une pièce entière, il faut un projecteur ou une baladeuse en plus.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Lumens ou watts', href: '/guides/lumens-vs-watts/', image: '/images/illustrations/meilleure-lampe-torche-720.webp', text: 'Comprendre la quantité de lumière avant d’acheter.' },
      { title: 'Éclairer une entrée et une allée', href: '/zones/entree-allee-exterieure/', image: '/images/illustrations/lampes-torches-hub-720.webp', text: 'L’éclairage fixe des abords de la maison.' },
      { title: 'Éclairage des vans aménagés', href: '/eclairage-van-amenage/', image: '/images/illustrations/eclairage-van-hub-720.webp', text: 'LED 12 V, liseuses, auvent et câblage sur batterie.' },
    ],
    ui: UI_FR,
  },
};
