import type { RubriquePage } from './common';
import { UI_FR, WB, illu, produit } from './common';

const PATH = '/eclairage-van-amenage/led-12v-van/';

export const LED_12V_VAN: RubriquePage = {
  rubrique: 'eclairage-van',
  path: PATH,
  slug: 'led-12v-van',
  short: 'LED 12 V pour van',
  title: 'LED 12 V pour van aménagé : ruban, spots, liseuses, auvent',
  description:
    'Ruban LED 12 V, spots encastrables extra-plats, liseuses et lampes d’auvent : quoi choisir pour éclairer un fourgon aménagé, et 7 produits vendus sur Amazon.fr.',
  brands: ['Obeaming', 'D-lite', 'Sanyoung', 'Dream Lighting', 'Qiilu', 'CEMOFE'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Éclairage des vans aménagés', href: '/eclairage-van-amenage/' },
      { label: 'LED 12 V pour van' },
    ],
    kicker: 'Guide d’achat · éclairage de van',
    h1: 'LED 12 V pour van aménagé : ruban, spots, liseuses et éclairage d’auvent',
    lede:
      'Dans un fourgon aménagé, l’éclairage tourne sur la batterie auxiliaire : chaque watt compte, l’épaisseur du plafond est limitée et tout vibre sur la route. Les LED 12 V en courant continu se branchent sans transformateur et consomment peu. Ce guide passe en revue les quatre familles utiles, ruban, spots encastrés, liseuses et éclairage extérieur, et présente sept produits vendus sur Amazon.fr.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'led-12v-van',
      'Ruban LED enroulé, spots LED extra-plats, liseuse murale noire et réglette d’auvent posés sur un plan de travail en bois de van, avec des câbles rouge et noir.',
      'Ruban, spots, liseuse et réglette d’auvent : les quatre familles d’éclairage 12 V d’un van.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Choisissez uniquement des luminaires <strong>12 V courant continu (DC)</strong>, jamais 12 V AC ni 230 V sans convertisseur. Un <strong>ruban LED à IRC 90+</strong> en blanc chaud pour l’éclairage indirect, des <strong>spots extra-plats</strong> (12 à 15 mm) vissés plutôt qu’à ressorts pour le plafond, une <strong>liseuse</strong> par couchage, et une <strong>réglette étanche</strong> pour l’auvent. Vérifiez la puissance en watts sur chaque fiche pour estimer la consommation, et protégez chaque circuit par un fusible.',
      ctaLabel: 'Voir les 7 produits',
    },
    pointsTitle: 'Les 4 points à vérifier sur une fiche',
    pointsIntro: 'Ce sont eux qui évitent les mauvaises surprises au montage.',
    points: [
      {
        icon: 'bolt',
        title: '12 V DC, et la polarité',
        text: 'Une LED 12 V DC se branche directement sur la batterie, en respectant le + et le −. Les fiches des spots D-lite et Sanyoung avertissent : jamais en 12 V AC ni en 230 V.',
      },
      {
        icon: 'load',
        title: 'La puissance en watts',
        text: 'C’est elle qui fixe la consommation sur la batterie. Elle figure sur la plupart des fiches ; quand elle manque, demandez-la au vendeur avant d’acheter.',
      },
      {
        icon: 'dimmer',
        title: 'Variable ou non',
        text: 'Un ruban ou un spot « dimmable » demande un variateur 12 V adapté, souvent vendu à part. Voir le <a href="/tutoriels/brancher-variateur-led-12v/">tutoriel branchement variateur PWM</a> et le guide <a href="/eclairage-van-amenage/cablage-consommation-eclairage-12v/">câblage 12 V</a>.',
      },
      {
        icon: 'need',
        title: 'Encombrement et fixation',
        text: 'Épaisseur du spot, diamètre de perçage, vis plutôt que ressorts : un plafond de van est mince et vibre.',
      },
    ],
    productsTitle: 'Les 7 produits comparés',
    productsIntro:
      'Un ruban, deux lots de spots, deux liseuses et deux lampes d’auvent, vendus sur Amazon.fr. Les caractéristiques sont reprises des fiches produits (contrôle du 05/12/2026) ; nous ne les avons pas installés dans un van.',
    products: [
      produit({
        id: 'obeaming-ruban-12v-cri90',
        'asin': 'B0CQNW2SPS',
        name: 'Obeaming ruban LED 12 V 5 m, IRC 90+, 3000 K',
        kicker: 'Obeaming · ruban blanc chaud à bon rendu des couleurs',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Bobine de ruban LED 12 V Obeaming de 5 mètres',
        type: 'Ruban LED 12 V',
        specs: '5 m, 600 LED 2835, 2120 lm, IRC 90+, 3000 K, découpable, adhésif',
        use: 'Éclairage indirect, sous les placards, plan de travail',
        forWho: 'Ceux qui veulent une lumière chaude et douce, qui rend bien les couleurs du bois et des aliments.',
        strengths: 'Rendu des couleurs annoncé à 90+, flux élevé pour 5 m, découpable à la longueur voulue, variable avec un gradateur 12 V DC.',
        toKnow: 'Gradateur vendu séparément. La fiche ne donne pas la puissance en watts : demandez-la au vendeur pour calculer la consommation.',
      }),
      produit({
        id: 'd-lite-spots-12v-lot6',
        'asin': 'B0G48V5M66',
        name: 'D-lite spot LED 12 V pour camping-car, lot de 6',
        kicker: 'D-lite · spots extra-plats vissés',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Six spots LED 12 V D-lite chromés extra-plats',
        type: 'Spots encastrés 12 V',
        specs: '2 W, 3000 K, perçage 54 mm, 15 mm de profondeur, fixation à vis, lot de 6',
        use: 'Plafond, sous les placards, coin cuisine',
        forWho: 'Un plafond de van mince : 15 mm de profondeur suffisent, et la fixation à vis tient sur les routes cahoteuses.',
        strengths: 'Consommation annoncée de 2 W par spot, fixation à vis plutôt qu’à ressorts, branchement direct en 12 V DC par deux fils.',
        toKnow: 'Ne pas brancher en 230 V AC ni en 12 V AC sans transformateur, prévient la fiche.',
      }),
      produit({
        id: 'sanyoung-spots-12v-lot3',
        'asin': 'B0GK15C6Y4',
        name: 'Sanyoung spot encastrable 12 V dimmable, lot de 3',
        kicker: 'Sanyoung · spots dimmables IP44',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Trois spots encastrables 12 V Sanyoung noirs',
        type: 'Spots encastrés dimmables',
        specs: '240 lm, 3000 K, dimmable 10 à 100 %, IP44, 12 mm d’épaisseur, découpe 58 à 62 mm',
        use: 'Plafond, salle d’eau, coin cuisine',
        forWho: 'Ceux qui veulent varier l’intensité des spots et en placer un près d’un point d’eau (IP44).',
        strengths: 'Boîtier en aluminium, épaisseur annoncée de 12 mm, luminosité réglable de 10 à 100 % avec un variateur adapté.',
        toKnow: 'Variateur non inclus. Le titre annonce 3 W, les points clés 4 W pour 240 lumens : comptez 4 W par précaution.',
      }),
      produit({
        id: 'dream-lighting-liseuse-usb',
        'asin': 'B0B2922K73',
        name: 'Dream Lighting liseuse 12 V LED avec port USB, lot de 2',
        kicker: 'Dream Lighting · liseuse et veilleuse bleue',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Deux liseuses murales 12 V Dream Lighting noires avec port USB',
        type: 'Liseuse murale 12 V',
        specs: '2 W, 3000 K, dimmable, veilleuse bleue, port USB 5 V 2,1 A, métal, lot de 2',
        use: 'Tête de lit, couchage',
        forWho: 'Une liseuse par couchage, avec une prise USB pour recharger le téléphone la nuit.',
        strengths: 'Lumière chaude de 2 W qui n’éblouit pas le voisin, veilleuse bleue sur le même bouton, corps métallique sans pièce fragile selon la fiche.',
        toKnow: 'Se raccorde par des fils au circuit 12 V. Le port USB consomme sur la batterie quand il charge un appareil.',
      }),
      produit({
        id: 'qiilu-liseuse-col-de-cygne',
        'asin': 'B0CFHVHL2K',
        name: 'Qiilu liseuse LED 12 V à col de cygne',
        kicker: 'Qiilu · liseuse orientable 12 à 24 V',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Liseuse LED Qiilu à col de cygne flexible beige',
        type: 'Liseuse orientable',
        specs: '12 à 24 V, 3000 K, col de cygne pivotant à 360°, interrupteur à bascule, aluminium',
        use: 'Tête de lit, banquette, coin bureau',
        forWho: 'Ceux qui lisent au lit et veulent diriger le faisceau sur le livre sans gêner l’autre couchage.',
        strengths: 'Bras flexible orientable, compatible 12 et 24 V, corps en aluminium qui dissipe la chaleur.',
        toKnow: 'La fiche ne donne ni la puissance ni le flux : demandez-les au vendeur pour l’estimation de consommation.',
      }),
      produit({
        id: 'd-lite-reglette-auvent',
        'asin': 'B0G43VM2LR',
        name: 'D-lite réglette LED extérieure 12 V 55 cm pour auvent',
        kicker: 'D-lite · éclairage d’auvent IP66',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Réglette LED 12 V D-lite en aluminium pour auvent de camping-car',
        type: 'Réglette d’auvent 12 V',
        specs: '55 cm, 12 W, 6000 K, IP66, faisceau incliné à 40°, aluminium',
        use: 'Auvent, porche, douche',
        forWho: 'Ceux qui veulent éclairer le dessous de l’auvent pour manger ou ranger dehors.',
        strengths: 'Faisceau incliné vers le sol pour limiter l’éblouissement, circuit scellé à la résine, étanche IP66, branchement direct en 12 V DC.',
        toKnow: 'Lumière froide (6000 K) : parfaite pour voir clair, moins pour une ambiance de soirée. Puissance de 12 W à intégrer au bilan de consommation.',
      }),
      produit({
        id: 'cemofe-lampe-auvent-bicolore',
        'asin': 'B0GSW57Z9B',
        name: 'CEMOFE éclairage extérieur camping-car 12 V, lot de 2',
        kicker: 'CEMOFE · lampe extérieure blanc ou chaud',
        imageWidth: 400,
        imageHeight: 500,
        imageAlt: 'Deux lampes extérieures LED 12 V CEMOFE pour camping-car',
        type: 'Lampe extérieure bicolore',
        specs: '800 lm, 6500 K ou 3000 K, 14 LED, IP68, 13 × 3,8 × 5 cm, lot de 2',
        use: 'Porte latérale, arrière, auvent',
        forWho: 'Ceux qui veulent choisir entre une lumière blanche pour voir et une lumière chaude pour la soirée.',
        strengths: 'Deux températures de couleur, étanche IP68, boîtier aluminium, vis et rondelles fournies. Fil rouge au +, fil noir au −.',
        toKnow: 'La fiche ne donne pas la puissance en watts : demandez-la au vendeur.',
      }),
    ],
    compareTitle: 'Comparer les produits et les prix',
    compareIntro:
      'Les sept produits avec le dernier prix relevé automatiquement sur Amazon.fr. Ajoutez le variateur pour les modèles dimmables.',
    proseToc: [
      { id: 'familles', label: 'Ruban, spots, liseuses, auvent : qui fait quoi' },
      { id: 'couleur', label: 'Quelle couleur de lumière dans un van ?' },
      { id: 'consommation', label: 'Estimer la consommation avant d’acheter' },
      { id: 'pose', label: 'Pose : les erreurs à éviter' },
      { id: 'batterie', label: 'Et la batterie ?' },
    ],
    proseHtml: `
<h2 id="familles">Ruban, spots, liseuses, auvent : qui fait quoi</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Famille</th><th>Rôle</th><th>Où dans le van</th><th>À vérifier</th></tr></thead>
<tbody>
<tr><td>Ruban LED</td><td>Lumière indirecte et d’ambiance</td><td>Sous les placards, corniche, plan de travail</td><td>IRC, puissance par mètre, variateur</td></tr>
<tr><td>Spots encastrés</td><td>Éclairage général</td><td>Plafond, dessous de meubles hauts</td><td>Épaisseur, perçage, fixation</td></tr>
<tr><td>Liseuse</td><td>Éclairage ciblé</td><td>Tête de lit, banquette</td><td>Orientation, interrupteur intégré</td></tr>
<tr><td>Lampe extérieure</td><td>Auvent, porche</td><td>Au-dessus de la porte latérale ou arrière</td><td>Indice IP, éblouissement</td></tr>
</tbody>
</table>
</div>
<p>Le ruban LED se découpe aux repères prévus et se colle sur une surface propre et lisse ; pour la technique de découpe, de raccord et de collage, notre article <a href="/articles/installer-ruban-led/">installer un ruban LED</a> s’applique aussi au van. En revanche, l’alimentation n’est pas la même : dans un van, c’est la batterie 12 V, pas un transformateur secteur.</p>

<h2 id="couleur">Quelle couleur de lumière dans un van ?</h2>
<p>Un van est un petit espace de vie, souvent en bois : une lumière <strong>blanc chaud, autour de 3000 K</strong>, rend l’intérieur chaleureux, comme pour les spots D-lite, les Sanyoung, le ruban Obeaming et les liseuses de ce guide. Un ruban à <strong>IRC 90+</strong> rend mieux les couleurs des aliments et du bois. Une lumière froide (6000 à 6500 K) est utile dehors pour voir clair sous l’auvent. Nos guides <a href="/guides/kelvin-temperature-couleur/">températures de couleur en kelvins</a> et <a href="/guides/irc-indice-rendu-couleur/">indice de rendu des couleurs</a> expliquent ces deux notions.</p>

<h2 id="consommation">Estimer la consommation avant d’acheter</h2>
<p>L’intensité consommée se calcule avec la puissance de la fiche : <strong>intensité (A) = puissance (W) ÷ tension (V)</strong>. L’énergie consommée sur une soirée est la puissance multipliée par la durée d’allumage, en wattheures (Wh). Avec les puissances annoncées sur les fiches de ce guide :</p>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Exemple</th><th>Puissance (fiche)</th><th>Intensité à 12 V</th><th>3 h d’allumage</th></tr></thead>
<tbody>
<tr><td>1 spot D-lite</td><td>2 W</td><td>0,17 A environ</td><td>6 Wh</td></tr>
<tr><td>Lot de 6 spots D-lite</td><td>12 W</td><td>1 A</td><td>36 Wh</td></tr>
<tr><td>1 liseuse Dream Lighting</td><td>2 W</td><td>0,17 A environ</td><td>6 Wh</td></tr>
<tr><td>Réglette d’auvent D-lite</td><td>12 W</td><td>1 A</td><td>36 Wh</td></tr>
</tbody>
</table>
</div>
<p>Ces calculs donnent un ordre de grandeur à pleine puissance ; un variateur réduit la consommation. Le détail du raccordement et des protections est dans notre guide <a href="/eclairage-van-amenage/cablage-consommation-eclairage-12v/">câblage et consommation de l’éclairage 12 V</a>.</p>

<h2 id="pose">Pose : les erreurs à éviter</h2>
<ul>
<li><strong>Brancher une LED 12 V AC ou 230 V</strong> sur le circuit du van : elle ne fonctionnera pas, ou mal. Vérifiez « 12 V DC » sur la fiche.</li>
<li><strong>Inverser la polarité :</strong> une LED ne s’allume que dans un sens. Fil rouge au +, fil noir au −, sauf indication contraire de la notice.</li>
<li><strong>Percer sans mesurer</strong> l’épaisseur du plafond : un spot de 15 mm ne rentre pas dans un lambris de 10 mm posé directement sur la tôle.</li>
<li><strong>Coller un ruban sur une surface grasse ou rugueuse :</strong> il se décolle à la première chaleur. Dégraissez, ou posez-le dans un profilé.</li>
<li><strong>Oublier l’humidité :</strong> près de la douche ou dehors, choisissez un indice IP adapté (voir notre <a href="/guides/ip-indice-protection/">guide des indices IP</a>).</li>
</ul>

<h2 id="batterie">Et la batterie ?</h2>
<p>L’éclairage LED est l’un des postes les plus sobres d’un van, mais il tourne tous les soirs. Pour dimensionner la batterie auxiliaire et vérifier l’autonomie, notre site partenaire wattbalcon.fr propose un <a href="${WB}/calculateurs/autonomie-electrique-van/">calculateur d’autonomie électrique de van</a> et un guide de la <a href="${WB}/van-camping-car/meilleure-batterie-van-amenage/">meilleure batterie pour van aménagé</a>. Pour recharger avec le soleil : <a href="${WB}/van-camping-car/installation-solaire-van-amenage/">installation solaire d’un van aménagé</a>.</p>
<p>Toutes nos pages sur le sujet sont rassemblées dans le hub <a href="/eclairage-van-amenage/">éclairage des vans aménagés</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Peut-on brancher un ruban LED 12 V directement sur la batterie du van ?',
        aHtml: 'Un ruban 12 V DC se raccorde au circuit 12 V du van, en respectant la polarité et avec un fusible de protection sur le circuit. Pour faire varier son intensité, ajoutez un variateur 12 V DC compatible.',
      },
      {
        q: 'Quelle épaisseur pour un spot de plafond de van ?',
        aHtml: 'Les modèles extra-plats de ce guide annoncent 15 mm (D-lite) et 12 mm (Sanyoung). Mesurez l’espace disponible derrière votre lambris avant de percer.',
      },
      {
        q: 'Combien consomme l’éclairage LED d’un van ?',
        aHtml: 'Cela dépend des puissances indiquées sur les fiches : six spots de 2 W font 12 W, soit environ 1 A à 12 V et 36 Wh pour 3 heures d’allumage. Additionnez les puissances de tous vos luminaires pour obtenir le total.',
      },
      {
        q: 'Blanc chaud ou blanc froid dans un van ?',
        aHtml: 'Blanc chaud (autour de 3000 K) à l’intérieur pour une ambiance reposante ; blanc froid possible dehors pour voir clair sous l’auvent. Certaines lampes d’auvent, comme la CEMOFE, proposent les deux.',
      },
      {
        q: 'Faut-il des LED spéciales camping-car ?',
        aHtml: 'Il faut des LED 12 V DC, ce que la plupart des produits « camping-car » sont. L’essentiel est la tension, la polarité, la fixation résistante aux vibrations et l’indice IP pour l’extérieur.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Câblage et consommation 12 V', href: '/eclairage-van-amenage/cablage-consommation-eclairage-12v/', image: '/images/illustrations/cablage-12v-van-720.webp', text: 'Fusibles, sections de câble, variateurs : les règles prudentes.' },
      { title: 'Installer un ruban LED', href: '/articles/installer-ruban-led/', image: '/images/illustrations/led-12v-van-720.webp', text: 'Découpe, raccords et collage d’un ruban LED.' },
      { title: 'Températures de couleur en kelvins', href: '/guides/kelvin-temperature-couleur/', image: '/images/illustrations/eclairage-van-hub-720.webp', text: '2700 K, 3000 K, 4000 K : quel blanc choisir.' },
    ],
    ui: UI_FR,
  },
};
