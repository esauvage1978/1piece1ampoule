import type { RubriquePage } from './common';
import { RE, UI_FR, illu, produit } from './common';

const PATH = '/eclairage-connecte/scenarios-eclairage-homey-pro/';

export const SCENARIOS_HOMEY: RubriquePage = {
  rubrique: 'eclairage-connecte',
  path: PATH,
  slug: 'scenarios-eclairage-homey-pro',
  short: 'Scénarios d’éclairage avec Homey Pro',
  title: 'Scénarios d’éclairage avec Homey Pro : 6 Flows lumière à créer',
  description:
    'Allumage au passage la nuit, coucher du soleil, ambiance soirée, extinction générale : 6 scénarios d’éclairage à créer dans Homey Pro, et le matériel.',
  brands: ['Homey', 'Aqara', 'Philips Hue', 'SONOFF'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Éclairage connecté', href: '/eclairage-connecte/' },
      { label: 'Scénarios d’éclairage avec Homey Pro' },
    ],
    kicker: 'Éclairage connecté · scénarios lumière',
    h1: 'Scénarios d’éclairage avec Homey Pro : 6 Flows lumière à créer chez vous',
    lede:
      'Un hub domotique ne sert pas qu’à allumer une lampe depuis le téléphone. Son intérêt pour l’éclairage, ce sont les scénarios : la lumière qui s’allume doucement quand vous traversez le couloir la nuit, les lampes du salon qui prennent le relais au coucher du soleil, tout qui s’éteint d’un geste en partant. Athom nous a envoyé un Homey Pro pour un test au long cours ; en attendant nos résultats, voici comment construire six scénarios d’éclairage avec ses Flows, le matériel nécessaire et les pièges classiques.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'scenarios-homey',
      'Entrée d’appartement de nuit, une suspension allumée en lumière douce au-dessus d’une console.',
      'Le scénario le plus apprécié : une lumière douce qui s’allume seule quand on rentre le soir.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Dans Homey Pro, un scénario d’éclairage est un <strong>Flow</strong> en trois parties : <strong>Quand</strong> (un déclencheur : mouvement, heure, coucher du soleil, bouton), <strong>Et</strong> (des conditions : il fait nuit, quelqu’un est présent) et <strong>Alors</strong> (les actions : allumer à 20 %, régler la température de couleur, éteindre après 2 minutes). Commencez par un seul scénario utile, l’allumage au passage la nuit, avec un <strong>détecteur de mouvement</strong> et une <strong>ampoule ou un module variable</strong>. Le reste se construit ensuite.',
      ctaLabel: 'Voir le matériel pour vos scénarios',
    },
    pointsTitle: 'Les 4 points à vérifier avant de créer vos scénarios',
    pointsIntro: 'Un scénario ne vaut que par la fiabilité du matériel qui l’exécute.',
    points: [
      {
        icon: 'logo',
        title: 'Le protocole de chaque appareil',
        text: 'Homey Pro gère Zigbee, Z-Wave, Wi-Fi, Matter, Thread, Bluetooth, infrarouge et 433 MHz. Le Homey Pro mini se limite à Zigbee, Matter et Thread sans le Homey Bridge. Vérifiez le protocole de vos ampoules avant de choisir le modèle.',
      },
      {
        icon: 'need',
        title: 'L’application Homey de la marque',
        text: 'Chaque marque passe par une application dans la bibliothèque Homey (officielle ou communautaire). Avant d’acheter un détecteur ou un module, vérifiez qu’il y figure.',
      },
      {
        icon: 'bolt',
        title: 'L’interrupteur mural',
        text: 'Une ampoule connectée doit rester alimentée : si quelqu’un coupe l’interrupteur, le scénario échoue. Remplacez l’interrupteur par une télécommande ou un module adapté.',
      },
      {
        icon: 'dimmer',
        title: 'La variation de lumière',
        text: 'Les plus beaux scénarios jouent sur l’intensité : 10 % la nuit, 100 % le jour. Il faut donc des ampoules connectées variables ou un variateur connecté compatible avec vos LED.',
      },
    ],
    productsTitle: 'Le matériel pour vos scénarios d’éclairage',
    productsIntro:
      'Les deux Homey Pro, un détecteur de mouvement, une ampoule à blanc réglable et un module pour garder l’interrupteur existant. Les caractéristiques sont reprises des fiches Amazon.fr. Le Homey Pro est en cours de test chez nous : nous ne publions aucun résultat avant la fin de ce test.',
    products: [
      produit({
        id: 'homey-pro-2026',
        'asin': 'B0G1ZJHG9Y',
        name: 'Homey Pro (2026), hub domotique local',
        kicker: 'Homey · hub multiprotocole',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Hub domotique Homey Pro, dôme blanc avec anneau lumineux',
        type: 'Hub domotique',
        specs: 'Wi-Fi, Zigbee, Z-Wave Plus, infrarouge, 433 MHz, BLE, Matter, Thread, traitement local, Flows',
        use: 'Centraliser l’éclairage de toutes les marques',
        forWho: 'Un logement qui mélange plusieurs marques d’ampoules, de modules et de détecteurs, et qui veut des scénarios exécutés localement.',
        strengths: 'Huit technologies radio dans un seul boîtier selon la fiche, et des Flows créés depuis l’application mobile ou, en version avancée, depuis l’application web.',
        toKnow: 'Il fonctionne en Wi-Fi ; l’adaptateur Ethernet est vendu séparément. Son intérêt se mesure au nombre d’appareils : pour trois ampoules d’une seule marque, l’application de la marque suffit.',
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
        use: 'Éclairage Zigbee et Matter, budget réduit',
        forWho: 'Une installation d’éclairage en Zigbee ou en Matter (ampoules, modules, détecteurs), sans appareils Z-Wave ni infrarouge.',
        strengths: 'Mêmes Flows que le Homey Pro, sans abonnement selon la fiche, avec un port Ethernet.',
        toKnow: 'Pour Z-Wave, Bluetooth, 433 MHz et infrarouge, il faut ajouter le Homey Bridge, vendu séparément.',
      }),
      produit({
        id: 'aqara-p1',
        'asin': 'B0B9XZ1D51',
        name: 'Aqara détecteur de mouvement P1, Zigbee 3.0',
        kicker: 'Aqara · détecteur de mouvement',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Détecteur de mouvement Aqara P1 blanc sur son pied orientable',
        type: 'Détecteur de mouvement',
        specs: 'Zigbee 3.0, pile annoncée pour 5 ans, délai réglable de 1 à 200 s, 170° à 4 m ou 150° à 7 m',
        use: 'Déclencher l’allumage au passage',
        forWho: 'Le couloir, l’entrée ou l’escalier : là où l’allumage automatique rend le plus service.',
        strengths: 'Délai de détection réglable, trois niveaux de sensibilité et pied orientable : on évite les déclenchements intempestifs.',
        toKnow: 'La fiche Amazon indique un hub Aqara. Avec Homey, vérifiez dans la bibliothèque d’applications Homey que le P1 est pris en charge avant d’acheter.',
      }),
      produit({
        id: 'philips-hue-white-ambiance',
        'asin': 'B0FJ8VXHRX',
        name: 'Philips Hue White Ambiance E27, 1100 lm',
        kicker: 'Philips Hue · ampoule à blanc réglable',
        imageWidth: 356,
        imageHeight: 500,
        imageAlt: 'Ampoule connectée Philips Hue White Ambiance E27 avec sa boîte',
        type: 'Ampoule connectée',
        specs: 'E27, 1100 lm, blanc réglable, Bluetooth et Zigbee',
        use: 'Scénarios qui changent l’intensité et la température',
        forWho: 'Les pièces de vie, où un scénario fait passer d’une lumière neutre en journée à une lumière chaude et douce le soir.',
        strengths: 'Variation et température réglables, marque largement prise en charge par les hubs domotiques.',
        toKnow: 'Elle doit rester alimentée : jamais derrière un variateur classique, et un interrupteur coupé désactive le scénario.',
      }),
      produit({
        id: 'sonoff-zbminil2',
        'asin': 'B0C5371TQL',
        name: 'SONOFF ZBMINIL2, module interrupteur Zigbee sans neutre',
        kicker: 'SONOFF · module encastrable sans neutre',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Module interrupteur Zigbee SONOFF ZBMINIL2',
        type: 'Module connecté sans neutre',
        specs: 'Zigbee 3.0, sans fil neutre, à partir de 3 W de charge, passerelle requise',
        use: 'Garder l’interrupteur mural existant',
        forWho: 'Une boîte d’interrupteur sans fil neutre, fréquente dans les logements anciens, avec des ampoules classiques.',
        strengths: 'Se glisse derrière l’interrupteur existant : le scénario pilote le module et l’interrupteur mural continue de fonctionner.',
        toKnow: 'Il commute (marche/arrêt) mais ne fait pas varier. Installation hors tension, au tableau électrique. Vérifiez sa prise en charge par Homey.',
      }),
    ],
    compareTitle: 'Comparer le matériel et les prix',
    compareIntro:
      'Le matériel avec le dernier prix relevé sur Amazon.fr. Le prix affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'flow', label: 'Comment fonctionne un Flow d’éclairage' },
      { id: 'scenarios', label: '6 scénarios d’éclairage à créer' },
      { id: 'pieges', label: 'Les pièges à éviter' },
      { id: 'materiel', label: 'Ampoules connectées ou modules ?' },
      { id: 'test', label: 'Notre test du Homey Pro' },
    ],
    proseHtml: `
<h2 id="flow">Comment fonctionne un Flow d’éclairage</h2>
<p>Homey organise l’automatisation en <strong>Flows</strong>. Un Flow se lit comme une phrase : <em>quand</em> quelque chose se produit, <em>et</em> si certaines conditions sont remplies, <em>alors</em> Homey exécute des actions. Pour l’éclairage, les déclencheurs utiles sont un mouvement détecté, une porte qui s’ouvre, une heure, le coucher du soleil ou l’appui sur un bouton. Les conditions évitent les allumages inutiles : il fait nuit, la lumière du jour est faible, la maison n’est pas en mode absence. Les actions règlent l’intensité, la température de couleur ou la couleur, puis éteignent après un délai.</p>
<p>Les Flows simples se créent dans l’application mobile ; les Flows avancés, avec plusieurs branches et des conditions combinées, se dessinent dans l’application web Homey. Pour vos premières automatisations au-delà de la lumière, robot-educatif.info propose un guide des <a href="${RE}/domotique/premieres-automatisations-domotique/">premières automatisations domotiques</a>.</p>

<h2 id="scenarios">6 scénarios d’éclairage à créer</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Scénario</th><th>Quand</th><th>Et</th><th>Alors</th></tr></thead>
<tbody>
<tr><td>Veilleuse de nuit</td><td>Mouvement dans le couloir</td><td>Entre 23 h et 6 h</td><td>Allumer à 10 % en blanc chaud, éteindre après 2 min sans mouvement</td></tr>
<tr><td>Retour à la maison</td><td>Porte d’entrée ouverte</td><td>Il fait nuit</td><td>Allumer l’entrée à 60 % et une lampe du salon</td></tr>
<tr><td>Coucher du soleil</td><td>30 min avant le coucher du soleil</td><td>Quelqu’un est à la maison</td><td>Allumer les lampes du salon à 40 % en 2700 K</td></tr>
<tr><td>Soirée film</td><td>Appui sur un bouton</td><td>Aucune</td><td>Plafonnier éteint, lampe d’appoint à 15 %, ruban derrière la TV à 30 %</td></tr>
<tr><td>Réveil progressif</td><td>Heure du réveil moins 20 min</td><td>Jour de semaine</td><td>Monter la chambre de 1 % à 70 % en passant du chaud au neutre</td></tr>
<tr><td>Tout éteindre</td><td>Appui long sur le bouton de l’entrée</td><td>Aucune</td><td>Éteindre toutes les lumières de la maison</td></tr>
</tbody>
</table>
</div>
<p><strong>La veilleuse de nuit</strong> est le scénario le plus apprécié au quotidien : une lumière faible et chaude qui ne réveille personne. Elle demande un détecteur fiable et une lampe capable de descendre bas, ce qui n’est pas le cas de toutes les LED derrière un variateur. Notre guide des <a href="/guides/detecteurs-de-mouvement/">détecteurs de mouvement</a> aide à choisir l’emplacement et la portée.</p>
<p><strong>Le coucher du soleil</strong> remplace avantageusement un horaire fixe, qui serait trop tôt en été et trop tard en hiver. <strong>Le réveil progressif</strong> suppose une ampoule à blanc réglable ; la logique des températures de couleur est expliquée dans notre guide <a href="/guides/kelvin-temperature-couleur/">2700 K, 3000 K ou 4000 K</a>.</p>
<div class="gp1-callout"><strong>Bon réflexe :</strong> donnez toujours une sortie manuelle à un scénario. Un bouton ou un interrupteur qui reprend la main évite qu’un détecteur mal réglé ne rallume la chambre en pleine nuit.</div>

<h2 id="pieges">Les pièges à éviter</h2>
<ul>
<li><strong>L’interrupteur coupé</strong> : avec des ampoules connectées, couper le courant les rend injoignables. Remplacez l’interrupteur par une télécommande sans fil, ou placez un module derrière.</li>
<li><strong>Les boucles</strong> : un Flow qui éteint après 2 minutes et un détecteur qui voit la lampe s’éteindre peuvent se relancer mutuellement. Ajoutez une condition de délai.</li>
<li><strong>Le scintillement</strong> : une LED derrière un variateur incompatible scintille à faible intensité, ce qui ruine un scénario de veilleuse. Consultez notre <a href="/guides/matrice-variateur-dimmer-ampoule-led-gu10-e27/">matrice de compatibilité variateur et LED</a>.</li>
<li><strong>Trop de protocoles</strong> : mélanger Wi-Fi, Zigbee et Bluetooth fonctionne, mais multiplie les sources de panne. Le comparatif <a href="/guides/matrice-matter-thread-philips-hue-aqara-govee/">Matter, Thread, Hue, Aqara, Govee</a> aide à rester cohérent.</li>
<li><strong>Le détecteur mal placé</strong> : face à une fenêtre ou à un radiateur, il déclenche pour rien. En haut d’un escalier, il détecte trop tard.</li>
</ul>

<h2 id="materiel">Ampoules connectées ou modules ?</h2>
<p>Deux approches coexistent. Les <strong>ampoules connectées</strong> apportent la variation et la couleur sans toucher à l’électricité, mais imposent de laisser l’interrupteur allumé. Les <strong>modules encastrés</strong> derrière l’interrupteur gardent les ampoules classiques et le geste habituel, mais demandent une intervention au tableau électrique et, sans fil neutre, un modèle adapté. Le choix est détaillé dans notre guide <a href="/articles/ampoule-connectee-wifi-ou-zigbee/">ampoule connectée Wi-Fi ou Zigbee</a> et, pour les logements anciens, dans notre tutoriel <a href="/tutoriels/interrupteur-connecte-sans-neutre/">interrupteur connecté sans neutre</a>. Pour faire varier la lumière depuis un scénario avec des ampoules classiques, voyez notre guide du <a href="/eclairage-connecte/variateur-connecte-led/">variateur connecté pour LED</a>.</p>
<p>Pour comparer Zigbee, Thread, Matter et Wi-Fi en dehors de l’éclairage, robot-educatif.info détaille <a href="${RE}/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/">les différences entre protocoles domotiques</a>.</p>

<h2 id="test">Notre test du Homey Pro</h2>
<p>Athom nous a envoyé gratuitement un Homey Pro. Le test a commencé en novembre 2026 sur robot-educatif.info, avec une première partie consacrée au <a href="${RE}/domotique/test-homey-pro-deballage-installation/">déballage et à l’installation</a>. Côté éclairage, nos conclusions viendront à la fin de ce test, sur une installation électrique monophasée classique : nous ne publierons pas de mesure ni d’avis avant de les avoir. Pour tout ce qui dépasse l’éclairage (chauffage, sécurité, énergie), la rubrique <a href="${RE}/domotique/">domotique de robot-educatif.info</a> prend le relais.</p>
<p>Retrouvez nos autres guides dans le hub <a href="/eclairage-connecte/">éclairage connecté</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Homey Pro peut-il piloter des ampoules Philips Hue ?',
        aHtml: 'Oui : Philips Hue figure parmi les marques prises en charge citées sur la fiche du Homey Pro. Les ampoules peuvent passer par le pont Hue ou être appairées en Zigbee selon l’application utilisée ; vérifiez la méthode recommandée dans la bibliothèque d’applications Homey.',
      },
      {
        q: 'Quelle différence entre Homey Pro et Homey Pro mini pour l’éclairage ?',
        aHtml: 'Le Homey Pro intègre Wi-Fi, Zigbee, Z-Wave, infrarouge, 433 MHz, Bluetooth, Matter et Thread. Le Homey Pro mini gère Zigbee, Matter et Thread, et nécessite le Homey Bridge pour les autres. Pour un éclairage en Zigbee ou en Matter, le mini suffit.',
      },
      {
        q: 'Un scénario fonctionne-t-il sans Internet ?',
        aHtml: 'Homey met en avant un traitement local : les Flows qui n’utilisent que des appareils locaux (Zigbee, Z-Wave, Matter) continuent de s’exécuter. Les appareils qui passent par un service cloud de leur marque dépendent d’Internet.',
      },
      {
        q: 'Faut-il un détecteur de mouvement pour un scénario d’éclairage ?',
        aHtml: 'Pas forcément : un scénario peut partir d’une heure, du coucher du soleil ou d’un bouton. Le détecteur est indispensable pour l’allumage au passage, le scénario le plus utile dans un couloir ou une entrée.',
      },
      {
        q: 'Peut-on garder les interrupteurs muraux ?',
        aHtml: 'Oui, avec des modules encastrés derrière l’interrupteur ou des télécommandes sans fil qui remplacent l’interrupteur. Avec de simples ampoules connectées, l’interrupteur doit rester allumé.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Variateur connecté pour LED : le guide', href: '/eclairage-connecte/variateur-connecte-led/', image: '/images/illustrations/variateur-connecte-720.webp', text: 'Faire varier des LED classiques depuis un scénario.' },
      { title: 'Détecteurs de mouvement : le guide', href: '/guides/detecteurs-de-mouvement/', image: '/pins/detecteur.png', text: 'Choisir et placer un détecteur pour l’allumage automatique.' },
      { title: 'Éclairage connecté : tous nos guides', href: '/eclairage-connecte/', image: '/images/illustrations/eclairage-connecte-hub-720.webp', text: 'Scénarios, variateurs, compatibilité des ampoules.' },
    ],
    ui: UI_FR,
  },
};
