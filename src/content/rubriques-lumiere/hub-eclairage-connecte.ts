import type { RubriquePage } from './common';
import { RE, UI_FR, illu, produit } from './common';

function card(href: string, title: string, text: string, image: string) {
  return `<li><a class="gp1-readalso__card" href="${href}"><img class="gp1-readalso__img" src="${image}" alt="${title}" width="400" height="210" loading="lazy" decoding="async" /><span class="gp1-readalso__title">${title}</span><span class="gp1-readalso__text">${text}</span></a></li>`;
}

export const HUB_ECLAIRAGE_CONNECTE: RubriquePage = {
  rubrique: 'eclairage-connecte',
  path: '/eclairage-connecte/',
  slug: '',
  short: 'Éclairage connecté',
  title: 'Éclairage connecté : scénarios, variateurs et ampoules compatibles',
  description:
    'Scénarios lumière, variateurs connectés, ampoules Wi-Fi ou Zigbee, interrupteurs sans neutre, dépannage : tous nos guides d’éclairage connecté.',
  brands: ['Shelly', 'Philips Hue', 'Homey'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Éclairage connecté' },
    ],
    kicker: 'Rubrique · éclairage connecté',
    h1: 'Éclairage connecté : scénarios, variateurs et ampoules compatibles',
    lede:
      'Piloter la lumière depuis un téléphone, la faire varier sans scintillement, l’allumer automatiquement la nuit dans le couloir : c’est la part de la domotique qui concerne directement nos ampoules. Cette rubrique rassemble nos guides d’éclairage connecté, des scénarios aux variateurs en passant par la compatibilité des ampoules et des interrupteurs. Pour le chauffage, la sécurité ou l’énergie, nous renvoyons vers robot-educatif.info.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'eclairage-connecte-hub',
      'Couloir éclairé en lumière douce avec, au premier plan, un téléphone affichant un curseur de luminosité.',
      'Régler la lumière du couloir depuis le téléphone : le point de départ de l’éclairage connecté.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Deux voies : des <strong>ampoules connectées</strong> (Wi-Fi pour une ou deux lampes, Zigbee au-delà) si vous ne voulez pas toucher à l’électricité, ou des <strong>modules encastrés</strong> derrière les interrupteurs si vous gardez vos ampoules LED. Vérifiez la présence du <strong>fil neutre</strong>, la <strong>compatibilité variateur</strong> des LED, puis créez un premier <strong>scénario</strong> utile : l’allumage au passage la nuit.',
      ctaLabel: 'Voir le matériel recommandé',
    },
    pointsTitle: 'Les 4 questions à se poser avant de connecter son éclairage',
    pointsIntro: 'Les réponses orientent vers le bon guide de la rubrique.',
    points: [
      {
        icon: 'logo',
        title: 'Ampoules connectées ou modules ?',
        text: 'Ampoules : aucune installation, couleur et température réglables. Modules : on garde les ampoules et les interrupteurs. Voir <a href="/articles/ampoule-connectee-wifi-ou-zigbee/">Wi-Fi ou Zigbee</a>.',
      },
      {
        icon: 'bolt',
        title: 'Y a-t-il un neutre dans la boîte ?',
        text: 'Sans neutre, il faut des modules adaptés et une puissance minimale de LED. Voir notre <a href="/guides/compatibilite-interrupteur-connecte-sans-neutre/">guide de compatibilité sans neutre</a>.',
      },
      {
        icon: 'dimmer',
        title: 'Veut-on faire varier la lumière ?',
        text: 'Il faut des LED dimmables et un variateur compatible, ou des ampoules connectées. Voir le <a href="/eclairage-connecte/variateur-connecte-led/">guide du variateur connecté</a>.',
      },
      {
        icon: 'need',
        title: 'Quels automatismes ?',
        text: 'Allumage au passage, coucher du soleil, ambiance soirée : voir nos <a href="/eclairage-connecte/scenarios-eclairage-homey-pro/">scénarios d’éclairage avec Homey Pro</a>.',
      },
    ],
    productsTitle: 'Le matériel de départ',
    productsIntro:
      'Un module variateur pour garder ses ampoules, une télécommande pour les ampoules Hue, et un hub pour réunir plusieurs marques dans des scénarios. Les caractéristiques sont celles des fiches Amazon.fr.',
    products: [
      produit({
        id: 'shelly-dimmer-gen4',
        'asin': 'B0G2Y1JKY9',
        name: 'Shelly Dimmer Gen4, module variateur connecté',
        kicker: 'Shelly · module variateur Matter, Wi-Fi, Zigbee',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Module variateur connecté Shelly Dimmer Gen4',
        type: 'Module variateur encastrable',
        specs: 'LED dimmables jusqu’à 150 W, Matter, Wi-Fi, Bluetooth, Zigbee, avec ou sans neutre',
        use: 'Faire varier des LED classiques',
        forWho: 'Garder ses ampoules LED dimmables et son interrupteur, et les piloter depuis une application ou un hub.',
        strengths: 'Plusieurs protocoles dans un module, luminosité minimale et maximale réglables.',
        toKnow: 'Sans neutre et sous 20 W de LED, un bypass est nécessaire selon la fiche.',
      }),
      produit({
        id: 'hue-tap-dial',
        'asin': 'B0B2PQLWD9',
        name: 'Philips Hue Tap Dial, télécommande murale à molette',
        kicker: 'Philips Hue · télécommande à molette',
        imageWidth: 444,
        imageHeight: 500,
        imageAlt: 'Télécommande murale Philips Hue Tap Dial avec molette et quatre boutons',
        type: 'Télécommande sans fil',
        specs: '4 boutons, molette de variation, jusqu’à 3 pièces par bouton',
        use: 'Commander des ampoules Hue au mur',
        forWho: 'Une installation Philips Hue qui veut un geste mural : tourner pour varier, appuyer pour une scène.',
        strengths: 'Molette intuitive, une scène par bouton.',
        toKnow: 'Commande des ampoules Hue, pas des ampoules classiques.',
      }),
      produit({
        id: 'homey-pro-mini',
        'asin': 'B0G1ZKHX1W',
        name: 'Homey Pro mini, hub domotique Zigbee, Matter et Thread',
        kicker: 'Homey · hub compact',
        imageWidth: 500,
        imageHeight: 375,
        imageAlt: 'Hub domotique compact Homey Pro mini',
        type: 'Hub domotique compact',
        specs: 'Zigbee, Matter, Thread, Ethernet, Flows, sans abonnement',
        use: 'Réunir plusieurs marques dans des scénarios',
        forWho: 'Un éclairage qui mélange plusieurs marques en Zigbee ou en Matter, avec des scénarios exécutés localement.',
        strengths: 'Flows de Homey, sans abonnement selon la fiche, port Ethernet.',
        toKnow: 'Z-Wave, Bluetooth, 433 MHz et infrarouge demandent le Homey Bridge, vendu séparément.',
      }),
    ],
    compareTitle: 'Comparer le matériel et les prix',
    compareIntro: 'Les trois produits avec le dernier prix relevé sur Amazon.fr. Le prix affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'nouveaux', label: 'Nos nouveaux guides' },
      { id: 'ampoules', label: 'Ampoules connectées et compatibilité' },
      { id: 'interrupteurs', label: 'Interrupteurs, variateurs et sans neutre' },
      { id: 'automatismes', label: 'Détecteurs et automatismes' },
      { id: 'depannage', label: 'Dépannage' },
      { id: 'domotique', label: 'Et le reste de la domotique ?' },
    ],
    proseHtml: `
<h2 id="nouveaux">Nos nouveaux guides</h2>
<div class="not-prose rl-hubgrid"><ul class="gp1-readalso__grid">
${card('/eclairage-connecte/scenarios-eclairage-homey-pro/', 'Scénarios d’éclairage avec Homey Pro', '6 Flows lumière : veilleuse de nuit, coucher du soleil, soirée film, réveil progressif.', '/images/illustrations/scenarios-homey-720.webp')}
${card('/eclairage-connecte/variateur-connecte-led/', 'Variateur connecté pour LED', 'Module encastré, télécommande ou ampoules connectées : sept produits comparés.', '/images/illustrations/variateur-connecte-720.webp')}
${card('/peinture/lumiere/couleur-peinture-temperature-ampoule/', 'Couleur de peinture et température de l’ampoule', 'Ce que change une ampoule à blanc réglable sur la couleur des murs.', '/images/illustrations/couleur-peinture-temperature-720.webp')}
</ul></div>

<h2 id="ampoules">Ampoules connectées et compatibilité</h2>
<ul>
<li><a href="/articles/ampoule-connectee-wifi-ou-zigbee/">Ampoule connectée Wi-Fi ou Zigbee</a> : quel protocole selon le nombre d’ampoules.</li>
<li><a href="/meilleur/meilleure-ampoule-connectee/">Meilleure ampoule connectée</a> : notre sélection.</li>
<li><a href="/articles/bon-plan-ampoule-connectee/">Bons plans ampoules connectées</a> : les offres du moment.</li>
<li><a href="/guides/matrice-matter-thread-philips-hue-aqara-govee/">Matrice Matter, Thread, Hue, Aqara, Govee</a> : qui fonctionne avec quoi.</li>
<li><a href="/guides/ampoules-dimmables-variateur/">Ampoules dimmables et variateur</a> : les bases de la compatibilité.</li>
</ul>

<h2 id="interrupteurs">Interrupteurs, variateurs et sans neutre</h2>
<ul>
<li><a href="/eclairage-connecte/variateur-connecte-led/">Variateur connecté pour LED</a> : choisir entre module, télécommande et ampoules.</li>
<li><a href="/guides/compatibilite-interrupteur-connecte-sans-neutre/">Compatibilité interrupteur connecté sans neutre</a>.</li>
<li><a href="/guides/configurateur-kit-eclairage-connecte-sans-neutre/">Configurateur de kit sans neutre</a> : le matériel selon votre boîte.</li>
<li><a href="/tutoriels/interrupteur-connecte-sans-neutre/">Tutoriel : interrupteur connecté sans neutre</a>.</li>
<li><a href="/tutoriels/appairer-module-zigbee-sans-neutre-sonoff-aqara/">Tutoriel : appairer un module Zigbee sans neutre</a>.</li>
<li><a href="/guides/matrice-variateur-dimmer-ampoule-led-gu10-e27/">Matrice variateur et ampoules LED GU10, E27</a>.</li>
</ul>

<h2 id="automatismes">Détecteurs et automatismes</h2>
<ul>
<li><a href="/eclairage-connecte/scenarios-eclairage-homey-pro/">Scénarios d’éclairage avec Homey Pro</a> : six Flows lumière.</li>
<li><a href="/guides/detecteurs-de-mouvement/">Détecteurs de mouvement</a> : choisir et placer.</li>
<li><a href="/guides/eclairage-exterieur-automatique-steinel/">Éclairage extérieur automatique</a> : détecteurs et projecteurs.</li>
<li><a href="/tutoriels/programmer-guirlande-lumineuse-exterieure/">Programmer une guirlande extérieure</a>.</li>
</ul>

<h2 id="depannage">Dépannage</h2>
<ul>
<li><a href="/guides/depannage-ampoules-connectees-led/">Dépannage des ampoules connectées</a> : déconnexions, réinitialisation.</li>
<li><a href="/guides/codes-erreurs-eclairage-connecte-depannage/">Codes d’erreur de l’éclairage connecté</a>.</li>
<li><a href="/guides/diagnostic-flicker-gu10-variateur-led/">Diagnostic du scintillement avec un variateur</a>.</li>
</ul>
<div class="gp1-callout"><strong>Bon réflexe :</strong> une ampoule connectée doit rester alimentée. Si quelqu’un coupe l’interrupteur, elle devient injoignable : prévoyez une télécommande murale ou un module.</div>

<h2 id="domotique">Et le reste de la domotique ?</h2>
<p>Cette rubrique s’arrête à la lumière. Pour choisir un protocole en dehors de l’éclairage, découvrir un hub ou créer vos premières automatisations de chauffage et de sécurité, notre site partenaire robot-educatif.info a une <a href="${RE}/domotique/">rubrique domotique complète</a>, avec notamment <a href="${RE}/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/">le comparatif Matter, Thread, Zigbee et Wi-Fi</a>, <a href="${RE}/domotique/premieres-automatisations-domotique/">les premières automatisations</a>, un projet de <a href="${RE}/domotique/raspberry-pi-detecteur-presence-pir-eclairage/">détecteur de présence sur Raspberry Pi</a> et notre <a href="${RE}/domotique/test-homey-pro-deballage-installation/">test du Homey Pro</a> en cours.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Qu’est-ce que l’éclairage connecté ?',
        aHtml: 'Un éclairage que l’on pilote depuis un téléphone, un assistant vocal ou des scénarios automatiques, grâce à des ampoules connectées ou à des modules installés derrière les interrupteurs.',
      },
      {
        q: 'Faut-il un hub pour l’éclairage connecté ?',
        aHtml: 'Pas forcément : les ampoules et modules Wi-Fi ou Matter fonctionnent sans passerelle. Un hub Zigbee ou multiprotocole devient utile quand les appareils se multiplient ou pour réunir plusieurs marques dans des scénarios.',
      },
      {
        q: 'Peut-on connecter son éclairage sans changer d’ampoules ?',
        aHtml: 'Oui, avec un module encastré derrière l’interrupteur. Pour faire varier la lumière, les ampoules LED doivent être dimmables et le module doit être un variateur.',
      },
      {
        q: 'L’éclairage connecté fonctionne-t-il sans fil neutre ?',
        aHtml: 'Oui, avec des modules conçus pour deux fils, à condition de respecter leur puissance minimale de LED. Notre <a href="/guides/compatibilite-interrupteur-connecte-sans-neutre/">guide sans neutre</a> détaille les cas.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Ampoule connectée Wi-Fi ou Zigbee', href: '/articles/ampoule-connectee-wifi-ou-zigbee/', image: '/pins/economies.png', text: 'Le bon protocole selon votre logement.' },
      { title: 'Meilleure ampoule connectée', href: '/meilleur/meilleure-ampoule-connectee/', image: '/pins/2700-4000.png', text: 'Notre sélection d’ampoules connectées.' },
      { title: 'Détecteurs de mouvement', href: '/guides/detecteurs-de-mouvement/', image: '/pins/detecteur.png', text: 'Allumer automatiquement couloir et entrée.' },
    ],
    ui: UI_FR,
  },
};
