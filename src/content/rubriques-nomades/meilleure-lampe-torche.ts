import type { RubriquePage } from './common';
import { GR35_TEST, UI_FR, illu, produit } from './common';

const PATH = '/lampes-torches/meilleure-lampe-torche/';

export const MEILLEURE_LAMPE_TORCHE: RubriquePage = {
  rubrique: 'lampes-torches',
  path: PATH,
  slug: 'meilleure-lampe-torche',
  short: 'Meilleure lampe torche',
  title: 'Meilleure lampe torche LED rechargeable : 7 modèles comparés',
  description:
    'Lumens, portée, accu 18650 ou 21700, piles AA de secours, étanchéité : comment choisir une lampe torche LED, et 7 modèles vendus sur Amazon.fr comparés.',
  brands: ['Ledlenser', 'Fenix', 'Nitecore', 'Olight', 'Imalent'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Lampes torches et frontales', href: '/lampes-torches/' },
      { label: 'Meilleure lampe torche' },
    ],
    kicker: 'Guide d’achat · lampes torches',
    h1: 'Meilleure lampe torche LED : comment choisir, et 7 modèles comparés',
    lede:
      'Une lampe torche se choisit d’abord pour l’usage : chercher un disjoncteur pendant une coupure, promener le chien, inspecter un grenier ou éclairer loin dans un jardin. Les lumens ne disent pas tout : la portée, l’accu, la recharge et l’interface comptent autant. Ce guide explique comment lire une fiche technique et compare sept torches vendues sur Amazon.fr, de la compacte à piles AA à la longue portée de plus de 700 mètres annoncés.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'meilleure-lampe-torche',
      'Main tenant une lampe torche LED noire dont le faisceau éclaire la porte au bout d’un couloir sombre.',
      'Pendant une coupure de courant, une torche compacte suffit pour circuler et atteindre le tableau électrique.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Pour la maison et la voiture, une torche <strong>compacte de 800 à 1800 lumens</strong> rechargeable en USB suffit ; si elle accepte aussi des <strong>piles AA</strong>, comme la Fenix LD22 v2.0, elle reste utilisable même avec un accu vide. Pour éclairer loin dehors, regardez la <strong>portée annoncée</strong> (au-delà de 400 m pour la Fenix TK20R UE et la Nitecore MH25 Pro). Dans tous les cas, vérifiez l’<strong>étanchéité IP68</strong> et le type d’accu (18650 ou 21700) pour pouvoir le remplacer.',
      ctaLabel: 'Voir les 7 torches comparées',
    },
    pointsTitle: 'Les 4 critères qui comptent vraiment',
    pointsIntro: 'Avant les lumens, regardez ce qui conditionne l’usage au quotidien.',
    points: [
      {
        icon: 'bolt',
        title: 'Lumens et portée',
        text: 'Les lumens mesurent la quantité de lumière, la portée (en mètres) la distance à laquelle le faisceau éclaire encore. Une torche très puissante mais à faisceau large éclaire moins loin qu’un modèle moins puissant à faisceau serré.',
      },
      {
        icon: 'load',
        title: 'L’accu et la recharge',
        text: 'Accu 18650 ou 21700 remplaçable, recharge USB-C dans la lampe, ou piles AA et CR123A de secours : un accu standard se change, un accu intégré fixe la durée de vie de la lampe.',
      },
      {
        icon: 'dimmer',
        title: 'L’interface',
        text: 'Bouton arrière, interrupteur latéral, molette rotative : essayez de savoir comment on passe du mode faible au mode fort. Une mémoire du dernier mode évite l’éblouissement à l’allumage.',
      },
      {
        icon: 'need',
        title: 'L’étanchéité et la solidité',
        text: 'IP68 signifie une immersion prolongée possible ; les fiches précisent la profondeur et la durée. Voir notre <a href="/guides/ip-indice-protection/">guide des indices IP</a>.',
      },
    ],
    productsTitle: 'Les 7 lampes torches comparées',
    productsIntro:
      'Sept torches vendues sur Amazon.fr, classées de la plus polyvalente à la plus puissante. Les caractéristiques sont reprises des fiches produits (contrôle du 05/12/2026) ; nous ne les avons pas testées. La seule torche que nous avons eue en main est l’Imalent GR35, présentée plus bas : elle n’est pas vendue sur Amazon.fr.',
    products: [
      produit({
        id: 'ledlenser-p7r-core',
        'asin': 'B08F2KRQYR',
        name: 'Ledlenser P7R Core, lampe torche rechargeable',
        kicker: 'Ledlenser · polyvalente à focus réglable',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe torche Ledlenser P7R Core noire avec son chargeur magnétique',
        type: 'Torche polyvalente',
        specs: '1400 lm, 300 m, IP68, focus réglable, recharge magnétique',
        use: 'Maison, voiture, extérieur',
        forWho: 'Ceux qui veulent une seule torche pour tout faire : un faisceau large pour éclairer autour de soi, serré pour voir loin.',
        strengths: 'Système de focus (Advanced Focus System) qui passe d’un faisceau large à un faisceau concentré, fonction Constant Light pour un flux stable, recharge par connecteur magnétique.',
        toKnow: 'La recharge passe par le câble magnétique de la marque : gardez-le avec la lampe.',
      }),
      produit({
        id: 'fenix-pd32r',
        'asin': 'B0D31VJ8XX',
        name: 'Fenix PD32R, lampe torche LED rechargeable',
        kicker: 'Fenix · compacte 18650 avec secours CR123A',
        imageWidth: 500,
        imageHeight: 408,
        imageAlt: 'Lampe torche Fenix PD32R noire en aluminium avec son accu',
        type: 'Torche compacte 18650',
        specs: '1400 lm, 344 m, 70 h max, accu 18650 3400 mAh, USB-C, IP68 (2 m, 30 min)',
        use: 'Usage quotidien, sac, boîte à gants',
        forWho: 'Ceux qui veulent une torche de poche robuste avec une solution de secours : elle accepte deux piles CR123A non rechargeables.',
        strengths: 'Port USB-C étanche même couvercle ouvert, mémoire du dernier mode, protection contre l’inversion de polarité, corps aluminium anti-roulis selon la fiche.',
        toKnow: 'Les piles CR123A ne se trouvent pas partout : gardez-en deux avec la lampe si vous comptez sur ce secours.',
      }),
      produit({
        id: 'nitecore-p10i',
        'asin': 'B08QTP1YTW',
        name: 'Nitecore P10i, lampe torche 1800 lumens',
        kicker: 'Nitecore · compacte 21700',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe torche Nitecore P10i noire',
        type: 'Torche compacte 21700',
        specs: '1800 lm, accu 21700 rechargeable dans la lampe, lunette brise-vitre, étui',
        use: 'Voiture, intervention, usage avec gants',
        forWho: 'Ceux qui cherchent une torche puissante et compacte, utilisable avec des gants, à garder dans la voiture.',
        strengths: 'Accu 21700 pour l’endurance, recharge dans la lampe, lunette avec inserts en céramique pour briser une vitre, étui de transport fourni.',
        toKnow: 'La fiche ne précise ni la portée ni l’indice d’étanchéité : vérifiez-les dans la notice si c’est un critère.',
      }),
      produit({
        id: 'fenix-ld22-v2',
        'asin': 'B0B18V3QV7',
        name: 'Fenix LD22 v2.0, lampe de poche 800 lumens',
        kicker: 'Fenix · accu ou 2 piles AA',
        imageWidth: 500,
        imageHeight: 135,
        imageAlt: 'Lampe de poche Fenix LD22 v2.0 noire, vue de profil',
        type: 'Torche AA et accu',
        specs: '800 lm, accu ARB-L14 fourni ou 2 piles AA, jusqu’à 220 h, IP68 (2 m), chute 1 m',
        use: 'Panne de courant, kit d’urgence',
        forWho: 'Le tiroir d’urgence : quand l’accu est vide, deux piles AA du commerce la font repartir.',
        strengths: 'Fonctionne avec son accu rechargeable ou deux piles AA (les deux types sont inclus selon la fiche), jusqu’à 220 heures au niveau le plus bas.',
        toKnow: 'Avec des piles AA, le flux maximal annoncé de 800 lm n’est pas garanti : la fiche l’associe à l’accu fourni.',
      }),
      produit({
        id: 'olight-seeker-4-pro',
        'asin': 'B0FJ845DJY',
        name: 'Olight Seeker 4 Pro, lampe torche 4600 lumens',
        kicker: 'Olight · très puissante, étui de charge',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe torche Olight Seeker 4 Pro avec son étui de charge',
        type: 'Torche très puissante',
        specs: '4600 lm, 260 m, USB-C ou MCC (option), interrupteur rotatif, étui de charge',
        use: 'Éclairer large dehors : jardin, cour, terrain',
        forWho: 'Ceux qui veulent inonder de lumière une zone proche plutôt qu’éclairer très loin.',
        strengths: 'Flux très élevé et gradation continue par interrupteur latéral rotatif. L’étui sert au rangement, au transport et à la charge ; un support permet de la fixer au mur ou en voiture.',
        toKnow: 'Faisceau large : la portée annoncée (260 m) est inférieure à celle de modèles moins puissants. Le flux maximal n’est pas tenu longtemps sur ce type de lampe.',
      }),
      produit({
        id: 'fenix-tk20r-ue',
        'asin': 'B0C788R6SW',
        name: 'Fenix TK20R UE, lampe torche longue portée',
        kicker: 'Fenix · longue portée 21700',
        imageWidth: 500,
        imageHeight: 375,
        imageAlt: 'Lampe torche Fenix TK20R UE couleur sable avec son accu',
        type: 'Torche longue portée',
        specs: '2800 lm, 465 m, 40 h max, accu 21700 5000 mAh, USB-C, IP68 (2 m, 4 h)',
        use: 'Extérieur, grand terrain, randonnée de nuit',
        forWho: 'Ceux qui ont besoin de voir loin : fond de jardin, chemin, terrain boisé.',
        strengths: 'Molette rotative FlexiSensa pour changer de mode, bouton tactique, stroboscope instantané, accu 5000 mAh rechargeable en 3,5 h selon la fiche.',
        toKnow: 'Plus longue et plus lourde qu’une torche de poche. Le stroboscope sert à signaler, pas à éclairer.',
      }),
      produit({
        id: 'nitecore-mh25-pro',
        'asin': 'B0CJVGRVVH',
        name: 'Nitecore MH25 Pro, lampe torche 3300 lumens',
        kicker: 'Nitecore · très longue portée',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe torche Nitecore MH25 Pro noire',
        type: 'Torche très longue portée',
        specs: '3300 lm, 705 m, accu 21700 5300 mAh, USB-C, IP68 (2 m), 154 mm, 130 g sans accu',
        use: 'Recherche, observation au loin',
        forWho: 'Ceux pour qui la portée prime : repérer un animal, éclairer l’autre côté d’un champ.',
        strengths: 'La plus longue portée annoncée du comparatif, indicateurs de charge et de niveau d’éclairage, recharge USB-C dans la lampe.',
        toKnow: 'Un faisceau très serré éclaire mal autour de soi : ce n’est pas la lampe idéale pour bricoler ou circuler dans une maison.',
      }),
    ],
    compareTitle: 'Comparer les torches et les prix',
    compareIntro:
      'Les sept torches avec le dernier prix relevé automatiquement sur Amazon.fr. Les lumens et la portée sont ceux annoncés par les fabricants.',
    proseToc: [
      { id: 'lire-fiche', label: 'Lire une fiche : lumens, portée, autonomie' },
      { id: 'accus', label: '18650, 21700, AA : quel accu choisir ?' },
      { id: 'usage', label: 'Quelle torche pour quel usage ?' },
      { id: 'gr35', label: 'Notre test : l’Imalent GR35' },
      { id: 'securite', label: 'Chaleur, yeux et rangement' },
    ],
    proseHtml: `
<h2 id="lire-fiche">Lire une fiche : lumens, portée, autonomie</h2>
<p>Les fabricants sérieux annoncent leurs chiffres selon la norme <strong>ANSI/PLATO FL1</strong> : flux en lumens, portée en mètres, autonomie en heures, résistance aux chocs et étanchéité. Ces valeurs se lisent ensemble :</p>
<ul>
<li><strong>Les lumens</strong> sont la quantité totale de lumière émise. Pour situer, une ampoule LED de salon courante tourne autour de 800 lm (voir <a href="/guides/lumens-vs-watts/">lumens ou watts</a>).</li>
<li><strong>La portée</strong> dépend de la concentration du faisceau. L’Olight Seeker 4 Pro annonce 4600 lm et 260 m, la Nitecore MH25 Pro 3300 lm mais 705 m : la seconde concentre sa lumière.</li>
<li><strong>L’autonomie maximale</strong> (40 h, 70 h, 220 h) est mesurée au niveau le plus faible. Au niveau le plus fort, la lampe baisse son flux après quelques minutes pour limiter la chauffe.</li>
</ul>
<div class="gp1-callout"><strong>Bon réflexe :</strong> regardez le niveau intermédiaire de la notice, celui que vous utiliserez le plus souvent. C’est lui qui dit si la torche tiendra une soirée de coupure.</div>

<h2 id="accus">18650, 21700, AA : quel accu choisir ?</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Alimentation</th><th>Atout</th><th>Limite</th><th>Dans ce comparatif</th></tr></thead>
<tbody>
<tr><td>Accu 18650</td><td>Format répandu, lampe compacte</td><td>Capacité plus faible qu’un 21700</td><td>Fenix PD32R</td></tr>
<tr><td>Accu 21700</td><td>Plus d’énergie, tient mieux le flux fort</td><td>Lampe plus grosse</td><td>Nitecore P10i, Fenix TK20R UE, Nitecore MH25 Pro</td></tr>
<tr><td>Piles AA (ou accu dédié)</td><td>Se trouvent partout</td><td>Flux maximal plus bas</td><td>Fenix LD22 v2.0</td></tr>
<tr><td>Piles CR123A en secours</td><td>Se conservent longtemps</td><td>Moins courantes en magasin</td><td>Fenix PD32R</td></tr>
</tbody>
</table>
</div>
<p>Un accu au format standard se remplace quand il vieillit, sans changer de lampe. Achetez-le de la marque de la torche ou d’une marque reconnue, avec le bon type de borne (plate ou à téton) : la notice le précise.</p>

<h2 id="usage">Quelle torche pour quel usage ?</h2>
<ul>
<li><strong>Coupure de courant, tiroir d’urgence :</strong> une torche qui accepte des piles du commerce, comme la Fenix LD22 v2.0. Le comparatif dédié à la maison et aux pannes de courant est prévu dans la rubrique ; en attendant, notre tutoriel <a href="/tutoriels/eclairer-cave-sans-electricite/">éclairer une cave sans électricité</a> donne des solutions durables.</li>
<li><strong>Voiture, usage quotidien :</strong> une compacte rechargeable en USB-C (Fenix PD32R, Nitecore P10i).</li>
<li><strong>Un seul modèle pour tout :</strong> une torche à focus réglable (Ledlenser P7R Core).</li>
<li><strong>Jardin, terrain, randonnée :</strong> une longue portée (Fenix TK20R UE, Nitecore MH25 Pro). Pour marcher, une frontale libère les mains : voir notre <a href="/lampes-torches/lampe-frontale-randonnee-chantier/">comparatif de lampes frontales</a>.</li>
<li><strong>Allée, cour, abords de la maison :</strong> une torche ne remplace pas un éclairage fixe ; voir notre guide <a href="/zones/entree-allee-exterieure/">éclairer une entrée et une allée extérieure</a>.</li>
</ul>

<h2 id="gr35">Notre test : l’Imalent GR35</h2>
<p>La seule torche que nous avons eue entre les mains est l’<strong>Imalent GR35</strong>, offerte par la marque pour un test. Imalent annonce 2800 lumens et 426 m ; nous avons surtout retenu sa puissance (la chaleur se sent vite à pleine puissance), son variateur simple, son laser vert, ses lumières rouge et bleue et son coffret qui sert de powerbank. La notice n’est pas en français. Elle n’est pas vendue sur Amazon.fr, d’où son absence du tableau. Tous les détails et les photos sont dans le <a href="${GR35_TEST}">test complet de l’Imalent GR35</a>.</p>

<h2 id="securite">Chaleur, yeux et rangement</h2>
<ul>
<li><strong>Ne pointez jamais une torche puissante vers les yeux</strong>, les vôtres comme ceux d’un tiers ou d’un animal.</li>
<li><strong>La chauffe est normale</strong> à pleine puissance : posez la lampe tête vers le haut ou éteignez-la, ne la laissez pas allumée au fond d’un sac.</li>
<li><strong>Verrouillez-la</strong> pour le transport si la notice prévoit un verrouillage, ou dévissez légèrement le culot.</li>
<li><strong>Rechargez l’accu tous les quelques mois</strong> pour une torche de secours : un accu Li-ion stocké vide se dégrade.</li>
</ul>
<p>Retrouvez toutes nos pages sur les torches et les frontales dans le hub <a href="/lampes-torches/">lampes torches et frontales</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Combien de lumens pour une bonne lampe torche ?',
        aHtml: 'Pour la maison et la voiture, 800 à 1800 lumens suffisent largement. Au-delà de 2500 lumens, l’intérêt est d’éclairer de grandes zones à l’extérieur ; le flux maximal n’est alors tenu que quelques minutes.',
      },
      {
        q: 'Vaut-il mieux une torche à piles ou rechargeable ?',
        aHtml: 'Rechargeable en USB-C pour l’usage courant. Pour une torche d’urgence, un modèle qui accepte aussi des piles du commerce, comme la Fenix LD22 v2.0 (piles AA), reste utilisable même si l’accu est vide.',
      },
      {
        q: 'Que veut dire IP68 sur une lampe torche ?',
        aHtml: 'Que la lampe est protégée contre la poussière et supporte une immersion prolongée. Le fabricant précise la profondeur et la durée : 2 m pendant 30 minutes pour la Fenix PD32R, 2 m pendant 4 heures pour la Fenix TK20R UE selon leurs fiches.',
      },
      {
        q: 'Pourquoi ma torche baisse-t-elle toute seule ?',
        aHtml: 'C’est la régulation thermique : au niveau maximal, la lampe réduit son flux au bout de quelques minutes pour ne pas surchauffer. C’est prévu par le fabricant, ce n’est pas une panne.',
      },
      {
        q: 'L’Imalent GR35 est-elle vendue sur Amazon ?',
        aHtml: 'Non, pas sur Amazon.fr au moment de notre contrôle. Elle est vendue sur la boutique de la marque ; notre <a href="/tests/imalent-gr35/">test de l’Imalent GR35</a> donne le lien.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Lampe frontale randonnée et chantier', href: '/lampes-torches/lampe-frontale-randonnee-chantier/', image: '/images/illustrations/frontale-randonnee-chantier-720.webp', text: 'Six frontales comparées, du sentier au casque de chantier.' },
      { title: 'Test Imalent GR35', href: '/tests/imalent-gr35/', image: '/images/tests/imalent-gr35/imalent-gr35-torche-dans-son-coffret.webp', text: 'Torche, laser vert et coffret powerbank : notre essai.' },
      { title: 'Éclairer une cave sans électricité', href: '/tutoriels/eclairer-cave-sans-electricite/', image: '/images/illustrations/lampes-torches-hub-720.webp', text: 'Solutions sur batterie pour une cave ou un cellier.' },
    ],
    ui: UI_FR,
  },
};
