import type { RubriquePage } from './common';
import { UI_FR, illu, produit } from './common';

const PATH = '/eclairage-connecte/variateur-connecte-led/';

export const VARIATEUR_CONNECTE: RubriquePage = {
  rubrique: 'eclairage-connecte',
  path: PATH,
  slug: 'variateur-connecte-led',
  short: 'Variateur connecté pour LED',
  title: 'Variateur connecté pour LED : module, interrupteur ou télécommande ?',
  description:
    'Module Shelly ou Zigbee, télécommande Hue, variateur classique : faire varier des LED depuis un téléphone ou un scénario, sans scintillement.',
  brands: ['Shelly', 'MOES', 'Philips Hue', 'Legrand'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Éclairage connecté', href: '/eclairage-connecte/' },
      { label: 'Variateur connecté pour LED' },
    ],
    kicker: 'Guide d’achat · variateur connecté',
    h1: 'Variateur connecté pour LED : module encastré, interrupteur ou télécommande ?',
    lede:
      'Faire varier la lumière depuis le téléphone, un assistant vocal ou un scénario automatique peut se faire de deux façons très différentes : un module variateur caché derrière l’interrupteur, qui pilote des ampoules LED dimmables classiques, ou des ampoules connectées associées à une télécommande murale. Ce guide explique comment choisir selon votre installation (fil neutre, puissance, nombre de lampes), comment éviter le scintillement et compare sept produits vendus sur Amazon.fr.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'variateur-connecte',
      'Boîte d’encastrement ouverte avec un petit module variateur connecté, et une suspension allumée en lumière tamisée à l’arrière-plan.',
      'Un module variateur se glisse dans la boîte d’encastrement, derrière l’interrupteur existant.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Vous avez des <strong>ampoules LED dimmables classiques</strong> et voulez garder l’interrupteur : installez un <strong>module variateur connecté</strong> derrière (Shelly en Wi-Fi ou Matter, modèle Zigbee avec passerelle), en vérifiant la puissance minimale et le fil neutre. Vous partez de zéro ou voulez régler la température de couleur : choisissez des <strong>ampoules connectées</strong> et une <strong>télécommande murale</strong> sans fil. Ne mettez jamais une ampoule connectée derrière un variateur.',
      ctaLabel: 'Voir les 7 produits comparés',
    },
    pointsTitle: 'Les 4 points à vérifier avant d’acheter',
    pointsIntro: 'La plupart des retours de variateurs viennent d’un de ces quatre oublis.',
    points: [
      {
        icon: 'dimmer',
        title: 'Des ampoules réellement dimmables',
        text: 'Une LED non dimmable derrière un variateur scintille, grésille ou s’abîme. Le mot « dimmable » doit figurer sur l’emballage. Notre <a href="/articles/ampoule-dimmable-ou-non/">guide ampoule dimmable ou non</a> explique comment le vérifier.',
      },
      {
        icon: 'bolt',
        title: 'Le fil neutre dans la boîte',
        text: 'Sans neutre, le module se contente des deux fils de l’interrupteur, mais exige une puissance minimale de LED. En dessous, il faut un bypass. Notre <a href="/guides/compatibilite-interrupteur-connecte-sans-neutre/">guide de compatibilité sans neutre</a> aide à vérifier.',
      },
      {
        icon: 'load',
        title: 'La puissance totale des lampes',
        text: 'Additionnez la puissance réelle des LED du circuit. Elle doit rester entre le minimum et le maximum annoncés pour les LED, souvent bien en dessous de la valeur donnée pour l’halogène.',
      },
      {
        icon: 'logo',
        title: 'Le protocole et l’écosystème',
        text: 'Wi-Fi ou Matter : pas de passerelle, mais un appareil de plus sur la box. Zigbee : une passerelle (ou un hub comme Homey) mais une meilleure tenue quand les appareils se multiplient.',
      },
    ],
    productsTitle: 'Les 7 produits comparés',
    productsIntro:
      'Trois modules variateurs encastrables, deux télécommandes Philips Hue, une ampoule Hue à blanc réglable et un variateur classique de référence. Les caractéristiques sont celles des fiches Amazon.fr ; nous ne les avons pas encore testés.',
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
        use: 'Garder l’interrupteur, tous écosystèmes',
        forWho: 'Ceux qui veulent un module récent compatible Matter, utilisable sans passerelle en Wi-Fi ou intégré à un hub Zigbee.',
        strengths: 'Plusieurs protocoles dans un seul module, luminosité minimale et maximale réglables pour supprimer le scintillement en bas de course.',
        toKnow: 'Sans neutre et sous 20 W de LED, la fiche indique qu’un bypass est nécessaire. Installation hors tension, au tableau électrique.',
      }),
      produit({
        id: 'shelly-dimmer-2-lot',
        'asin': 'B09RMQZ5ZY',
        name: 'Shelly Dimmer 2 Wi-Fi, lot de 2',
        kicker: 'Shelly · module variateur Wi-Fi sans neutre',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Deux modules variateurs Shelly Dimmer 2',
        type: 'Module variateur encastrable',
        specs: 'Wi-Fi, sans neutre, LED dimmables de 10 à 200 W, mesure de consommation, lot de 2',
        use: 'Deux pièces à équiper en Wi-Fi',
        forWho: 'Un logement sans fil neutre dans les boîtes, avec deux circuits à faire varier, piloté par l’application Shelly ou un hub domotique.',
        strengths: 'Fonctionne sans neutre, mesure la consommation, pas de passerelle à acheter. Le lot de deux réduit le coût par pièce.',
        toKnow: 'Génération précédente : pas de Matter ni de Zigbee. Respectez la puissance minimale de LED indiquée sur la fiche.',
      }),
      produit({
        id: 'moes-zigbee-dimmer',
        'asin': 'B0CJ4H9M8Y',
        name: 'MOES mini module variateur LED ZigBee, 2 voies',
        kicker: 'MOES · module variateur Zigbee',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Mini module variateur Zigbee MOES pour boîte d’encastrement',
        type: 'Module variateur Zigbee',
        specs: 'Zigbee, 2 voies, variation de 1 à 100 %, 40 × 40 × 18 mm, passerelle Zigbee requise',
        use: 'Deux circuits dans une même boîte, en Zigbee',
        forWho: 'Une installation déjà équipée d’une passerelle Zigbee, avec un interrupteur double (va-et-vient ou deux lampes) à faire varier.',
        strengths: 'Deux voies dans un module compact de 40 mm, variation de 1 à 100 % annoncée.',
        toKnow: 'La fiche demande une passerelle Zigbee Moes. Vérifiez le câblage requis (présence du neutre) et la compatibilité avec votre hub avant d’acheter.',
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
        use: 'Remplacer un interrupteur par une molette',
        forWho: 'Une installation Philips Hue où l’on veut un geste mural naturel : tourner pour varier, appuyer pour changer de scène.',
        strengths: 'La molette rend la variation intuitive, et chaque bouton peut rappeler une scène différente.',
        toKnow: 'Elle commande des ampoules Hue, pas des ampoules classiques. Vérifiez sur la fiche les fonctions disponibles avec ou sans pont Hue.',
      }),
      produit({
        id: 'hue-dimmer-switch-lot',
        'asin': 'B0CSK65CX1',
        name: 'Philips Hue télécommande variateur (dimmer switch), lot de 2',
        kicker: 'Philips Hue · télécommande variateur',
        imageWidth: 500,
        imageHeight: 291,
        imageAlt: 'Deux télécommandes variateur Philips Hue blanches',
        type: 'Télécommande sans fil',
        specs: 'Sans fil, jusqu’à 10 ampoules, portée 12 m, lot de 2',
        use: 'Variateur mural pour ampoules Hue, petit budget',
        forWho: 'Ceux qui ont quelques ampoules Hue et veulent un interrupteur variateur mural, sans câblage.',
        strengths: 'Se pose avec un adhésif ou se détache comme une télécommande. Commande jusqu’à 10 ampoules selon la fiche.',
        toKnow: 'Les ampoules doivent rester alimentées : condamnez ou contournez l’ancien interrupteur.',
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
        use: 'Varier intensité et température sans câblage',
        forWho: 'Une location ou un logement où l’on ne veut pas toucher à l’électricité, avec une télécommande Hue.',
        strengths: 'Variation et température de couleur intégrées à l’ampoule : aucun module à installer.',
        toKnow: 'Jamais derrière un variateur classique ou un module variateur : l’ampoule se règle elle-même.',
      }),
      produit({
        id: 'legrand-dooxie-variateur',
        'asin': 'B07MRBVNWM',
        name: 'Legrand dooxie variateur toutes lampes, 2 fils, avec plaque',
        kicker: 'Legrand · variateur classique (non connecté)',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Variateur Legrand dooxie à bouton rotatif avec plaque blanche',
        type: 'Variateur mural classique',
        specs: 'Sans neutre, 2 fils, compatible LED',
        use: 'Référence non connectée, sans application',
        forWho: 'Ceux qui veulent simplement faire varier des LED dimmables à la main, sans application ni scénario.',
        strengths: 'Aucune configuration, aucun réseau : un bouton et c’est tout. Installation sur deux fils.',
        toKnow: 'Non connecté : aucun pilotage à distance ni scénario. Nous le citons comme point de comparaison.',
      }),
    ],
    compareTitle: 'Comparer les variateurs et les prix',
    compareIntro:
      'Les sept produits avec le dernier prix relevé sur Amazon.fr. Comptez un module par circuit d’éclairage, ou une télécommande par point de commande.',
    proseToc: [
      { id: 'deux-approches', label: 'Module variateur ou ampoules connectées ?' },
      { id: 'neutre', label: 'Avec ou sans neutre : ce qui change' },
      { id: 'scintillement', label: 'Éviter le scintillement' },
      { id: 'installation', label: 'Installer un module derrière l’interrupteur' },
      { id: 'scenarios', label: 'Utiliser le variateur dans des scénarios' },
    ],
    proseHtml: `
<h2 id="deux-approches">Module variateur ou ampoules connectées ?</h2>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Critère</th><th>Module variateur encastré</th><th>Ampoules connectées + télécommande</th></tr></thead>
<tbody>
<tr><td>Ampoules</td><td>LED dimmables classiques</td><td>Ampoules connectées</td></tr>
<tr><td>Interrupteur mural</td><td>Conservé</td><td>Remplacé par une télécommande</td></tr>
<tr><td>Installation</td><td>Électrique, au tableau coupé</td><td>Aucune</td></tr>
<tr><td>Température de couleur</td><td>Non (fixée par l’ampoule)</td><td>Oui, selon l’ampoule</td></tr>
<tr><td>Coût pour un lustre à 5 ampoules</td><td>Un seul module</td><td>Cinq ampoules connectées</td></tr>
<tr><td>Location</td><td>Peu adapté</td><td>Idéal</td></tr>
</tbody>
</table>
</div>
<p>Le module devient vite plus économique quand un même circuit alimente plusieurs points lumineux (lustre, spots encastrés). Les ampoules connectées l’emportent quand on veut changer la température de couleur ou quand on ne peut pas toucher à l’installation. La différence entre Wi-Fi et Zigbee pour les ampoules est détaillée dans notre article <a href="/articles/ampoule-connectee-wifi-ou-zigbee/">ampoule connectée Wi-Fi ou Zigbee</a>.</p>
<div class="gp1-callout"><strong>Règle absolue :</strong> une ampoule connectée se règle elle-même. Derrière un variateur ou un module variateur, elle risque de scintiller, de se déconnecter ou de s’abîmer.</div>

<h2 id="neutre">Avec ou sans neutre : ce qui change</h2>
<p>Dans beaucoup de logements anciens, la boîte de l’interrupteur ne contient que deux fils : la phase et le retour vers la lampe. Un module « sans neutre » s’alimente alors en laissant passer un très faible courant à travers les ampoules, même éteintes. Avec des LED de faible puissance, ce courant peut les faire luire ou clignoter. D’où la <strong>puissance minimale</strong> indiquée par chaque fabricant, et le <strong>bypass</strong>, un petit composant posé en parallèle de la lampe qui absorbe ce courant.</p>
<p>Avec un neutre disponible, le module s’alimente directement et accepte des charges plus faibles. Pour savoir ce que contient votre boîte, et quels modules conviennent, consultez notre <a href="/guides/configurateur-kit-eclairage-connecte-sans-neutre/">configurateur de kit sans neutre</a>.</p>

<h2 id="scintillement">Éviter le scintillement</h2>
<ul>
<li><strong>Réglez la luminosité minimale.</strong> La plupart des modules connectés permettent de fixer un plancher : en dessous, certaines LED scintillent ou s’éteignent. Montez-le jusqu’à disparition du défaut.</li>
<li><strong>Vérifiez le mode de coupure.</strong> Les variateurs coupent l’onde en début ou en fin de phase. Les LED préfèrent généralement la coupure en fin de phase ; certains modules permettent de choisir le mode dans l’application.</li>
<li><strong>Restez dans la plage de puissance.</strong> Trop peu de watts sans neutre, ou trop de lampes sur un même module, provoquent des défauts.</li>
<li><strong>Homogénéisez les ampoules.</strong> Mélanger des marques ou des modèles sur un même circuit donne des comportements différents en bas de course.</li>
</ul>
<p>Pour un diagnostic pas à pas, voyez notre <a href="/guides/diagnostic-flicker-gu10-variateur-led/">diagnostic du scintillement GU10 et variateur</a> et la <a href="/guides/matrice-variateur-dimmer-ampoule-led-gu10-e27/">matrice de compatibilité variateur et LED</a>. Le guide <a href="/guides/ampoules-dimmables-variateur/">ampoules dimmables et variateur</a> rappelle les bases.</p>

<h2 id="installation">Installer un module derrière l’interrupteur</h2>
<ol>
<li><strong>Coupez le circuit au tableau électrique</strong> et vérifiez l’absence de tension avec un testeur.</li>
<li><strong>Repérez les fils</strong> : phase, retour lampe, éventuellement neutre. Prenez une photo du câblage d’origine.</li>
<li><strong>Raccordez le module</strong> selon le schéma du fabricant, l’interrupteur existant branché sur l’entrée prévue.</li>
<li><strong>Logez le module</strong> au fond de la boîte d’encastrement : une boîte profonde facilite le travail.</li>
<li><strong>Remettez le courant</strong>, ajoutez le module dans l’application ou le hub, puis réglez les luminosités minimale et maximale.</li>
</ol>
<p>Si vous avez un doute sur votre installation, faites appel à un électricien. Pour l’appairage d’un module Zigbee, notre tutoriel <a href="/tutoriels/appairer-module-zigbee-sans-neutre-sonoff-aqara/">appairer un module Zigbee sans neutre</a> détaille les étapes.</p>

<h2 id="scenarios">Utiliser le variateur dans des scénarios</h2>
<p>Une fois connecté, le variateur devient une brique de vos scénarios : allumage à 10 % la nuit au passage, montée progressive le matin, baisse automatique le soir. Notre guide des <a href="/eclairage-connecte/scenarios-eclairage-homey-pro/">scénarios d’éclairage avec Homey Pro</a> en propose six, applicables à la plupart des hubs. Retrouvez tous nos guides dans le hub <a href="/eclairage-connecte/">éclairage connecté</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Peut-on mettre une ampoule connectée derrière un variateur ?',
        aHtml: 'Non. Une ampoule connectée gère elle-même son intensité et doit recevoir une tension pleine et stable. Derrière un variateur, elle scintille ou se déconnecte. Utilisez une télécommande compatible à la place.',
      },
      {
        q: 'Un variateur connecté fonctionne-t-il sans fil neutre ?',
        aHtml: 'Oui, certains modules sont conçus pour fonctionner sur deux fils, comme le Shelly Dimmer 2 ou le Shelly Dimmer Gen4. Ils demandent une puissance minimale de LED ; en dessous, un bypass est nécessaire.',
      },
      {
        q: 'Pourquoi mes LED scintillent-elles à faible intensité ?',
        aHtml: 'Souvent parce que la luminosité minimale du variateur est trop basse pour ces ampoules, ou que le mode de coupure ne leur convient pas. Remontez le plancher de luminosité dans l’application, et vérifiez que les ampoules sont bien dimmables.',
      },
      {
        q: 'Wi-Fi, Zigbee ou Matter pour un variateur ?',
        aHtml: 'Le Wi-Fi évite la passerelle, pratique pour un ou deux modules. Le Zigbee demande une passerelle mais tient mieux quand les appareils se multiplient. Matter facilite l’intégration avec Apple, Google, Amazon ou un hub comme Homey.',
      },
      {
        q: 'Faut-il un électricien pour installer un module variateur ?',
        aHtml: 'L’installation se fait dans la boîte d’encastrement, circuit coupé au tableau. Si vous n’êtes pas à l’aise avec le câblage, confiez-la à un électricien.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Scénarios d’éclairage avec Homey Pro', href: '/eclairage-connecte/scenarios-eclairage-homey-pro/', image: '/images/illustrations/scenarios-homey-720.webp', text: '6 Flows lumière à créer, du couloir au réveil progressif.' },
      { title: 'Ampoule dimmable ou non ?', href: '/articles/ampoule-dimmable-ou-non/', image: '/pins/dimmable.png', text: 'Reconnaître une ampoule compatible avec un variateur.' },
      { title: 'Interrupteur connecté sans neutre', href: '/tutoriels/interrupteur-connecte-sans-neutre/', image: '/pins/led-clignote.png', text: 'Le tutoriel pour les boîtes à deux fils.' },
    ],
    ui: UI_FR,
  },
};
