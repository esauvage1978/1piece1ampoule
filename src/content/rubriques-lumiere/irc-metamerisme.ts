import type { RubriquePage } from './common';
import { UI_FR, illu, produit } from './common';

const PATH = '/peinture/lumiere/irc-metamerisme-couleur-peinture/';

export const IRC_METAMERISME: RubriquePage = {
  rubrique: 'peinture-lumiere',
  path: PATH,
  slug: 'irc-metamerisme-couleur-peinture',
  short: 'IRC et métamérisme',
  title: 'Métamérisme : pourquoi la couleur de la peinture change chez vous',
  description:
    'Deux peintures identiques au magasin, différentes chez vous : c’est le métamérisme. Rôle de l’IRC des LED, retouches, teintes machine et contrôle.',
  brands: ['Osram', 'Hellum', 'BTF-LIGHTING'],
  guide: {
    lang: 'fr',
    breadcrumb: [
      { label: 'Accueil', href: '/' },
      { label: 'Peinture', href: '/peinture/' },
      { label: 'Peinture et lumière', href: '/peinture/lumiere/' },
      { label: 'IRC et métamérisme' },
    ],
    kicker: 'Peinture et lumière · rendu des couleurs',
    h1: 'IRC et métamérisme : pourquoi la couleur de votre peinture change entre le magasin et la maison',
    lede:
      'Vous avez fait reproduire une teinte, comparé les deux pots sous les spots du magasin : identiques. Une fois le mur repeint, la retouche se voit le soir, sous la lampe du salon. Ce phénomène porte un nom, le métamérisme, et il dépend directement de la lumière, en particulier de l’indice de rendu des couleurs (IRC) de vos ampoules LED. Voici comment il se produit, quand s’en méfier et comment contrôler une teinte avant de peindre.',
    authorRole: 'Électronicien et informaticien de formation, rédacteur spécialisé en éclairage LED',
    illustration: illu(
      'irc-metamerisme',
      'Éventail de nuancier de peinture tenu dans une allée de magasin de bricolage, avec en médaillon le même éventail sous la lumière chaude d’un salon.',
      'Le même nuancier sous l’éclairage du magasin et sous la lampe du salon : les teintes ne réagissent pas toutes de la même façon.',
    ),
    answer: {
      title: 'La réponse en 30 secondes',
      html:
        'Deux peintures faites avec des <strong>pigments différents</strong> peuvent paraître identiques sous une lumière et différentes sous une autre : c’est le <strong>métamérisme</strong>. Il frappe surtout les retouches, les teintes reproduites d’une marque à l’autre et les gris ou beiges subtils. Pour le limiter, comparez les échantillons <strong>sous plusieurs lumières</strong>, dont vos ampoules, et préférez chez vous des ampoules d’<strong>IRC 90 ou plus</strong>, qui restituent les nuances plus fidèlement.',
      ctaLabel: 'Voir les ampoules IRC 90',
    },
    pointsTitle: 'Les 4 situations où le métamérisme vous guette',
    pointsIntro: 'Le phénomène est rare avec deux pots de la même référence. Il devient probable dans ces quatre cas.',
    points: [
      {
        icon: 'need',
        title: 'La retouche avec une teinte refaite',
        text: 'Une teinte reproduite à la machine dans une autre marque ou une autre gamme utilise d’autres pigments : l’accord parfait sous une lumière ne garantit rien sous une autre.',
      },
      {
        icon: 'logo',
        title: 'La teinte copiée d’après un objet',
        text: 'Faire correspondre une peinture à un tissu, un carrelage ou un meuble : les matériaux n’ont pas les mêmes pigments, l’accord change avec la lumière.',
      },
      {
        icon: 'bolt',
        title: 'Les ampoules à faible IRC',
        text: 'Une LED IRC 80 a souvent peu de rouge profond dans son spectre. Les différences entre deux peintures proches peuvent alors apparaître ou disparaître selon la lampe.',
      },
      {
        icon: 'load',
        title: 'Les teintes désaturées',
        text: 'Gris colorés, beiges, taupes, verts grisés : plus une teinte est subtile, plus un léger décalage de pigments devient visible quand la lumière change.',
      },
    ],
    productsTitle: 'Des ampoules IRC 90 pour juger une teinte',
    productsIntro:
      'Ces quatre sources lumineuses annoncent un IRC de 90 ou plus sur leur fiche Amazon. Les deux Osram de la même gamme, l’une en blanc chaud et l’autre en blanc froid, permettent de comparer deux pots sous deux lumières de bonne qualité. Les caractéristiques sont celles des fiches.',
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
        use: 'Contrôler une teinte en lumière chaude',
        forWho: 'Contrôler une retouche ou un échantillon tel qu’il apparaîtra le soir dans un salon ou une chambre.',
        strengths: 'IRC 90 annoncé : les écarts entre deux peintures proches sont visibles au lieu d’être gommés. Dimmable.',
        toKnow: 'Équivalent 40 W : à utiliser dans une lampe à poser approchée de l’échantillon.',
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
        use: 'Contrôler une teinte en lumière neutre',
        forWho: 'La deuxième lumière du contrôle : si deux pots restent identiques sous cette ampoule et sous la version chaude, le risque de métamérisme est faible.',
        strengths: 'Même gamme que la version chaude : seule la température change, la comparaison isole bien l’effet de la lumière.',
        toKnow: 'Le « blanc froid » d’Osram correspond ici à une lumière neutre ; vérifiez le code à trois chiffres sur la boîte.',
      }),
      produit({
        id: 'hellum-e14-irc90',
        'asin': 'B084VTQWL5',
        name: 'Hellum ampoule LED bougie E14 mate, lot de 5',
        kicker: 'Hellum · ampoules E14 IRC 90',
        imageWidth: 500,
        imageHeight: 500,
        imageAlt: 'Lot de cinq ampoules LED bougie Hellum E14 mates',
        type: 'Ampoule E14 IRC 90',
        specs: 'E14, 470 lm, 2700 K, IRC 90',
        use: 'Appliques et petites lampes près des murs peints',
        forWho: 'Les appliques et lampes de chevet à culot E14, qui éclairent souvent de près un mur coloré.',
        strengths: 'IRC 90 et 2700 K annoncés : une lumière chaude qui conserve les nuances, vendue par lot de cinq pour équiper toute une pièce.',
        toKnow: 'Avant de l’installer derrière un variateur, vérifiez sur la fiche que la version proposée est dimmable.',
      }),
      produit({
        id: 'btf-cob-irc90',
        'asin': 'B09TQZVFY7',
        name: 'BTF-LIGHTING ruban LED COB 24 V, 5 m, 3000 K, IRC 90+',
        kicker: 'BTF-LIGHTING · ruban COB IRC 90+',
        imageWidth: 500,
        imageHeight: 469,
        imageAlt: 'Bobine de ruban LED COB BTF-LIGHTING 24 V',
        type: 'Ruban LED COB',
        specs: '24 V, 5 m, 480 LED/m, 3000 K, IRC 90+, lumière continue',
        use: 'Éclairage indirect d’un mur coloré (corniche, niche)',
        forWho: 'Une corniche, une niche ou une tête de lit qui éclairent un mur peint en lumière rasante.',
        strengths: 'Ruban COB : pas de points lumineux visibles sur le mur, et IRC 90+ annoncé pour respecter la teinte.',
        toKnow: 'Nécessite une alimentation 24 V adaptée à la longueur, vendue à part. Notre guide des rubans LED détaille le calcul.',
      }),
    ],
    compareTitle: 'Comparer les sources IRC 90 et les prix',
    compareIntro:
      'Les quatre sources lumineuses avec le dernier prix relevé sur Amazon.fr. Le prix affiché sur la fiche au moment de la commande fait foi.',
    proseToc: [
      { id: 'definition', label: 'Le métamérisme, simplement' },
      { id: 'irc', label: 'Le rôle de l’IRC des ampoules' },
      { id: 'teinte-machine', label: 'Teinte à la machine et retouches' },
      { id: 'controle', label: 'Contrôler deux peintures en 4 étapes' },
      { id: 'maison', label: 'Quelles ampoules garder à la maison' },
    ],
    proseHtml: `
<h2 id="definition">Le métamérisme, simplement</h2>
<p>Une peinture paraît colorée parce qu’elle renvoie certaines longueurs d’onde de la lumière et en absorbe d’autres. Cette « signature » dépend des pigments. Deux peintures composées de pigments différents peuvent renvoyer des mélanges de longueurs d’onde différents qui, sous une lumière donnée, produisent pour notre œil exactement la même couleur. Changez la lumière, et les deux mélanges ne se compensent plus : les deux peintures se séparent. On parle de <strong>paire métamère</strong>.</p>
<p>Ce n’est pas un défaut de fabrication. C’est une conséquence de la façon dont notre vision fonctionne : l’œil résume toute la lumière reçue en trois signaux (rouge, vert, bleu). Des spectres très différents peuvent donner les trois mêmes signaux. Le phénomène existe aussi en textile, en carrosserie ou en impression.</p>
<div class="gp1-callout"><strong>À retenir :</strong> deux pots de la même référence, de la même marque et du même lot ne posent pratiquement jamais ce problème. Le risque apparaît quand la teinte a été refaite avec une autre formule.</div>

<h2 id="irc">Le rôle de l’IRC des ampoules</h2>
<p>L’<a href="/guides/irc-indice-rendu-couleur/">indice de rendu des couleurs</a> (IRC, ou CRI en anglais, noté Ra) mesure la fidélité avec laquelle une source restitue les couleurs, comparée à une source de référence. Il va jusqu’à 100. Les LED courantes affichent 80, les bonnes 90 et plus.</p>
<p>Une LED d’IRC modeste présente souvent un spectre avec des creux, notamment dans le rouge profond (valeur appelée R9, qui ne compte pas dans le calcul de l’IRC moyen). Ces creux peuvent masquer une différence entre deux peintures ou au contraire en révéler une qui n’existe pas à la lumière du jour. Avec une source <strong>IRC 90 ou plus</strong>, le spectre est plus continu : ce que vous voyez se rapproche davantage de ce que vous verriez sous une autre bonne lumière.</p>
<div class="gp1-tablebox">
<table>
<thead><tr><th>Source</th><th>IRC typique</th><th>Pour juger une peinture</th></tr></thead>
<tbody>
<tr><td>Lumière du jour</td><td>100 (référence)</td><td>Variable selon l’heure et l’orientation</td></tr>
<tr><td>Halogène, incandescence</td><td>100</td><td>Fidèle, mais très chaude</td></tr>
<tr><td>LED « 9xx » (927, 930, 940)</td><td>90 et plus</td><td>Bon choix pour comparer</td></tr>
<tr><td>LED « 8xx » (827, 830, 840)</td><td>80 à 89</td><td>Acceptable, nuances fines moins lisibles</td></tr>
<tr><td>Néons et LED d’entrée de gamme</td><td>Moins de 80</td><td>À éviter pour choisir une teinte</td></tr>
</tbody>
</table>
</div>
<p>Le code à trois chiffres imprimé sur la boîte donne l’IRC et la température : 927 signifie IRC 90 et 2700 K. L’effet de la température sur la peinture est détaillé dans notre article <a href="/peinture/lumiere/couleur-peinture-temperature-ampoule/">couleur de peinture et température de l’ampoule</a>.</p>

<h2 id="teinte-machine">Teinte à la machine et retouches</h2>
<p>En magasin, un spectrophotomètre mesure un échantillon (un éclat de peinture, un tissu) et une machine dose des colorants dans une base. Le résultat est calculé pour correspondre sous une lumière de référence. Si les colorants de la machine ne sont pas les mêmes que les pigments d’origine, la correspondance peut ne valoir que sous cette lumière.</p>
<ul>
<li><strong>Pour une retouche</strong>, gardez la référence exacte (marque, gamme, nom ou code de teinte) et, si possible, un reste du pot d’origine.</li>
<li><strong>Pour reproduire une teinte d’une autre marque</strong>, demandez un petit échantillon d’abord et contrôlez-le chez vous avant de commander tout le volume.</li>
<li><strong>Pour un mur entier</strong>, peignez d’angle à angle plutôt que de retoucher au milieu : une jonction dans un angle se remarque beaucoup moins.</li>
<li><strong>La finition compte aussi</strong> : un mat et un satin de la même teinte ne renvoient pas la lumière de la même façon. Voir notre page <a href="/peinture/finitions-mat-satin-eggshell/">mat, velours ou satin</a>.</li>
</ul>

<h2 id="controle">Contrôler deux peintures en 4 étapes</h2>
<ol>
<li><strong>Peignez deux échantillons côte à côte</strong> sur un carton blanc, deux couches chacun, en laissant sécher complètement : une peinture humide n’a pas sa couleur définitive.</li>
<li><strong>Regardez-les à la lumière du jour</strong>, près d’une fenêtre, sans soleil direct.</li>
<li><strong>Regardez-les sous une ampoule chaude puis une ampoule neutre</strong>, idéalement deux ampoules IRC 90 de la même gamme, comme les deux Osram ci-dessus.</li>
<li><strong>Terminez sous les ampoules de la pièce</strong>, le soir, volets fermés. Si les deux échantillons restent identiques dans les quatre situations, le risque est faible.</li>
</ol>
<p>Si vous peignez vous-même, contrôlez aussi le résultat pendant les travaux : une lampe de chantier neutre posée au sol révèle les manques et les reprises. Notre guide <a href="/peinture/lumiere/eclairage-chantier-peinture/">éclairage de chantier pour peindre</a> compare plusieurs projecteurs.</p>

<h2 id="maison">Quelles ampoules garder à la maison</h2>
<p>Dans une pièce aux murs colorés, des ampoules <strong>IRC 90</strong> valent la petite différence de prix : les teintes gardent leur profondeur et les écarts de retouche se jugent mieux. Gardez <strong>une seule température de couleur</strong> par pièce, et choisissez-la avant la peinture. Les pages <a href="/guides/kelvin-temperature-couleur/">2700 K, 3000 K ou 4000 K</a> et <a href="/peinture/peinture-eclairage-couleur-finition/">peinture, couleur et éclairage</a> complètent ce sujet, et le hub <a href="/peinture/lumiere/">peinture et lumière</a> rassemble tous nos guides.</p>
`,
    faqTitle: 'FAQ, questions fréquentes',
    faq: [
      {
        q: 'Qu’est-ce que le métamérisme en peinture ?',
        aHtml: 'C’est le fait que deux peintures paraissent identiques sous une lumière et différentes sous une autre, parce qu’elles sont faites de pigments différents. Le cas typique : une retouche réalisée avec une teinte refaite qui se voit le soir sous les lampes.',
      },
      {
        q: 'Une ampoule IRC 90 supprime-t-elle le métamérisme ?',
        aHtml: 'Non, le métamérisme vient des pigments. Mais une ampoule IRC 90 restitue les couleurs plus fidèlement, ce qui permet de juger une teinte plus sûrement et réduit les mauvaises surprises entre deux bonnes lumières.',
      },
      {
        q: 'Pourquoi ma retouche se voit-elle seulement le soir ?',
        aHtml: 'En journée, la lumière du jour a un spectre complet. Le soir, vos ampoules ont un spectre plus étroit, souvent plus chaud : si la retouche utilise d’autres pigments que la peinture d’origine, les deux se séparent sous cette lumière. Une différence de finition (mat ou satin) peut aussi jouer.',
      },
      {
        q: 'Comment savoir si une ampoule a un bon IRC ?',
        aHtml: 'Regardez l’emballage : l’IRC est noté Ra ou CRI, ou résumé par le premier chiffre du code photométrique (9 pour IRC 90 et plus, 8 pour IRC 80). Le détail est dans notre guide <a href="/guides/irc-indice-rendu-couleur/">IRC, indice de rendu des couleurs</a>.',
      },
      {
        q: 'Une teinte faite à la machine est-elle fiable ?',
        aHtml: 'Elle est souvent très proche sous la lumière de référence de la machine. Pour une retouche ou une harmonie avec un tissu, contrôlez toujours un échantillon chez vous, sous plusieurs lumières, avant d’acheter tout le volume.',
      },
    ],
    readAlsoTitle: 'À lire aussi',
    readAlso: [
      { title: 'Couleur de peinture et température de l’ampoule', href: '/peinture/lumiere/couleur-peinture-temperature-ampoule/', image: '/images/illustrations/couleur-peinture-temperature-720.webp', text: '2700 K, 3000 K ou 4000 K : l’effet sur chaque famille de teintes.' },
      { title: 'IRC : l’indice de rendu des couleurs expliqué', href: '/guides/irc-indice-rendu-couleur/', image: '/pins/lumens.png', text: 'Ra, R9, code 927 : lire la qualité d’une lumière LED.' },
      { title: 'Éclairage de chantier pour peindre', href: '/peinture/lumiere/eclairage-chantier-peinture/', image: '/images/illustrations/eclairage-chantier-720.webp', text: 'Projecteurs et baladeuses pour voir les défauts pendant les travaux.' },
    ],
    ui: UI_FR,
  },
};
