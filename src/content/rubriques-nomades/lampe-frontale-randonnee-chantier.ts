import type { RubriquePage } from './common';
import { UI_FR, illu, produit } from './common';

const PATH = '/lampes-torches/lampe-frontale-randonnee-chantier/';

export const FRONTALE_RANDONNEE_CHANTIER: RubriquePage = {
  rubrique: 'lampes-torches',
  path: PATH,
  slug: 'lampe-frontale-randonnee-chantier',
  short: 'Lampe frontale randonnée et chantier',
  title: 'Lampe frontale randonnée ou chantier : 6 modèles comparés',
  description:
    'Poids, lumens, lumière rouge, piles AAA de secours, attache casque, rendu des couleurs : quelle lampe frontale pour randonner ou travailler, 6 modèles comparés.',
  brands: ['Petzl', 'Black Diamond', 'Ledlenser', 'Armytek'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Lampes torches et frontales', href: '/lampes-torches/' },
      { label: 'Lampe frontale randonnée et chantier' },
    ],
    kicker: 'Comparatif · lampes frontales',
    h1: 'Lampe frontale pour la randonnée ou le chantier : laquelle choisir ?',
    lede:
      'Sur un sentier, on veut une frontale légère, une lumière rouge pour ne pas éblouir le groupe et une autonomie qui tient la sortie. Sur un chantier ou dans un comble, on veut un faisceau large, une lumière qui ne fausse pas les couleurs des fils et une fixation sur le casque. Ce comparatif présente six frontales vendues sur Amazon.fr, classées de la plus légère à la plus orientée travail.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'frontale-randonnee-chantier',
      'À gauche un randonneur avec une lampe frontale sur un sentier de montagne au crépuscule, à droite un artisan avec une frontale sur son casque dans un comble.',
      'Deux usages, deux priorités : la légèreté sur le sentier, le faisceau large et la fixation casque sur le chantier.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Pour <strong>randonner</strong>, visez une frontale <strong>légère</strong> avec <strong>lumière rouge</strong> et verrouillage : la Petzl Actik Core (625 lm, 88 g, piles AAA de secours) ou les Black Diamond Spot 400-R et Cosmo 350-R. Pour un <strong>chantier</strong>, choisissez une frontale à <strong>focus réglable</strong> et <strong>attache casque</strong>, idéalement avec un bon <strong>rendu des couleurs</strong> pour distinguer les fils : la Ledlenser H7R Work. La H7R Core et l’Armytek Wizard C2 Pro font le lien entre les deux.',
      ctaLabel: 'Voir les 6 frontales comparées',
    },
    pointsTitle: 'Les 4 critères pour choisir une frontale',
    pointsIntro: 'Les lumens comptent moins que le confort et l’adaptation à l’usage.',
    points: [
      {
        icon: 'load',
        title: 'Le poids et le bandeau',
        text: 'Pour marcher ou courir, moins de 100 g reste confortable des heures. Les modèles plus puissants déportent souvent l’accu à l’arrière du bandeau.',
      },
      {
        icon: 'bolt',
        title: 'Le faisceau',
        text: 'Large pour voir ses pieds et ses mains, concentré pour lire un balisage au loin. Un focus réglable (Ledlenser) fait les deux.',
      },
      {
        icon: 'dimmer',
        title: 'La lumière rouge et le verrouillage',
        text: 'Le rouge préserve la vision de nuit et n’éblouit pas les autres. Le verrouillage évite que la lampe s’allume dans le sac et vide l’accu.',
      },
      {
        icon: 'need',
        title: 'L’alimentation',
        text: 'Accu intégré rechargeable, accu 18650 remplaçable, ou compatibilité piles AAA en secours (Petzl Hybrid Concept) : pensez au trek de plusieurs jours sans prise.',
      },
    ],
    productsTitle: 'Les 6 lampes frontales comparées',
    productsIntro:
      'Six frontales vendues sur Amazon.fr. Les caractéristiques sont reprises des fiches produits (contrôle du 05/12/2026) ; nous ne les avons pas testées en randonnée ni sur chantier.',
    products: [
      produit({
        id: 'petzl-actik-core',
        'asin': 'B0FHJRVP3T',
        name: 'Petzl Actik Core, lampe frontale rechargeable',
        kicker: 'Petzl · légère, accu ou piles AAA',
        imageWidth: 500,
        imageHeight: 391,
        imageAlt: 'Lampe frontale Petzl Actik Core avec son bandeau élastique',
        type: 'Frontale légère',
        specs: '625 lm, 88 g, lumière rouge, 3 niveaux blancs, accu CORE ou 3 piles AAA',
        use: 'Randonnée, trail, bivouac',
        forWho: 'Les randonneurs qui veulent une frontale légère et une solution de secours sans prise : trois piles AAA du commerce.',
        strengths: 'Rapport poids et flux annoncé (625 lm pour 88 g), éclairage rouge, construction Hybrid Concept : livrée avec l’accu rechargeable CORE et compatible avec trois piles AAA (non fournies).',
        toKnow: 'La fiche indique une recharge par prise micro USB : prévoyez le bon câble, différent de l’USB-C des téléphones récents.',
      }),
      produit({
        id: 'black-diamond-spot-400-r',
        'asin': 'B09NQK87MN',
        name: 'Black Diamond Spot 400-R, lampe frontale rechargeable',
        kicker: 'Black Diamond · polyvalente étanche',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe frontale Black Diamond Spot 400-R graphite',
        type: 'Frontale polyvalente',
        specs: '400 lm, accu 1500 mAh, micro-USB, IP67 (30 min), rouge, verrouillage',
        use: 'Randonnée, camping, course de nuit',
        forWho: 'Ceux qui veulent une frontale qui supporte la pluie et la neige, avec plusieurs modes simples.',
        strengths: 'Étanchéité IP67 (immersion complète jusqu’à 30 minutes selon la fiche), intensité réglable, clignotement, éclairage rouge et verrouillage.',
        toKnow: 'Recharge micro-USB. Accu intégré : pas de piles de secours possibles.',
      }),
      produit({
        id: 'black-diamond-cosmo-350-r',
        'asin': 'B09NQKZ3ZW',
        name: 'Black Diamond Cosmo 350-R, lampe frontale',
        kicker: 'Black Diamond · simple et compacte',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe frontale Black Diamond Cosmo 350-R',
        type: 'Frontale compacte',
        specs: '350 lm, micro-USB, IP67 (1 m, 30 min), un bouton, rouge, verrouillage',
        use: 'Randonnée à la journée, camping, maison',
        forWho: 'Ceux qui veulent une frontale simple à un seul bouton, pour le bivouac, la tente ou la boîte à outils.',
        strengths: 'Un bouton pour l’intensité, le clignotement et la lumière rouge ; verrouillage contre l’allumage accidentel ; faisceau annoncé homogène de près comme de loin.',
        toKnow: 'Flux plus modeste que les autres modèles du comparatif : suffisant pour marcher, juste pour repérer un balisage lointain.',
      }),
      produit({
        id: 'ledlenser-h7r-core',
        'asin': 'B08F2LB5LS',
        name: 'Ledlenser H7R Core, lampe frontale rechargeable',
        kicker: 'Ledlenser · puissante à focus réglable',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe frontale Ledlenser H7R Core avec son bandeau',
        type: 'Frontale puissante',
        specs: '1000 lm, 250 m, jusqu’à 65 h, recharge magnétique, tête inclinable',
        use: 'Randonnée de nuit, bricolage, maintenance',
        forWho: 'Ceux qui veulent une frontale puissante pour sortir du sentier balisé comme pour bricoler.',
        strengths: 'Focus réglable d’un faisceau large à un faisceau concentré, gradation fluide, tête inclinable. Garantie 7 ans après enregistrement en ligne selon la fiche.',
        toKnow: 'Plus lourde qu’une frontale de trail. Le titre de la fiche annonce IP68, les points clés IP67 : retenez IP67 par prudence.',
      }),
      produit({
        id: 'ledlenser-h7r-work',
        'asin': 'B08F2JPP87',
        name: 'Ledlenser H7R Work, lampe frontale avec attache casque',
        kicker: 'Ledlenser · chantier, rendu des couleurs élevé',
        imageWidth: 500,
        imageHeight: 378,
        imageAlt: 'Lampe frontale Ledlenser H7R Work avec ses attaches pour casque',
        type: 'Frontale de travail',
        specs: '1000 lm, attache casque, IP67, lumière neutre à rendu des couleurs élevé, sans scintillement',
        use: 'Chantier, électricité, mécanique',
        forWho: 'Les artisans et bricoleurs qui travaillent casqués et doivent distinguer des couleurs de fils ou de peinture.',
        strengths: 'Lumière blanche neutre à rendu des couleurs élevé, constante et sans scintillement ; protections sur le verre et la batterie ; attaches casque fournies.',
        toKnow: 'La fiche ne chiffre pas l’IRC : si c’est décisif, consultez la fiche technique du fabricant. Voir notre guide de l’<a href="/guides/irc-indice-rendu-couleur/">IRC</a>.',
      }),
      produit({
        id: 'armytek-wizard-c2-pro',
        'asin': 'B093C67CNV',
        name: 'Armytek Wizard C2 Pro, lampe frontale rechargeable',
        kicker: 'Armytek · frontale et lampe d’angle 18650',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lampe frontale Armytek Wizard C2 Pro avec son bandeau',
        type: 'Frontale à accu 18650',
        specs: 'Accu 18650, IP68, rechargeable',
        use: 'Cave, bricolage, randonnée longue',
        forWho: 'Ceux qui préfèrent un accu 18650 remplaçable, qu’on peut doubler avec un accu de rechange pour une longue sortie.',
        strengths: 'Accu standard remplaçable, étanchéité IP68 selon la fiche.',
        toKnow: 'Accu 18650 : achetez un accu de rechange du bon modèle (voir la notice), pas un accu générique sans protection.',
      }),
    ],
    compareTitle: 'Comparer les frontales et les prix',
    compareIntro:
      'Les six frontales avec le dernier prix relevé automatiquement sur Amazon.fr. Flux et étanchéité sont ceux annoncés par les fabricants.',
    proseToc: [
      { id: 'randonnee', label: 'Pour la randonnée : légèreté et lumière rouge' },
      { id: 'chantier', label: 'Pour le chantier : faisceau large, casque et couleurs' },
      { id: 'tableau-usage', label: 'Quelle frontale pour quel usage ?' },
      { id: 'entretien', label: 'Accu, piles et entretien' },
    ],
    proseHtml: `
<h2 id="randonnee">Pour la randonnée : légèreté et lumière rouge</h2>
<p>Sur un sentier, la frontale se porte des heures : chaque gramme compte, et un bandeau qui serre trop donne mal à la tête. Une frontale de moins de 100 g, comme la <strong>Petzl Actik Core</strong> (88 g annoncés), convient à la randonnée et au trail. Le <strong>mode rouge</strong> sert au bivouac et en groupe : il n’éblouit pas les autres et préserve la vision de nuit.</p>
<p>Pour un trek de plusieurs jours sans prise, la question est l’énergie : une frontale qui accepte des <strong>piles AAA</strong> du commerce en secours (Petzl Hybrid Concept) ou un <strong>accu 18650</strong> remplaçable (Armytek) évite de rester dans le noir. Pour recharger en itinérance, une petite batterie externe ou un panneau solaire pliable font l’affaire ; notre site partenaire <a href="https://wattbalcon.fr/van-camping-car/panneau-solaire-pliable-van-allpowers/">wattbalcon.fr teste un panneau solaire pliable</a>.</p>
<div class="gp1-callout"><strong>Bon réflexe :</strong> verrouillez la frontale avant de la ranger dans le sac. Une lampe qui s’allume toute seule au fond du sac arrive vide au moment où l’on en a besoin.</div>

<h2 id="chantier">Pour le chantier : faisceau large, casque et couleurs</h2>
<p>Sur un chantier, on travaille à 50 cm de ses mains : un faisceau <strong>large et homogène</strong> est plus utile qu’une longue portée. Un <strong>focus réglable</strong>, comme sur les Ledlenser H7R, permet de passer du travail rapproché à l’inspection d’un plafond.</p>
<ul>
<li><strong>Attache casque :</strong> la H7R Work est livrée avec des attaches pour casque de chantier ; un bandeau sur un casque glisse.</li>
<li><strong>Rendu des couleurs :</strong> distinguer un fil marron d’un fil noir, ou une teinte de peinture, demande une lumière neutre à bon rendu des couleurs. Notre guide de l’<a href="/guides/irc-indice-rendu-couleur/">indice de rendu des couleurs (IRC)</a> explique ce que mesure ce critère.</li>
<li><strong>Sans scintillement :</strong> utile pour filmer ou photographier un chantier et pour le confort visuel.</li>
<li><strong>Robustesse :</strong> chutes et poussière ; regardez l’indice IP (voir notre <a href="/guides/ip-indice-protection/">guide des indices IP</a>).</li>
</ul>
<p>Pour éclairer toute une pièce en travaux, une frontale ne suffit pas : un projecteur posé au sol reste indispensable.</p>

<h2 id="tableau-usage">Quelle frontale pour quel usage ?</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Usage</th><th>Priorité</th><th>Modèles du comparatif</th></tr></thead>
<tbody>
<tr><td>Trail, randonnée rapide</td><td>Poids, bandeau</td><td>Petzl Actik Core</td></tr>
<tr><td>Randonnée, camping, pluie</td><td>Étanchéité, lumière rouge</td><td>Black Diamond Spot 400-R, Cosmo 350-R</td></tr>
<tr><td>Trek de plusieurs jours</td><td>Piles de secours ou accu remplaçable</td><td>Petzl Actik Core, Armytek Wizard C2 Pro</td></tr>
<tr><td>Randonnée de nuit hors sentier</td><td>Puissance, focus</td><td>Ledlenser H7R Core</td></tr>
<tr><td>Chantier, électricité</td><td>Attache casque, rendu des couleurs</td><td>Ledlenser H7R Work</td></tr>
<tr><td>Cave, grenier, bricolage</td><td>Faisceau large, mains libres</td><td>Ledlenser H7R Core, Armytek Wizard C2 Pro</td></tr>
</tbody>
</table>
</div>
<p>Pour une lampe à main, voir notre guide de la <a href="/lampes-torches/meilleure-lampe-torche/">meilleure lampe torche</a>, et pour une cave sans prise, le tutoriel <a href="/tutoriels/eclairer-cave-sans-electricite/">éclairer une cave sans électricité</a>.</p>

<h2 id="entretien">Accu, piles et entretien</h2>
<ul>
<li><strong>Rechargez avant chaque sortie</strong> et vérifiez l’indicateur de charge s’il existe.</li>
<li><strong>Stockage :</strong> un accu Li-ion se conserve mieux à moitié chargé qu’à plat ; rechargez une frontale de secours tous les quelques mois.</li>
<li><strong>Après la pluie :</strong> laissez sécher la lampe ouverte si la notice le permet, et le port de charge avant de brancher.</li>
<li><strong>Piles de secours :</strong> pour une frontale compatible, prenez des piles neuves de bonne marque et retirez-les si la lampe reste longtemps rangée.</li>
</ul>
<p>Toutes nos pages sur les torches et les frontales sont rassemblées dans le hub <a href="/lampes-torches/">lampes torches et frontales</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Combien de lumens pour une lampe frontale de randonnée ?',
        aHtml: 'Quelques centaines de lumens suffisent pour marcher sur un sentier ; les modèles de ce comparatif vont de 350 à 1000 lm annoncés. Au-delà, l’intérêt est de repérer un balisage au loin ou de sortir des sentiers.',
      },
      {
        q: 'À quoi sert la lumière rouge d’une frontale ?',
        aHtml: 'Elle préserve la vision de nuit et n’éblouit pas les personnes autour, au bivouac ou en groupe. Elle sert aussi à lire une carte sans réveiller la tente.',
      },
      {
        q: 'Une frontale peut-elle fonctionner avec des piles ?',
        aHtml: 'Certaines oui : la Petzl Actik Core accepte trois piles AAA à la place de son accu CORE, selon sa fiche. Les modèles à accu intégré (Black Diamond Spot 400-R, Cosmo 350-R) n’ont pas cette option.',
      },
      {
        q: 'Comment fixer une frontale sur un casque de chantier ?',
        aHtml: 'Avec des attaches prévues pour casque, comme celles livrées avec la Ledlenser H7R Work. Un bandeau élastique tendu sur un casque glisse et bascule.',
      },
      {
        q: 'Frontale ou lampe torche ?',
        aHtml: 'Une frontale libère les mains : idéale pour marcher, bricoler, monter une tente. Une torche éclaire plus loin et se pointe plus facilement. Voir notre <a href="/lampes-torches/meilleure-lampe-torche/">guide des lampes torches</a>.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Meilleure lampe torche LED', href: '/lampes-torches/meilleure-lampe-torche/', image: '/images/illustrations/meilleure-lampe-torche-720.webp', text: 'Sept torches comparées, de la compacte AA à la longue portée.' },
      { title: 'Test Imalent GR35', href: '/tests/imalent-gr35/', image: '/images/tests/imalent-gr35/imalent-gr35-torche-dans-son-coffret.webp', text: 'Notre essai de la torche compacte à laser vert.' },
      { title: 'Indices IP expliqués', href: '/guides/ip-indice-protection/', image: '/images/illustrations/lampes-torches-hub-720.webp', text: 'IP44, IP65, IP67, IP68 : ce que chaque chiffre garantit.' },
    ],
    ui: UI_FR,
  },
};
