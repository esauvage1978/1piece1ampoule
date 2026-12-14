import type { RubriquePage } from './common';
import { UI_FR, WB, illu, produit } from './common';

const PATH = '/eclairage-van-amenage/cablage-consommation-eclairage-12v/';

export const CABLAGE_12V_VAN: RubriquePage = {
  rubrique: 'eclairage-van',
  path: PATH,
  slug: 'cablage-consommation-eclairage-12v',
  short: 'Câblage et consommation 12 V',
  title: 'Câblage de l’éclairage 12 V d’un van : fusibles, câbles, variateur',
  description:
    'Calculer la consommation de l’éclairage LED, protéger chaque circuit par un fusible, choisir la section de câble et poser un variateur 12 V sur batterie auxiliaire.',
  brands: ['Dpofirs', 'JIXLOUR', 'Veruydita'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Éclairage des vans aménagés', href: '/eclairage-van-amenage/' },
      { label: 'Câblage et consommation 12 V' },
    ],
    kicker: 'Guide pratique · électricité du van',
    h1: 'Câblage et consommation de l’éclairage 12 V sur batterie auxiliaire',
    lede:
      'Une installation 12 V paraît anodine parce que la tension est basse. Pourtant, une batterie auxiliaire peut débiter une intensité très élevée en cas de court-circuit, et c’est l’échauffement du câble qui provoque les incendies. Ce guide reste volontairement prudent : il explique comment estimer la consommation de l’éclairage, où placer les fusibles, comment raisonner sur la section des câbles et où poser un variateur, sans chiffres qui ne viennent pas d’une fiche ou d’une notice.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'cablage-12v-van',
      'Coffre technique de fourgon avec une batterie auxiliaire, une boîte à fusibles à couvercle transparent et des câbles rouge et noir rangés.',
      'Batterie, fusibles, répartition : un coffre technique rangé se contrôle et se dépanne facilement.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Additionnez les <strong>puissances en watts</strong> de vos luminaires et divisez par 12 pour obtenir l’intensité. Placez un <strong>fusible au plus près de la batterie</strong>, puis <strong>un fusible par circuit</strong> dans une boîte à fusibles. Choisissez la <strong>section de câble</strong> d’après l’intensité et la longueur aller-retour, avec le tableau du fabricant du câble, et un calibre de fusible qui protège ce câble. Le <strong>variateur</strong> se place après le fusible, avant les LED. En cas de doute, faites contrôler l’installation par un professionnel.',
      ctaLabel: 'Voir le matériel de protection',
    },
    pointsTitle: 'Les 4 règles de base',
    pointsIntro: 'Elles valent pour l’éclairage comme pour le reste du circuit 12 V.',
    points: [
      {
        icon: 'bolt',
        title: 'Le fusible protège le câble',
        text: 'Son calibre se choisit pour que le câble ne chauffe jamais dangereusement, pas d’après l’appareil. Un fusible trop fort ne protège plus rien.',
      },
      {
        icon: 'need',
        title: 'Au plus près de la source',
        text: 'Le fusible principal se place le plus près possible de la borne + de la batterie : tout le câble en aval est alors protégé.',
      },
      {
        icon: 'load',
        title: 'Section : intensité et longueur',
        text: 'Plus l’intensité et la longueur aller-retour sont grandes, plus la section doit l’être, pour l’échauffement et la chute de tension. Le fabricant du câble donne les valeurs.',
      },
      {
        icon: 'dimmer',
        title: 'Un circuit, un fusible',
        text: 'Séparer l’éclairage du reste (pompe, frigo, prises USB) évite qu’un défaut coupe tout, et facilite le dépannage.',
      },
    ],
    productsTitle: 'Le matériel de protection et de commande',
    productsIntro:
      'Deux boîtes à fusibles et un variateur PWM, vendus sur Amazon.fr. Les caractéristiques sont reprises des fiches produits (contrôle du 05/12/2026) ; ce sont des exemples de matériel, pas une installation que nous avons testée.',
    products: [
      produit({
        id: 'jixlour-bloc-fusibles-6',
        'asin': 'B0H1X5YY4R',
        name: 'JIXLOUR bloc de 6 fusibles DC 12 à 32 V',
        kicker: 'JIXLOUR · boîte à fusibles 6 voies',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Bloc de six porte-fusibles JIXLOUR avec couvercle transparent et fusibles à lame',
        type: 'Boîte à fusibles 6 voies',
        specs: '12 à 32 V DC, 6 voies, fusibles à lame ATC/ATO 5, 10, 15, 25, 30 et 35 A fournis, cuivre étamé, couvercle transparent',
        use: 'Répartir et protéger les circuits du van',
        forWho: 'Ceux qui veulent un circuit par usage : éclairage avant, éclairage arrière, liseuses, USB, pompe…',
        strengths: 'Six voies, couvercle transparent contre la poussière et l’humidité, cuivre étamé résistant à la corrosion, extracteur et vis fournis.',
        toKnow: 'Les fusibles livrés ont des calibres variés : ne les montez pas au hasard. Chaque calibre se choisit d’après le câble du circuit.',
      }),
      produit({
        id: 'dpofirs-boite-fusibles-relais-4',
        'asin': 'B0C1P3YCVD',
        name: 'Dpofirs boîte à fusibles et relais 4 voies 12 V',
        kicker: 'Dpofirs · fusibles avec témoins LED',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Boîte à fusibles et relais Dpofirs 4 voies avec câbles',
        type: 'Boîte à fusibles et relais',
        specs: '12 V, 20 A, 4 voies, témoin LED par fusible (bleu en marche, rouge si fusible coupé)',
        use: 'Petit circuit d’éclairage, dépannage rapide',
        forWho: 'Ceux qui veulent repérer d’un coup d’œil le fusible qui a sauté.',
        strengths: 'Témoin lumineux par voie : bleu en fonctionnement normal, rouge quand le fusible est coupé. Boîtier en PC isolant et retardateur de flamme selon la fiche.',
        toKnow: 'Sortie annoncée de 20 A au total : vérifiez que le total de vos circuits reste en dessous.',
      }),
      produit({
        id: 'veruydita-dimmer-pwm-30a',
        'asin': 'B0H2MNC6KY',
        name: 'Veruydita variateur PWM 12/24 V 30 A, lot de 2',
        kicker: 'Veruydita · variateur à molette',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Deux variateurs PWM Veruydita à molette dans un boîtier métallique',
        type: 'Variateur PWM 12/24 V',
        specs: '12/24 V, jusqu’à 30 A, molette, mémoire du réglage, boîtier métal, lot de 2',
        use: 'Faire varier un ruban ou des spots dimmables',
        forWho: 'Ceux qui veulent baisser l’intensité du ruban ou des spots le soir, et économiser la batterie.',
        strengths: 'Réglage continu par molette, mémoire du dernier réglage après extinction, boîtier métallique.',
        toKnow: 'Ne faites varier que des luminaires annoncés « dimmables ». La capacité de 30 A du variateur ne dispense pas d’un fusible adapté au câble.',
      }),
    ],
    compareTitle: 'Comparer le matériel et les prix',
    compareIntro: 'Les trois produits avec le dernier prix relevé automatiquement sur Amazon.fr.',
    proseToc: [
      { id: 'bilan', label: 'Étape 1 : faire le bilan de consommation' },
      { id: 'schema', label: 'Étape 2 : le schéma du circuit' },
      { id: 'fusibles', label: 'Étape 3 : fusibles, où et lesquels' },
      { id: 'sections', label: 'Étape 4 : la section des câbles' },
      { id: 'variateur', label: 'Étape 5 : poser un variateur' },
      { id: 'recharge', label: 'Recharger la batterie : alternateur, solaire, 230 V' },
    ],
    proseHtml: `
<h2 id="bilan">Étape 1 : faire le bilan de consommation</h2>
<p>Notez la puissance en watts de chaque luminaire, telle qu’elle figure sur sa fiche ou sa notice. Pour un appareil sans indication, demandez-la au vendeur ou mesurez-la avec un wattmètre 12 V : ne devinez pas. Deux formules suffisent :</p>
<ul>
<li><strong>Intensité (A) = puissance (W) ÷ tension (V)</strong> : elle sert à choisir les câbles et les fusibles.</li>
<li><strong>Énergie (Wh) = puissance (W) × durée d’allumage (h)</strong> : elle sert à vérifier que la batterie tient.</li>
</ul>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Circuit (puissances des fiches)</th><th>Puissance totale</th><th>Intensité à 12 V</th><th>Énergie pour 3 h</th></tr></thead>
<tbody>
<tr><td>6 spots D-lite de 2 W</td><td>12 W</td><td>1 A</td><td>36 Wh</td></tr>
<tr><td>2 liseuses Dream Lighting de 2 W</td><td>4 W</td><td>0,33 A environ</td><td>12 Wh</td></tr>
<tr><td>Réglette d’auvent D-lite de 12 W</td><td>12 W</td><td>1 A</td><td>36 Wh</td></tr>
<tr><td><strong>Total de l’exemple</strong></td><td><strong>28 W</strong></td><td><strong>2,3 A environ</strong></td><td><strong>84 Wh</strong></td></tr>
</tbody>
</table>
</div>
<p>Pour convertir en ampères-heures, divisez les wattheures par la tension : 84 Wh à 12 V font 7 Ah environ. Le résultat se compare à la capacité utilisable de la batterie, qui dépend de sa technologie : le <a href="${WB}/calculateurs/autonomie-electrique-van/">calculateur d’autonomie électrique de van</a> de wattbalcon.fr fait ce bilan pour l’ensemble des appareils, et le guide <a href="${WB}/van-camping-car/batterie-lithium-12v-100ah-van/">batterie lithium 12 V 100 Ah pour van</a> détaille ce format de batterie, très courant dans les vans.</p>

<h2 id="schema">Étape 2 : le schéma du circuit</h2>
<p>Dans l’ordre, depuis la batterie auxiliaire :</p>
<ol>
<li><strong>Borne + de la batterie</strong>, puis immédiatement le <strong>fusible principal</strong> (ou un disjoncteur DC) et, idéalement, un <strong>coupe-batterie</strong> pour isoler l’installation.</li>
<li><strong>Boîte à fusibles</strong> : un fusible par circuit (éclairage avant, éclairage arrière, liseuses, USB…).</li>
<li><strong>Interrupteur ou variateur</strong> de chaque circuit d’éclairage.</li>
<li><strong>Luminaires</strong>, raccordés en parallèle.</li>
<li><strong>Retour au −</strong> : chaque circuit revient à une barrette de masse commune, reliée à la borne − de la batterie.</li>
</ol>
<div class="gp1-callout"><strong>Prudence :</strong> travaillez batterie déconnectée, borne − retirée en premier. Une batterie de van, surtout au lithium, peut débiter un courant de court-circuit énorme : un outil métallique entre les deux bornes suffit à provoquer des brûlures graves.</div>

<h2 id="fusibles">Étape 3 : fusibles, où et lesquels</h2>
<ul>
<li><strong>Le rôle du fusible est de protéger le câble</strong> contre l’échauffement en cas de surintensité ou de court-circuit. Son calibre ne doit pas dépasser l’intensité admissible du câble qu’il protège, telle que l’indique le fabricant du câble.</li>
<li><strong>Il se place côté +, au plus près de la source</strong> : en tête de la ligne principale près de la batterie, et en tête de chaque circuit dans la boîte à fusibles. Une portion de câble non protégée entre la batterie et le fusible reste exposée.</li>
<li><strong>Choisissez des fusibles du type prévu par la boîte</strong> (fusibles à lame ATC/ATO pour les deux boîtes de ce guide) et d’un calibre au moins égal à l’intensité normale du circuit, sans dépasser la capacité du câble.</li>
<li><strong>Un fusible qui saute signale un défaut</strong> : cherchez la cause avant de le remplacer, et ne le remplacez jamais par un calibre supérieur.</li>
</ul>

<h2 id="sections">Étape 4 : la section des câbles</h2>
<p>La section d’un câble se choisit selon deux contraintes, que le tableau du fabricant du câble ou un calculateur de chute de tension permettent de vérifier :</p>
<ul>
<li><strong>L’échauffement :</strong> chaque section supporte une intensité maximale, qui dépend aussi du type d’isolant et de la façon dont le câble est posé (en gaine, en faisceau, près d’une source de chaleur).</li>
<li><strong>La chute de tension :</strong> en 12 V, la tension perdue dans un câble long ou trop fin représente vite une part sensible de la tension disponible. Les LED éclairent moins, ou scintillent avec un variateur. La longueur à prendre en compte est l’<strong>aller-retour</strong> (fil + et fil −).</li>
</ul>
<p>Pour l’éclairage seul, les intensités sont faibles (2,3 A dans l’exemple ci-dessus) ; la ligne principale qui alimente la boîte à fusibles, elle, transporte la somme de tous les circuits. Utilisez du <strong>câble souple multibrin</strong> conçu pour les véhicules, des <strong>cosses serties</strong> avec la bonne pince, des <strong>passe-fils</strong> à chaque traversée de tôle, et fixez les câbles pour qu’ils ne frottent pas avec les vibrations.</p>

<h2 id="variateur">Étape 5 : poser un variateur</h2>
<p>Un variateur PWM pour LED 12 V se place <strong>après le fusible du circuit et avant les luminaires</strong> : entrée + et − côté alimentation, sortie vers le ruban ou les spots. Notre <a href="/tutoriels/brancher-variateur-led-12v/">tutoriel brancher un variateur PWM 12 V</a> détaille polarité, bornes et tests. Il ne fait varier que des luminaires annoncés dimmables (le ruban Obeaming et les spots Sanyoung de notre <a href="/eclairage-van-amenage/led-12v-van/">guide LED 12 V</a> le sont, avec un gradateur vendu à part). Respectez l’intensité maximale annoncée par le fabricant du variateur, et gardez en tête que le fusible du circuit doit toujours être choisi d’après le câble. Si les LED scintillent à faible intensité, vérifiez d’abord la section et les connexions, puis la compatibilité du variateur : notre page <a href="/articles/ampoule-led-qui-clignote/">LED qui clignote</a> recense les causes courantes.</p>

<h2 id="recharge">Recharger la batterie : alternateur, solaire, 230 V</h2>
<p>L’éclairage consomme, il faut donc recharger. Trois sources, détaillées sur notre site partenaire wattbalcon.fr :</p>
<ul>
<li><strong>En roulant :</strong> un chargeur DC-DC relié à l’alternateur, voir <a href="${WB}/van-camping-car/tutoriels/chargeur-dc-dc-alternateur-van/">installer un chargeur DC-DC sur alternateur</a>.</li>
<li><strong>Avec le soleil :</strong> panneaux et régulateur MPPT, voir <a href="${WB}/van-camping-car/tutoriels/brancher-regulateur-mppt-batterie/">brancher un régulateur MPPT sur la batterie</a>.</li>
<li><strong>Sans installation fixe :</strong> une station électrique portable, voir <a href="${WB}/van-camping-car/station-electrique-van/">station électrique pour van</a>.</li>
</ul>
<p>Si vous ajoutez des prises 230 V, ce circuit est distinct du circuit d’éclairage 12 V et demande d’autres précautions : voir <a href="${WB}/van-camping-car/tutoriels/convertisseur-230v-circuit-12v-van/">convertisseur 230 V et circuit 12 V</a>. Toutes nos pages d’éclairage pour fourgon sont dans le hub <a href="/eclairage-van-amenage/">éclairage des vans aménagés</a>.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Quel fusible pour un circuit d’éclairage LED 12 V ?',
        aHtml: 'Un calibre au moins égal à l’intensité normale du circuit (puissance totale ÷ 12), et qui ne dépasse pas l’intensité admissible du câble indiquée par son fabricant. C’est le câble qui fixe la limite haute.',
      },
      {
        q: 'Où placer le fusible principal dans un van ?',
        aHtml: 'Le plus près possible de la borne + de la batterie auxiliaire, pour que tout le câble en aval soit protégé.',
      },
      {
        q: 'Quelle section de câble pour l’éclairage d’un van ?',
        aHtml: 'Elle dépend de l’intensité du circuit et de la longueur aller-retour du câble. Vérifiez-la avec le tableau du fabricant du câble ou un calculateur de chute de tension, plutôt qu’avec une valeur générique.',
      },
      {
        q: 'Combien d’ampères consomment des LED 12 V ?',
        aHtml: 'Divisez la puissance par 12 : un spot de 2 W consomme environ 0,17 A, une réglette de 12 W environ 1 A.',
      },
      {
        q: 'Peut-on mettre un variateur sur toutes les LED 12 V ?',
        aHtml: 'Non, seulement sur les luminaires annoncés dimmables, avec un variateur 12 V DC compatible. Une LED non dimmable peut scintiller ou s’abîmer.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'LED 12 V pour van aménagé', href: '/eclairage-van-amenage/led-12v-van/', image: '/images/illustrations/led-12v-van-720.webp', text: 'Ruban, spots, liseuses et auvent : sept produits comparés.' },
      { title: 'LED qui clignote : les causes', href: '/articles/ampoule-led-qui-clignote/', image: '/images/illustrations/cablage-12v-van-720.webp', text: 'Variateur, connexions, alimentation : diagnostiquer un scintillement.' },
      { title: 'Éclairage des vans aménagés', href: '/eclairage-van-amenage/', image: '/images/illustrations/eclairage-van-hub-720.webp', text: 'Tous nos guides d’éclairage pour fourgon.' },
    ],
    ui: UI_FR,
  },
};
