import type { RubriquePage } from './common';
import { UI_FR, illu, produit } from './common';

const PATH = '/peinture/lumiere/eclairage-chantier-peinture/';

export const ECLAIRAGE_CHANTIER: RubriquePage = {
  rubrique: 'peinture-lumiere',
  path: PATH,
  slug: 'eclairage-chantier-peinture',
  short: 'Éclairage de chantier pour peindre',
  title: 'Éclairage pour peindre : quel projecteur de chantier choisir ?',
  description:
    'Lumière rasante, lumens, température : bien éclairer un mur pour voir manques et reprises en peignant, et 5 lampes de chantier vendues sur Amazon.fr.',
  brands: ['Brennenstuhl', 'Scangrip', 'HOFTRONIC', 'Armytek'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Peinture', href: '/peinture/' },
      { label: 'Peinture et lumière', href: '/peinture/lumiere/' },
      { label: 'Éclairage de chantier pour peindre' },
    ],
    kicker: 'Guide d’achat · éclairage pour peindre',
    h1: 'Éclairage pour peindre : quel projecteur de chantier choisir pour voir les défauts ?',
    lede:
      'Un plafonnier et une ampoule nue suffisent pour circuler dans une pièce en travaux, pas pour peindre. Les manques, les coulures et les traces de reprise ne se voient qu’avec une lumière bien placée, souvent rasante, et d’une couleur proche de celle de la pièce finie. Ce guide explique comment éclairer un mur pendant les travaux, combien de lumens viser, et compare cinq lampes vendues sur Amazon.fr : projecteurs sur batterie, réglettes et frontale.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'eclairage-chantier',
      'Projecteur LED de chantier sur trépied éclairant un mur en cours de peinture, avec un rouleau et un bac posés au sol.',
      'Un projecteur placé de côté éclaire le mur en lumière rasante : les manques et les reprises deviennent visibles.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Pour peindre, placez un <strong>projecteur LED de 1000 à 3000 lumens</strong> de côté, presque parallèle au mur : cette <strong>lumière rasante</strong> révèle les surépaisseurs et les manques. Préférez une lumière <strong>neutre (4000 K environ)</strong>, et contrôlez la teinte finale sous les ampoules de la pièce. Un modèle sur <strong>batterie</strong> évite les rallonges, une <strong>frontale</strong> aide pour les angles et les découpes.',
      ctaLabel: 'Voir les 5 lampes comparées',
    },
    pointsTitle: 'Les 4 critères pour choisir une lampe de chantier',
    pointsIntro: 'Ces critères comptent plus que la puissance affichée en watts.',
    points: [
      {
        icon: 'bolt',
        title: 'Le flux lumineux, en lumens',
        text: 'Entre 1000 et 1500 lumens pour un mur ou une petite pièce, 2000 à 3000 lumens ou deux lampes pour un grand séjour ou un plafond. Au-delà, l’éblouissement gêne plus qu’il n’aide.',
      },
      {
        icon: 'load',
        title: 'L’alimentation',
        text: 'Batterie intégrée, batterie d’outillage 18 V ou secteur. Si vous avez déjà des outils sans fil, un projecteur compatible avec leurs batteries évite d’en racheter une.',
      },
      {
        icon: 'dimmer',
        title: 'L’orientation de la tête',
        text: 'Une tête qui pivote, un pied rabattable, un aimant ou un crochet permettent de placer la lumière en rasant, au sol ou en hauteur, sans trépied.',
      },
      {
        icon: 'logo',
        title: 'La couleur de la lumière',
        text: 'Une lumière neutre fausse moins la perception de la teinte qu’une lumière très froide. Pour juger la couleur, fiez-vous toujours aux ampoules de la pièce une fois les travaux terminés.',
      },
    ],
    productsTitle: 'Les 5 lampes comparées',
    productsIntro:
      'Cinq lampes vendues sur Amazon.fr, des projecteurs sur batterie à la frontale. Les caractéristiques sont reprises des fiches produits ; nous indiquons ce qui est fourni ou non (batterie, connecteur). Nous ne les avons pas testées en conditions de chantier.',
    products: [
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
        use: 'Une pièce, sans outillage sans fil',
        forWho: 'Ceux qui n’ont pas de batteries d’outillage : la batterie est intégrée et se recharge en USB.',
        strengths: 'Tout est fourni, prêt à l’emploi. Boîtier en aluminium annoncé résistant aux chutes jusqu’à 3 m, support rabattable pour l’orienter au sol.',
        toKnow: 'La batterie n’est pas interchangeable : son autonomie fixe la durée de la séance. Rechargez-la la veille.',
      }),
      produit({
        id: 'brennenstuhl-hl-3000',
        'asin': 'B0B63ZXFLK',
        name: 'Brennenstuhl Multi Battery HL 3000, baladeuse LED 20 W',
        kicker: 'Brennenstuhl · baladeuse pour batteries 18 V',
        imageWidth: 403,
        imageHeight: 500,
        imageAlt: 'Baladeuse LED Brennenstuhl Multi Battery HL 3000 avec spot et anneau COB',
        type: 'Baladeuse 18 V multimarque',
        specs: '20 W, spot 1140 lm + COB 2160 lm, batteries 18 V de 10 marques, aimant, IP54',
        use: 'Grande pièce ou plafond, avec outillage 18 V',
        forWho: 'Les bricoleurs équipés en outillage 18 V (Bosch Professional, Makita, DeWalt, Einhell, Milwaukee… selon la fiche) qui veulent réutiliser leurs batteries.',
        strengths: 'Deux sources : un anneau COB pour éclairer large et un spot pour cibler. Socle aimanté et structure orientable à la verticale ou à l’horizontale.',
        toKnow: 'Batterie non fournie. Vérifiez sur la fiche que votre marque de batterie figure bien dans la liste des compatibilités.',
      }),
      produit({
        id: 'scangrip-basic-connect',
        'asin': 'B0CH3N599T',
        name: 'Scangrip Basic Connect, projecteur LED 1000 lumens',
        kicker: 'Scangrip · projecteur compact pour batteries 18/20 V',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Projecteur LED compact Scangrip Basic Connect avec tête orientable',
        type: 'Projecteur compact 18/20 V',
        specs: '1000 lm, tête orientable sur deux axes, crochet métallique, batteries 18/20 V',
        use: 'Lumière d’appoint orientable, découpes et angles',
        forWho: 'Ceux qui veulent un projecteur léger à poser ou suspendre, et qui ont des batteries d’outillage 18 ou 20 V.',
        strengths: 'Tête pivotante à 180° dans deux directions : idéale pour obtenir une lumière rasante le long d’un mur. Crochet intégré pour le suspendre.',
        toKnow: 'Livré sans connecteur Scangrip ni batterie : il faut acheter le connecteur correspondant à votre marque de batterie.',
      }),
      produit({
        id: 'hoftronic-reglette-120',
        'asin': 'B0BZ59BD65',
        name: 'HOFTRONIC réglette LED étanche 120 cm 36 W, lot de 2',
        kicker: 'HOFTRONIC · réglettes secteur 4000 K',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Deux réglettes LED étanches HOFTRONIC de 120 cm',
        type: 'Réglette étanche secteur',
        specs: '120 cm, 36 W, 4230 lm, 4000 K, IP65, raccordables',
        use: 'Éclairage général d’un garage ou d’un atelier à peindre',
        forWho: 'Un garage, un atelier ou une cave à repeindre, où les réglettes resteront ensuite comme éclairage définitif.',
        strengths: 'Lumière neutre 4000 K et flux élevé annoncés. Un investissement qui sert après les travaux.',
        toKnow: 'Fonctionne sur secteur et se fixe au mur ou au plafond : moins mobile qu’un projecteur. Le raccordement électrique doit être fait hors tension.',
      }),
      produit({
        id: 'armytek-wizard-c2-pro',
        'asin': 'B093C67CNV',
        name: 'Armytek Wizard C2 Pro, lampe frontale rechargeable',
        kicker: 'Armytek · frontale rechargeable',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe frontale Armytek Wizard C2 Pro avec son bandeau',
        type: 'Lampe frontale',
        specs: 'Accu 18650, IP68, rechargeable',
        use: 'Découpes, angles, placards, dessous d’escalier',
        forWho: 'Les zones où un projecteur ne passe pas : intérieur de placard, angle de plafond, rebord de fenêtre.',
        strengths: 'La lumière suit le regard, les mains restent libres pour le pinceau. Étanche IP68 selon la fiche.',
        toKnow: 'Une frontale éclaire de face : elle ne remplace pas la lumière rasante pour repérer les reprises sur un grand mur.',
      }),
    ],
    compareTitle: 'Comparer les lampes et les prix',
    compareIntro:
      'Les cinq lampes avec le dernier prix relevé sur Amazon.fr. Pour les modèles sans batterie, ajoutez le prix de la batterie ou du connecteur si vous n’en avez pas.',
    proseToc: [
      { id: 'rasante', label: 'La lumière rasante, le vrai secret' },
      { id: 'lumens', label: 'Combien de lumens pour peindre ?' },
      { id: 'couleur', label: 'Quelle couleur de lumière pendant les travaux ?' },
      { id: 'placement', label: 'Placer ses lampes, mur par mur' },
      { id: 'securite', label: 'Sécurité électrique sur un chantier' },
    ],
    proseHtml: `
<h2 id="rasante">La lumière rasante, le vrai secret</h2>
<p>Une lumière qui arrive de face sur un mur aplatit tout : les surépaisseurs, les manques et les traces de rouleau disparaissent. Une lumière qui arrive <strong>presque parallèle au mur</strong>, à quelques dizaines de centimètres de lui, crée au contraire une petite ombre derrière chaque relief. C’est la <strong>lumière rasante</strong>, celle qu’utilisent les plaquistes pour contrôler un enduit. Pour peindre, elle montre les zones où la deuxième couche n’a pas couvert et les bandes laissées par une reprise sur une peinture déjà sèche.</p>
<p>Ce contrôle est utile à deux moments : <strong>avant de peindre</strong>, pour repérer les défauts de l’enduit à reprendre, et <strong>entre les couches</strong>, pour vérifier l’uniformité. Une fois la peinture sèche, il est trop tard pour fondre une reprise.</p>
<div class="gp1-callout"><strong>Bon réflexe :</strong> une lumière rasante exagère aussi les petits défauts que personne ne verra sous l’éclairage normal. Vérifiez toujours le résultat sous les luminaires de la pièce avant de recommencer un mur.</div>

<h2 id="lumens">Combien de lumens pour peindre ?</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Situation</th><th>Flux conseillé</th><th>Type de lampe</th></tr></thead>
<tbody>
<tr><td>Un mur, une chambre</td><td>1000 à 1500 lm</td><td>Un projecteur posé au sol</td></tr>
<tr><td>Séjour, grande pièce</td><td>2000 à 3000 lm</td><td>Deux projecteurs ou une baladeuse puissante</td></tr>
<tr><td>Plafond</td><td>2000 lm et plus</td><td>Projecteur orienté vers le haut, en biais</td></tr>
<tr><td>Garage, atelier</td><td>4000 lm et plus</td><td>Réglettes fixes</td></tr>
<tr><td>Découpes, placards</td><td>Quelques centaines de lm</td><td>Frontale</td></tr>
</tbody>
</table>
</div>
<p>Les lumens indiquent la quantité de lumière émise ; les watts, la consommation. Pour convertir une surface en besoin de lumière, notre <a href="/outils/convertisseur-lux-lumens-watts-surface/">convertisseur lux, lumens et surface</a> fait le calcul, et le tutoriel <a href="/tutoriels/calculer-eclairage-piece-lux/">calculer l’éclairage d’une pièce</a> explique la méthode.</p>

<h2 id="couleur">Quelle couleur de lumière pendant les travaux ?</h2>
<p>La plupart des projecteurs de chantier émettent une lumière froide, entre 5000 et 6500 K. Elle est très efficace pour voir les reliefs, mais elle bleuit les teintes : un blanc cassé chaud y paraît gris, un beige paraît terne. Une lumière <strong>neutre, autour de 4000 K</strong>, est un meilleur compromis si vous voulez aussi vous faire une idée de la couleur.</p>
<p>Pour juger la teinte elle-même, rien ne remplace les ampoules définitives de la pièce : notre article <a href="/peinture/lumiere/couleur-peinture-temperature-ampoule/">couleur de peinture et température de l’ampoule</a> explique la méthode, et <a href="/peinture/lumiere/irc-metamerisme-couleur-peinture/">IRC et métamérisme</a> montre pourquoi une retouche peut ressortir sous une autre lumière.</p>

<h2 id="placement">Placer ses lampes, mur par mur</h2>
<ol>
<li><strong>Posez le projecteur au sol</strong>, dans l’angle du mur à peindre, tête orientée le long du mur. Plus la lampe est proche du mur, plus la lumière est rasante.</li>
<li><strong>Changez d’angle à chaque mur</strong>, et contrôlez aussi depuis l’autre côté : certains défauts n’apparaissent que dans un sens.</li>
<li><strong>Pour un plafond</strong>, posez la lampe sur un escabeau ou contre un mur, orientée en biais vers le plafond.</li>
<li><strong>Éteignez le plafonnier</strong> pendant le contrôle : deux sources qui se croisent effacent les ombres.</li>
<li><strong>Évitez l’éblouissement</strong> : ne regardez jamais un projecteur de 2000 lumens en face depuis l’escabeau.</li>
</ol>

<h2 id="securite">Sécurité électrique sur un chantier</h2>
<p>Pour peindre autour des prises et des interrupteurs, coupez le circuit au tableau, surtout si vous déposez les plaques de finition. C’est là qu’un projecteur sur batterie devient précieux : la pièce reste éclairée même disjoncteur coupé. Pour un bureau repeint, notre tutoriel <a href="/tutoriels/eclairage-bureau-teletravail-lux-irc-kelvin/">éclairage de bureau : lux, IRC et kelvins</a> aide à choisir l’éclairage définitif, et pour un garage, le guide <a href="/pieces/garage/">éclairage de garage</a> propose des réglettes adaptées.</p>
<p>Retrouvez tous nos guides sur le rendu des couleurs dans le hub <a href="/peinture/lumiere/">peinture et lumière</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Quelle lumière pour voir les défauts d’une peinture ?',
        aHtml: 'Une lumière rasante : un projecteur posé près du mur, orienté presque parallèlement à lui. Elle crée une ombre derrière chaque relief et révèle les manques, les surépaisseurs et les reprises.',
      },
      {
        q: 'Combien de lumens faut-il pour peindre une pièce ?',
        aHtml: 'Entre 1000 et 1500 lumens suffisent pour un mur ou une chambre. Pour un séjour ou un plafond, visez 2000 à 3000 lumens, idéalement avec deux lampes placées à des angles différents.',
      },
      {
        q: 'Lumière froide ou neutre pour peindre ?',
        aHtml: 'Une lumière froide montre bien les reliefs mais fausse les teintes. Une lumière neutre, autour de 4000 K, est un bon compromis. Pour juger la couleur finale, regardez toujours le mur sous les ampoules de la pièce.',
      },
      {
        q: 'Peut-on utiliser une batterie d’outillage pour un projecteur ?',
        aHtml: 'Oui, plusieurs projecteurs acceptent les batteries 18 V des grandes marques d’outillage, directement ou avec un connecteur. Vérifiez la liste de compatibilité sur la fiche, et notez si la batterie et le connecteur sont fournis.',
      },
      {
        q: 'Pourquoi les traces de rouleau n’apparaissent-elles qu’une fois sec ?',
        aHtml: 'La peinture humide est plus brillante et uniforme. En séchant, les zones plus épaisses ou plus fines prennent un aspect différent. Contrôler en lumière rasante entre deux couches permet de corriger avant que la dernière couche ne sèche.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Couleur de peinture et température de l’ampoule', href: '/peinture/lumiere/couleur-peinture-temperature-ampoule/', image: '/images/illustrations/couleur-peinture-temperature-720.webp', text: 'Tester une teinte sous vos ampoules avant d’acheter.' },
      { title: 'Calculer l’éclairage d’une pièce en lux', href: '/tutoriels/calculer-eclairage-piece-lux/', image: '/pins/lumens.png', text: 'Lux, lumens et surface : la méthode pièce par pièce.' },
      { title: 'Éclairage de garage', href: '/pieces/garage/', image: '/pins/garage.png', text: 'Réglettes et projecteurs pour un garage ou un atelier.' },
    ],
    ui: UI_FR,
  },
};
