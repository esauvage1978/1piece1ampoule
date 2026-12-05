import type { RubriquePage } from './common';
import { UI_FR, illu, produit } from './common';

const PATH = '/peinture/lumiere/couleur-peinture-temperature-ampoule/';

export const COULEUR_TEMPERATURE: RubriquePage = {
  rubrique: 'peinture-lumiere',
  path: PATH,
  slug: 'couleur-peinture-temperature-ampoule',
  short: 'Couleur et température de l’ampoule',
  title: 'Couleur de peinture et ampoule : 2700 K, 3000 K ou 4000 K ?',
  description:
    'Une peinture paraît plus jaune en 2700 K, plus froide en 4000 K. Comment tester une teinte sous vos ampoules LED, erreurs à éviter et 4 ampoules pour comparer.',
  brands: ['Osram', 'Philips Hue', 'Tapo'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Peinture', href: '/peinture/' },
      { label: 'Peinture et lumière', href: '/peinture/lumiere/' },
      { label: 'Couleur et température de l’ampoule' },
    ],
    kicker: 'Peinture et lumière · température de couleur',
    h1: 'Couleur de peinture et température de l’ampoule : 2700 K, 3000 K ou 4000 K ?',
    lede:
      'Un vert sauge choisi sur le nuancier peut virer au kaki sous une ampoule 2700 K, et un beige chaleureux peut paraître gris sous un plafonnier 4000 K. La peinture n’a pas changé : c’est la lumière qui la colore. Voici comment la température de couleur modifie chaque famille de teintes, la méthode pour tester un échantillon chez vous et quatre ampoules qui permettent de comparer avant d’acheter vos pots.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'couleur-peinture-temperature',
      'Trois grands échantillons de peinture bleu gris, beige et terracotta scotchés sur un mur blanc, éclairés par une lampe à filament en lumière chaude.',
      'Des échantillons testés sous une lumière chaude : la même teinte paraîtra plus froide sous une ampoule 4000 K.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Choisissez la peinture <strong>sous les ampoules que vous garderez</strong>, pas sous l’éclairage du magasin. En <strong>2700 K</strong> (blanc chaud), les rouges, ocres et beiges se réchauffent et les bleus ou gris froids se ternissent. En <strong>4000 K</strong> (blanc neutre), les teintes froides restent nettes mais les tons chauds perdent de leur douceur. Peignez un grand échantillon, regardez-le le matin, à midi et le soir lampes allumées, et gardez la même température de couleur dans toute la pièce.',
      ctaLabel: 'Voir les quatre ampoules pour tester',
    },
    pointsTitle: 'Les 4 points à vérifier avant de choisir une teinte',
    pointsIntro: 'Ces quatre contrôles évitent la mauvaise surprise du mur fini qui ne ressemble plus au nuancier.',
    points: [
      {
        icon: 'logo',
        title: 'La température de couleur des ampoules',
        text: 'Elle est écrite en kelvins (K) sur la boîte : 2700 K pour le blanc chaud, 3000 K pour un blanc chaud plus net, 4000 K pour le blanc neutre. Notez-la pour chaque luminaire de la pièce avant de comparer des échantillons.',
      },
      {
        icon: 'need',
        title: 'La famille de la teinte',
        text: 'Teinte chaude (rouge, ocre, terracotta, beige) ou froide (bleu, vert d’eau, gris bleuté) ? Une lumière chaude flatte les premières, une lumière neutre respecte mieux les secondes. Les gris et les blancs cassés sont les plus sensibles.',
      },
      {
        icon: 'bolt',
        title: 'L’indice de rendu des couleurs (IRC)',
        text: 'À température égale, une ampoule IRC 90 restitue les nuances bien mieux qu’une IRC 80. Pour juger une teinte, visez <a href="/guides/irc-indice-rendu-couleur/">IRC 90 ou plus</a> : le chiffre est sur l’emballage (Ra ou CRI).',
      },
      {
        icon: 'load',
        title: 'La lumière du jour de la pièce',
        text: 'Une pièce exposée au nord reçoit une lumière froide et stable, une pièce au sud une lumière plus chaude et changeante. Regardez l’échantillon à plusieurs heures : le soir, ce sont vos ampoules qui décident.',
      },
    ],
    productsTitle: 'Quatre ampoules pour tester une teinte chez vous',
    productsIntro:
      'Deux ampoules Osram de la gamme Superstar Plus, identiques à part la température de couleur (blanc chaud et blanc froid), pour comparer un échantillon sous les deux lumières avec le même rendu des couleurs. Et deux ampoules connectées à blanc réglable pour balayer toutes les températures avec une seule lampe. Les caractéristiques sont celles des fiches Amazon.',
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
        use: 'Tester une teinte en lumière chaude',
        forWho: 'Une chambre, un salon ou une salle à manger éclairés en blanc chaud, où l’on veut voir la peinture telle qu’elle apparaîtra le soir.',
        strengths: 'IRC 90 annoncé sur la fiche : les nuances de l’échantillon restent lisibles même en lumière chaude. Format poire classique, dimmable.',
        toKnow: 'Faible puissance lumineuse (équivalent 40 W) : parfaite dans une lampe à poser près de l’échantillon, insuffisante pour éclairer seule une grande pièce.',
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
        use: 'Tester une teinte en lumière neutre',
        forWho: 'Une cuisine, un bureau ou une salle de bain éclairés en lumière neutre, ou pour comparer avec la version blanc chaud sur le même échantillon.',
        strengths: 'Même gamme et même IRC 90 que la version blanc chaud : seule la température de couleur change, la comparaison est donc honnête.',
        toKnow: 'Osram l’appelle « blanc froid » ; sur cette gamme, il s’agit d’une lumière neutre de type 4000 K. Vérifiez le code à trois chiffres sur la boîte (le 9 du début indique l’IRC 90).',
      }),
      produit({
        id: 'philips-hue-white-ambiance',
        'asin': 'B0FJ8VXHRX',
        name: 'Philips Hue White Ambiance E27, 1100 lm',
        kicker: 'Philips Hue · ampoule connectée à blanc réglable',
        imageWidth: 356,
        imageHeight: 500,
        imageAlt: 'Ampoule connectée Philips Hue White Ambiance E27 avec sa boîte',
        type: 'Ampoule connectée blanc réglable',
        specs: 'E27, 1100 lm, blanc réglable du chaud au froid, Bluetooth et Zigbee',
        use: 'Balayer plusieurs températures sur un même échantillon',
        forWho: 'Ceux qui veulent voir une teinte en 2700 K puis en 4000 K en quelques secondes, sans changer d’ampoule, et garder ensuite une lumière réglable dans la pièce.',
        strengths: 'Température réglable depuis l’application : on compare plusieurs ambiances sur le même mur. Fonctionne en Bluetooth sans pont, ou en Zigbee avec un pont Hue.',
        toKnow: 'Son IRC n’est pas de 90 (fiche Philips : au moins 80) : idéale pour comparer les températures, moins pour juger une nuance très fine. Jamais derrière un variateur.',
      }),
      produit({
        id: 'tapo-l530e',
        'asin': 'B08GDC99PX',
        name: 'Tapo L530E, ampoule connectée Wi-Fi E27',
        kicker: 'Tapo · ampoule connectée Wi-Fi, sans pont',
        imageWidth: 500,
        imageHeight: 490,
        imageAlt: 'Ampoule connectée Tapo L530E E27 et sa boîte',
        type: 'Ampoule connectée Wi-Fi',
        specs: 'E27, 806 lm, blanc réglable et couleurs, Wi-Fi sans pont',
        use: 'Tester les températures à petit budget',
        forWho: 'Un premier essai de lumière réglable dans une chambre ou un bureau, sans pont ni installation : l’ampoule se règle depuis l’application Tapo.',
        strengths: 'Wi-Fi direct, pas de pont à acheter. Le blanc se règle du chaud au froid, ce qui suffit pour voir l’effet de la température sur un échantillon.',
        toKnow: '806 lumens : à placer dans une lampe proche du mur testé. Comme toute ampoule connectée, elle doit rester alimentée (interrupteur allumé).',
      }),
    ],
    compareTitle: 'Comparer les ampoules et les prix',
    compareIntro:
      'Le tableau reprend les quatre ampoules avec le dernier prix relevé sur Amazon.fr. Les prix changent souvent : celui affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'kelvins', label: 'Ce que change la température de couleur' },
      { id: 'familles', label: 'Teinte par teinte : ce qui se passe' },
      { id: 'methode', label: 'Tester un échantillon en 5 étapes' },
      { id: 'led', label: 'Choisir une teinte sous LED : lire la boîte' },
      { id: 'erreurs', label: 'Les erreurs fréquentes' },
    ],
    proseHtml: `
<h2 id="kelvins">Ce que change la température de couleur</h2>
<p>Une peinture ne « possède » pas une couleur fixe : elle renvoie une partie de la lumière qu’elle reçoit. Si la lumière contient beaucoup de rouge et d’orange, comme celle d’une ampoule <strong>2700 K</strong>, le mur renvoie surtout ces longueurs d’onde et toutes les teintes glissent vers le jaune. Une lumière <strong>4000 K</strong> est plus équilibrée, avec davantage de bleu : les teintes froides gagnent en netteté, les teintes chaudes paraissent plus sages. Le détail des kelvins est expliqué dans notre guide <a href="/guides/kelvin-temperature-couleur/">2700 K, 3000 K ou 4000 K</a>.</p>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Température</th><th>Nom courant</th><th>Effet sur la peinture</th><th>Pièces où on la trouve</th></tr></thead>
<tbody>
<tr><td>2700 K</td><td>Blanc chaud</td><td>Réchauffe tout, jaunit les blancs, ternit bleus et gris</td><td>Salon, chambre, salle à manger</td></tr>
<tr><td>3000 K</td><td>Blanc chaud net</td><td>Réchauffe moins, blancs crème plutôt que jaunes</td><td>Séjour, entrée, salle de bain</td></tr>
<tr><td>4000 K</td><td>Blanc neutre</td><td>Proche de la lumière du jour couverte, teintes froides fidèles</td><td>Cuisine, bureau, garage</td></tr>
<tr><td>5000 à 6500 K</td><td>Blanc froid, « lumière du jour »</td><td>Bleuit les blancs, durcit les tons chauds</td><td>Atelier, éclairage de travail</td></tr>
</tbody>
</table>
</div>
<p>L’intensité compte aussi. Une peinture vue sous peu de lumière paraît plus foncée et moins saturée : un couloir faiblement éclairé fera paraître la même teinte plus sombre qu’un salon bien éclairé. Pour vérifier qu’une pièce reçoit assez de lumière, notre <a href="/tutoriels/calculer-eclairage-piece-lux/">calcul de l’éclairage en lux</a> donne les niveaux conseillés pièce par pièce.</p>

<h2 id="familles">Teinte par teinte : ce qui se passe</h2>
<ul>
<li><strong>Blancs</strong> : un blanc pur devient crème en 2700 K et légèrement bleuté en 5000 K et plus. Un blanc cassé « chaud » peut paraître franchement jaune sous des ampoules très chaudes. C’est la teinte la plus trompeuse : testez-la toujours chez vous.</li>
<li><strong>Gris</strong> : un gris à sous-ton bleu peut virer au gris sale ou verdâtre en lumière chaude ; un gris à sous-ton beige (souvent appelé « greige ») reste plus stable d’une ampoule à l’autre.</li>
<li><strong>Bleus et verts froids</strong> : ils perdent de leur fraîcheur en 2700 K et s’assombrissent. En 4000 K, ils restent proches du nuancier.</li>
<li><strong>Verts « naturels »</strong> (sauge, olive) : la lumière chaude les tire vers le kaki, la lumière neutre vers le gris-vert. L’écart est souvent spectaculaire.</li>
<li><strong>Rouges, ocres, terracotta, beiges</strong> : la lumière chaude les rend plus profonds et plus accueillants ; en 4000 K, ils peuvent paraître plus ternes ou plus roses.</li>
<li><strong>Teintes foncées</strong> (bleu nuit, vert forêt, anthracite) : elles absorbent beaucoup de lumière. Sous un éclairage faible, elles paraissent presque noires ; prévoyez davantage de lumens.</li>
</ul>
<div class="gp1-callout"><strong>Bon réflexe :</strong> si la pièce mélange un plafonnier 4000 K et des lampes 2700 K, la teinte changera d’un coin à l’autre. Uniformisez la température de couleur avant de choisir la peinture, pas après.</div>

<h2 id="methode">Tester un échantillon en 5 étapes</h2>
<ol>
<li><strong>Installez d’abord les ampoules définitives.</strong> Juger une teinte sous une ampoule que vous allez remplacer n’a pas de sens. Si vous hésitez sur la température, une ampoule connectée à blanc réglable permet de comparer.</li>
<li><strong>Peignez un grand échantillon.</strong> Une feuille A4 ou un carton blanc d’au moins 30 × 40 cm, en deux couches, comme sur le mur. Un petit carré de nuancier ne suffit pas : notre œil juge mal une petite surface entourée d’une autre couleur.</li>
<li><strong>Placez-le sur deux murs.</strong> Un mur face à la fenêtre et un mur dans l’ombre. La même peinture n’aura pas la même tête sur les deux.</li>
<li><strong>Regardez-le à trois moments.</strong> Le matin, en milieu de journée et le soir, lampes allumées et volets fermés. C’est souvent le soir que la surprise arrive.</li>
<li><strong>Comparez à un blanc de référence.</strong> Une feuille de papier blanc tenue à côté de l’échantillon aide à voir s’il tire vers le jaune, le vert ou le rose.</li>
</ol>
<p>Les fabricants de peinture vendent souvent des échantillons en petit pot ; c’est le cas de <a href="/peinture/mylands/">Mylands</a>, partenaire de notre rubrique peinture. La finition joue aussi : un satin renvoie des reflets de l’ampoule, un mat les absorbe, comme l’explique notre page <a href="/peinture/finitions-mat-satin-eggshell/">mat, velours ou satin</a>.</p>

<h2 id="led">Choisir une teinte sous LED : lire la boîte</h2>
<p>Sur la plupart des ampoules et des rubans LED, un code à trois chiffres résume la qualité de la lumière : le premier chiffre donne l’IRC, les deux suivants la température. <strong>927</strong> signifie IRC 90 et 2700 K, <strong>830</strong> IRC 80 et 3000 K, <strong>940</strong> IRC 90 et 4000 K. Pour juger une peinture, un code commençant par 9 est préférable : les nuances proches (deux gris, deux blancs cassés) restent distinctes. Pourquoi deux peintures identiques au magasin peuvent diverger chez vous est expliqué dans notre article <a href="/peinture/lumiere/irc-metamerisme-couleur-peinture/">IRC et métamérisme</a>.</p>
<p>Si vous peignez vous-même, l’éclairage pendant les travaux compte aussi : une lumière rasante et neutre révèle les reprises de rouleau. Notre guide <a href="/peinture/lumiere/eclairage-chantier-peinture/">éclairage de chantier pour peindre</a> détaille le matériel.</p>

<h2 id="erreurs">Les erreurs fréquentes</h2>
<ul>
<li><strong>Choisir sous les néons du magasin</strong> : leur lumière froide et intense ne ressemble pas à celle de votre salon le soir.</li>
<li><strong>Tester sur un mur déjà coloré</strong> : la couleur d’origine fausse la perception. Peignez l’échantillon sur un support blanc.</li>
<li><strong>Changer d’ampoules après avoir peint</strong> : passer de 2700 K à 4000 K peut rendre méconnaissable une teinte choisie avec soin.</li>
<li><strong>Mélanger les températures dans une même pièce</strong> : le mur change de couleur selon la lampe la plus proche.</li>
<li><strong>Oublier l’intensité</strong> : une teinte foncée sous un éclairage faible paraît terne ; ce n’est pas forcément la peinture, c’est le manque de lumière.</li>
</ul>
<p>Pour le lien entre finitions, reflets et éclairage, consultez aussi notre page <a href="/peinture/peinture-eclairage-couleur-finition/">peinture, couleur et éclairage</a>, et pour l’ensemble des sujets lumière et couleur, le hub <a href="/peinture/lumiere/">peinture et lumière</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Quelle température d’ampoule pour voir la vraie couleur d’une peinture ?',
        aHtml: 'Il n’y a pas de « vraie » couleur unique : la bonne lumière est celle de la pièce finie. Pour une référence neutre, une ampoule 4000 K avec un IRC de 90 ou plus se rapproche d’une lumière du jour couverte. Vérifiez ensuite la teinte sous vos ampoules habituelles.',
      },
      {
        q: 'Pourquoi ma peinture grise paraît verte le soir ?',
        aHtml: 'Beaucoup de gris ont un sous-ton bleu ou vert. Sous une ampoule 2700 K, riche en jaune et en orange, ce sous-ton se mélange à la lumière chaude et le gris paraît verdâtre ou sale. Un gris à sous-ton beige ou une lumière 3000 K limite l’effet.',
      },
      {
        q: 'Faut-il choisir la peinture avant ou après les ampoules ?',
        aHtml: 'Après. Installez les ampoules définitives (ou au moins décidez de leur température de couleur), puis testez les échantillons sous cette lumière. Changer d’ampoules après coup modifie le rendu des murs.',
      },
      {
        q: 'Un blanc chaud ou un blanc froid pour un mur blanc ?',
        aHtml: 'Sous des ampoules 2700 K, un blanc pur paraît déjà crème : un blanc légèrement cassé peut sembler jaune. Sous 4000 K, un blanc pur reste net. Choisissez le blanc en fonction de l’ampoule, et testez-le sur une grande surface.',
      },
      {
        q: 'Une ampoule connectée suffit-elle pour tester une couleur ?',
        aHtml: 'Pour comparer l’effet de la température, oui : une ampoule à blanc réglable montre en quelques secondes la teinte en 2700 K puis en 4000 K. Pour juger des nuances très proches, préférez une ampoule IRC 90. Le fonctionnement des ampoules connectées est expliqué dans notre <a href="/eclairage-connecte/">rubrique éclairage connecté</a>.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'IRC et métamérisme : la couleur qui change entre magasin et maison', href: '/peinture/lumiere/irc-metamerisme-couleur-peinture/', image: '/images/illustrations/irc-metamerisme-720.webp', text: 'Pourquoi deux peintures identiques sous une lumière divergent sous une autre.' },
      { title: '2700 K, 3000 K ou 4000 K : le guide des kelvins', href: '/guides/kelvin-temperature-couleur/', image: '/pins/2700-4000.png', text: 'Choisir la température de couleur pièce par pièce.' },
      { title: 'Peinture et lumière : tous nos guides', href: '/peinture/lumiere/', image: '/images/illustrations/peinture-lumiere-hub-720.webp', text: 'Température, IRC, éclairage de chantier : le hub de la rubrique.' },
    ],
    ui: UI_FR,
  },
};
