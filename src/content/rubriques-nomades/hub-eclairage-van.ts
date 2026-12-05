import type { RubriquePage } from './common';
import { UI_FR, WB, card, illu, produit } from './common';

export const HUB_ECLAIRAGE_VAN: RubriquePage = {
  rubrique: 'eclairage-van',
  path: '/eclairage-van-amenage/',
  slug: '',
  short: 'Éclairage des vans aménagés',
  title: 'Éclairage de van aménagé : LED 12 V, liseuses, auvent, câblage',
  description:
    'Éclairer un fourgon ou un van aménagé en LED 12 V : ruban, spots, liseuses, ambiance, éclairage extérieur, variateurs, consommation et câblage sur batterie.',
  brands: ['D-lite', 'Obeaming', 'Dream Lighting'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Éclairage des vans aménagés' },
    ],
    kicker: 'Rubrique · éclairage des vans et fourgons aménagés',
    h1: 'Éclairage des vans et fourgons aménagés : le guide LED 12 V',
    lede:
      'Éclairer un fourgon aménagé, c’est concilier trois contraintes : une batterie auxiliaire qui n’est pas inépuisable, un espace de vie de quelques mètres carrés et une installation qui vibre sur la route. Cette rubrique rassemble nos guides : choisir ses LED 12 V (ruban, spots, liseuses, éclairage d’auvent), estimer la consommation, câbler prudemment avec fusibles et variateur. Pour la batterie et le solaire, nous renvoyons vers notre site partenaire wattbalcon.fr.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'eclairage-van-hub',
      'Intérieur de fourgon aménagé en bois clair le soir, avec spots au plafond, ruban LED sous les placards et liseuse au-dessus du lit.',
      'Spots au plafond, ruban indirect, liseuse : trois niveaux de lumière dans un van, tous en 12 V.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Tout en <strong>LED 12 V DC</strong> : des <strong>spots extra-plats</strong> pour l’éclairage général, un <strong>ruban blanc chaud</strong> pour l’ambiance, une <strong>liseuse</strong> par couchage et une <strong>lampe étanche</strong> sous l’auvent. Additionnez les watts pour connaître la consommation, protégez chaque circuit par un <strong>fusible</strong> adapté au câble, et ajoutez un <strong>variateur</strong> pour les luminaires dimmables.',
      ctaLabel: 'Voir trois produits de départ',
    },
    pointsTitle: 'Les 4 questions à se poser',
    pointsIntro: 'Chacune renvoie vers le bon guide de la rubrique.',
    points: [
      {
        icon: 'need',
        title: 'Quels points de lumière ?',
        text: 'Plafond, cuisine, couchage, extérieur : listez les zones avant d’acheter. Voir le <a href="/eclairage-van-amenage/led-12v-van/">guide LED 12 V</a>.',
      },
      {
        icon: 'load',
        title: 'Combien ça consomme ?',
        text: 'Intensité = watts ÷ 12. Voir le <a href="/eclairage-van-amenage/cablage-consommation-eclairage-12v/">bilan de consommation</a> et le <a href="https://wattbalcon.fr/calculateurs/autonomie-electrique-van/">calculateur d’autonomie</a> de wattbalcon.fr.',
      },
      {
        icon: 'bolt',
        title: 'Comment protéger le circuit ?',
        text: 'Un fusible au plus près de la batterie, un fusible par circuit, des câbles dimensionnés. Voir le <a href="/eclairage-van-amenage/cablage-consommation-eclairage-12v/">guide câblage</a>.',
      },
      {
        icon: 'dimmer',
        title: 'Faire varier la lumière ?',
        text: 'Avec des LED annoncées dimmables et un variateur 12 V DC adapté, posé après le fusible.',
      },
    ],
    productsTitle: 'Trois produits pour commencer',
    productsIntro:
      'Des spots extra-plats, un ruban blanc chaud à bon rendu des couleurs et une liseuse, vendus sur Amazon.fr. Les caractéristiques sont celles des fiches produits (contrôle du 05/12/2026).',
    products: [
      produit({
        id: 'd-lite-spots-12v-lot6',
        'asin': 'B0G48V5M66',
        name: 'D-lite spot LED 12 V pour camping-car, lot de 6',
        kicker: 'D-lite · spots extra-plats',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Six spots LED 12 V D-lite chromés extra-plats',
        type: 'Spots encastrés 12 V',
        specs: '2 W, 3000 K, perçage 54 mm, 15 mm de profondeur, fixation à vis',
        use: 'Plafond, dessous de placards',
        forWho: 'L’éclairage général d’un plafond de van mince.',
        strengths: '2 W par spot, fixation à vis résistante aux vibrations.',
        toKnow: 'Uniquement en 12 V DC.',
      }),
      produit({
        id: 'obeaming-ruban-12v-cri90',
        'asin': 'B0CQNW2SPS',
        name: 'Obeaming ruban LED 12 V 5 m, IRC 90+, 3000 K',
        kicker: 'Obeaming · ruban blanc chaud',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Bobine de ruban LED 12 V Obeaming de 5 mètres',
        type: 'Ruban LED 12 V',
        specs: '5 m, 600 LED, 2120 lm, IRC 90+, 3000 K, découpable',
        use: 'Éclairage indirect et d’ambiance',
        forWho: 'Une lumière douce sous les placards ou en corniche.',
        strengths: 'Rendu des couleurs 90+, variable avec un gradateur 12 V.',
        toKnow: 'Gradateur vendu à part ; puissance non indiquée sur la fiche.',
      }),
      produit({
        id: 'dream-lighting-liseuse-usb',
        'asin': 'B0B2922K73',
        name: 'Dream Lighting liseuse 12 V LED avec port USB, lot de 2',
        kicker: 'Dream Lighting · liseuse et veilleuse',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Deux liseuses murales 12 V Dream Lighting noires avec port USB',
        type: 'Liseuse murale 12 V',
        specs: '2 W, 3000 K, dimmable, veilleuse bleue, USB 5 V 2,1 A',
        use: 'Tête de lit',
        forWho: 'Une liseuse par couchage, avec recharge du téléphone.',
        strengths: 'Lumière chaude de 2 W, veilleuse bleue, corps métallique.',
        toKnow: 'Raccordement par fils au circuit 12 V.',
      }),
    ],
    compareTitle: 'Comparer les prix',
    compareIntro: 'Les trois produits avec le dernier prix relevé sur Amazon.fr. Le prix affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'guides', label: 'Nos guides' },
      { id: 'zones', label: 'Éclairer un van zone par zone' },
      { id: 'energie', label: 'Batterie et solaire : wattbalcon.fr' },
      { id: 'a-venir', label: 'Prochains guides de la rubrique' },
    ],
    proseHtml: `
<h2 id="guides">Nos guides</h2>
<div class="not-prose rl-hubgrid"><ul class="gp1-readalso__grid">
${card('/eclairage-van-amenage/led-12v-van/', 'LED 12 V pour van aménagé', 'Ruban, spots, liseuses et lampes d’auvent : sept produits comparés.', '/images/illustrations/led-12v-van-720.webp')}
${card('/eclairage-van-amenage/cablage-consommation-eclairage-12v/', 'Câblage et consommation 12 V', 'Bilan en watts, fusibles, sections de câble et variateur, sans approximation.', '/images/illustrations/cablage-12v-van-720.webp')}
${card('/lampes-torches/lampe-frontale-randonnee-chantier/', 'Lampe frontale randonnée et chantier', 'La lampe d’appoint du voyage, à garder dans la boîte à gants.', '/images/illustrations/frontale-randonnee-chantier-720.webp')}
</ul></div>

<h2 id="zones">Éclairer un van zone par zone</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Zone</th><th>Type de lumière</th><th>Conseil</th></tr></thead>
<tbody>
<tr><td>Plafond</td><td>Spots extra-plats</td><td>Vérifier l’épaisseur disponible derrière le lambris</td></tr>
<tr><td>Cuisine</td><td>Ruban sous les placards, spots</td><td>Blanc chaud à bon IRC pour voir les aliments</td></tr>
<tr><td>Couchage</td><td>Liseuses orientables</td><td>Un interrupteur par liseuse, à portée de main</td></tr>
<tr><td>Ambiance</td><td>Ruban indirect variable</td><td>Variateur 12 V et LED dimmables</td></tr>
<tr><td>Douche, salle d’eau</td><td>Spot ou réglette étanche</td><td>Indice IP adapté aux projections</td></tr>
<tr><td>Extérieur, auvent</td><td>Réglette ou lampe étanche</td><td>Faisceau orienté vers le sol</td></tr>
</tbody>
</table>
</div>
<p>Les notions de couleur de lumière et de rendu des couleurs sont les mêmes qu’à la maison : voir nos guides <a href="/guides/kelvin-temperature-couleur/">kelvins</a>, <a href="/guides/irc-indice-rendu-couleur/">IRC</a> et <a href="/guides/ip-indice-protection/">indices IP</a>. Pour la pose d’un ruban, notre article <a href="/articles/installer-ruban-led/">installer un ruban LED</a> reste valable.</p>

<h2 id="energie">Batterie et solaire : wattbalcon.fr</h2>
<p>L’éclairage n’est qu’un poste du budget électrique du van. Pour le reste, notre site partenaire wattbalcon.fr couvre l’énergie embarquée :</p>
<ul>
<li><a href="${WB}/van-camping-car/">Énergie du van et du camping-car</a> : la rubrique complète.</li>
<li><a href="${WB}/van-camping-car/meilleure-batterie-van-amenage/">Meilleure batterie pour van aménagé</a>.</li>
<li><a href="${WB}/van-camping-car/installation-solaire-van-amenage/">Installation solaire d’un van aménagé</a>.</li>
<li><a href="${WB}/calculateurs/autonomie-electrique-van/">Calculateur d’autonomie électrique de van</a>.</li>
</ul>

<h2 id="a-venir">Prochains guides de la rubrique</h2>
<p>Trois guides sont prévus : <strong>l’éclairage d’ambiance</strong> (rubans indirects, blanc chaud, couleurs), <strong>l’éclairage extérieur et d’auvent</strong>, et <strong>les variateurs 12 V</strong> (molette, tactile, télécommande).</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Quelles LED pour un van aménagé ?',
        aHtml: 'Des LED 12 V en courant continu (DC), qui se branchent sur la batterie auxiliaire sans transformateur. Évitez les LED 12 V AC et les modèles 230 V.',
      },
      {
        q: 'Combien de spots dans un fourgon ?',
        aHtml: 'Cela dépend de la longueur et de l’aménagement. Répartissez les points de lumière par zone (cuisine, couchage, passage) plutôt que de viser un nombre ; un ruban indirect complète bien quelques spots.',
      },
      {
        q: 'L’éclairage LED vide-t-il la batterie du van ?',
        aHtml: 'C’est un poste sobre : six spots de 2 W consomment environ 1 A à 12 V selon leurs fiches. Le bilan complet, avec le frigo et les autres appareils, se fait avec le <a href="https://wattbalcon.fr/calculateurs/autonomie-electrique-van/">calculateur d’autonomie</a> de wattbalcon.fr.',
      },
      {
        q: 'Faut-il un électricien pour câbler l’éclairage d’un van ?',
        aHtml: 'Une erreur de fusible ou de section de câble peut provoquer un échauffement : si vous n’êtes pas à l’aise avec l’électricité, confiez le travail à un professionnel. Suivez notre <a href="/eclairage-van-amenage/cablage-consommation-eclairage-12v/">guide câblage</a> et faites contrôler en cas de doute.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'LED 12 V pour van aménagé', href: '/eclairage-van-amenage/led-12v-van/', image: '/images/illustrations/led-12v-van-720.webp', text: 'Sept produits comparés pour l’intérieur et l’auvent.' },
      { title: 'Câblage et consommation 12 V', href: '/eclairage-van-amenage/cablage-consommation-eclairage-12v/', image: '/images/illustrations/cablage-12v-van-720.webp', text: 'Fusibles, sections, variateur : les règles prudentes.' },
      { title: 'Lampes torches et frontales', href: '/lampes-torches/', image: '/images/illustrations/lampes-torches-hub-720.webp', text: 'Les lampes d’appoint du voyage et de la maison.' },
    ],
    ui: UI_FR,
  },
};
