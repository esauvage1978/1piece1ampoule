# Plan des rubriques « Peinture et lumière », « Éclairage connecté », « Lampes torches et frontales » et « Éclairage des vans aménagés » — 1piece1ampoule.fr

Demande d'Emmanuel Sauvage du 05/12/2026 (via BigBot), précisée à 12 h 34 : **angle lumière uniquement**.
- Peinture : rendu d'une couleur selon la température de l'ampoule et son IRC, teintes des pièces sombres, éclairage de chantier pour peindre. **Pas** de peinture générique (comment peindre, rouleaux, sous-couches), qui concurrencerait Leroy Merlin ou ManoMano.
- Domotique : **uniquement l'éclairage** (scénarios lumière, variateurs, compatibilité des ampoules). **Pas** de requêtes générales « domotique » ou « maison connectée » (terrain de robot-educatif.info et de homebothub.com) : renvoi vers robot-educatif.info pour le reste.

Sources : Search Console (compte de service gsc-reader, 90 jours au 03/12/2026, 1 434 couples requête × page), pages existantes du site (dépôt esauvage1978/1piece1ampoule, master cf023ee), sujets domotique de robot-educatif.info (sources C:\grokbot\affiliate\robot_educatif).

## Ce que dit la Search Console (signaux utiles)

Le site a peu d'impressions sur ces sujets ; ce sont des signaux, pas des volumes.
- Couleur / lumière : « ampoule led irc » (39 impr., pos. 67) et « irc ampoule », « indice de rendu des couleurs », « irc 80/90/95 » → /guides/irc-indice-rendu-couleur/ ; « 2700 kelvin », « couleur 3000k », « 2700 vs 4000 kelvin » → /guides/kelvin-temperature-couleur/.
- Peinture : « peinture pour couloir sombre » (pos. 50) → /peinture/entree-couloir/ ; « peinture satin ou velours », « mat satiné brillant » → /peinture/finitions-mat-satin-eggshell/.
- Connecté : « bon plan ampoule connectée » (60 impr.), « ampoule zigbee », « tapo vs philips hue », « philips hue ou tapo pour la compatibilité matter » → /articles/ampoule-connectee-wifi-ou-zigbee/ et /articles/bon-plan-ampoule-connectee/ ; « interrupteur connecte sans neutre » (pos. 40) → /guides/compatibilite-interrupteur-connecte-sans-neutre/ ; « comment régler un détecteur de mouvement » → /guides/detecteurs-de-mouvement/ ; « non dimmable », « ampoule dimmable » → /articles/ampoule-dimmable-ou-non/.
- Aucune impression sur « Homey », « scénario éclairage », « variateur connecté », « métamérisme », « éclairage chantier » : sujets neufs, sans page concurrente sur le site.

## Règles anti-cannibalisation

- On ne recrée pas un sujet déjà couvert : les pages existantes sont **reliées depuis les hubs**, pas dupliquées.
- Pages existantes à ne pas concurrencer : /guides/irc-indice-rendu-couleur/ (« ampoule IRC »), /guides/kelvin-temperature-couleur/ (« 2700 kelvin »), /peinture/peinture-eclairage-couleur-finition/ (finitions et reflets), /peinture/entree-couloir/ (couloir sombre), /articles/ampoule-connectee-wifi-ou-zigbee/ (Wi-Fi ou Zigbee, Tapo vs Hue), /guides/matrice-matter-thread-philips-hue-aqara-govee/ (Matter, Thread, Zigbee), /guides/ampoules-dimmables-variateur/ et /articles/ampoule-dimmable-ou-non/ (variateur classique), /guides/compatibilite-interrupteur-connecte-sans-neutre/, /guides/detecteurs-de-mouvement/, /meilleur/meilleure-ampoule-connectee/.
- Les nouvelles pages visent une intention plus précise (peinture × lumière ; éclairage × automatisation) et renvoient vers ces pages de référence.

## Rubrique 1 — Peinture et lumière (sous-rubrique de /peinture/)

| Page | URL | Mot-clé principal | Secondaires | Statut |
|---|---|---|---|---|
| **Hub** Peinture et lumière | /peinture/lumiere/ | choisir couleur peinture selon éclairage | peinture et lumière, rendu couleur peinture ampoule, peinture LED | **PR 1** |
| Couleur de peinture et température de l'ampoule | /peinture/lumiere/couleur-peinture-temperature-ampoule/ | couleur peinture ampoule 2700K 4000K | peinture blanc chaud blanc froid, tester échantillon peinture lumière, choisir teinte sous LED | **PR 1** |
| IRC et métamérisme | /peinture/lumiere/irc-metamerisme-couleur-peinture/ | métamérisme peinture | couleur peinture différente magasin maison, IRC peinture, ampoule IRC 90 peinture | **PR 1** |
| Éclairage de chantier pour peindre (guide d’achat, 5 produits) | /peinture/lumiere/eclairage-chantier-peinture/ | éclairage pour peindre | lampe de chantier peinture, projecteur LED chantier, lumière rasante peinture | **PR 1** |
| Couleur de peinture pour pièce sombre | /peinture/lumiere/couleur-peinture-piece-sombre/ | couleur peinture pièce sombre | pièce exposée nord couleur, valeur de réflexion lumineuse (LRV), éclaircir une pièce sombre | PR suivante (lien vers /peinture/entree-couloir/) |
| Blanc de peinture et lumière (blanc chaud, blanc pur, blanc cassé sous LED) | /peinture/lumiere/peinture-blanche-lumiere-led/ | quel blanc peinture selon lumière | blanc cassé ou blanc pur, blanc qui jaunit sous LED | PR suivante |
| Ampoules IRC 90+ pour juger une teinte (guide d'achat 5-8 produits) | /peinture/lumiere/ampoule-irc-90-peinture/ | ampoule IRC 90 peinture | lampe haut IRC, éclairage atelier peinture | PR suivante (à cadrer face à /guides/irc-indice-rendu-couleur/) |

Retiré du périmètre (consigne de 12 h 34) : préparation des murs, outils de peinture, rouleaux, sous-couches, peinture pièce par pièce (déjà en ligne depuis le 02/11/2026, pages conservées sans changement).

## Rubrique 2 — Éclairage connecté (domotique de l'éclairage)

| Page | URL | Mot-clé principal | Secondaires | Statut |
|---|---|---|---|---|
| **Hub** Éclairage connecté | /eclairage-connecte/ | éclairage connecté | domotique éclairage, piloter éclairage, ampoules connectées, interrupteurs et modules | **PR 1** |
| Scénarios d'éclairage avec Homey Pro | /eclairage-connecte/scenarios-eclairage-homey-pro/ | scénario éclairage Homey | Homey Flow lumière, allumer lumière détecteur Homey, simulation de présence éclairage | **PR 1** |
| Variateur connecté pour LED (guide d'achat, 7 produits) | /eclairage-connecte/variateur-connecte-led/ | variateur connecté LED | module variateur Zigbee, variateur connecté sans neutre, télécommande variateur Hue | **PR 1** |
| Détecteur de présence et éclairage automatique (radar mmWave vs PIR) | /eclairage-connecte/detecteur-presence-eclairage-automatique/ | détecteur de présence éclairage | mmWave ou PIR lumière, éteindre lumière automatiquement | PR suivante (lien vers /guides/detecteurs-de-mouvement/) |
| Compatibilité ampoules connectées et interrupteurs (ne jamais couper l'alimentation, interrupteur intelligent vs ampoule) | /eclairage-connecte/ampoule-connectee-interrupteur-compatibilite/ | ampoule connectée et interrupteur | ampoule connectée interrupteur éteint, garder l'interrupteur mural | PR suivante |
| Éclairage circadien (température de couleur automatique selon l'heure) | /eclairage-connecte/eclairage-circadien-automatique/ | éclairage circadien maison | lumière qui change selon l'heure, blanc réglable automatique | PR suivante |
| Simulation de présence lumineuse (vacances) | /eclairage-connecte/simulation-presence-eclairage/ | simulation de présence lumière | allumage aléatoire, éclairage vacances | PR suivante |

Pages existantes reliées depuis le hub (sans duplication) : /articles/ampoule-connectee-wifi-ou-zigbee/, /articles/bon-plan-ampoule-connectee/, /meilleur/meilleure-ampoule-connectee/, /guides/matrice-matter-thread-philips-hue-aqara-govee/, /guides/compatibilite-interrupteur-connecte-sans-neutre/, /guides/configurateur-kit-eclairage-connecte-sans-neutre/, /tutoriels/interrupteur-connecte-sans-neutre/, /tutoriels/appairer-module-zigbee-sans-neutre-sonoff-aqara/, /guides/detecteurs-de-mouvement/, /guides/ampoules-dimmables-variateur/, /guides/matrice-variateur-dimmer-ampoule-led-gu10-e27/, /guides/depannage-ampoules-connectees-led/.

Retiré du périmètre : choisir sa box domotique, Home Assistant / Jeedom / Homey (comparatif général), protocoles en général, robots, chauffage, portes de garage, sécurité → renvoi vers robot-educatif.info (hub /domotique/).

Liens croisés vers robot-educatif.info (quand utile) : test Homey Pro déballage et installation (/domotique/test-homey-pro-deballage-installation/), Matter, Thread, Zigbee ou Wi-Fi (/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/), premières automatisations (/domotique/premieres-automatisations-domotique/), détecteur de présence PIR et éclairage sur Raspberry Pi (/domotique/raspberry-pi-detecteur-presence-pir-eclairage/), hub domotique (/domotique/).

## Règles communes

- Maquette d'article commune (gabarit guide pilote de la PR #32, structure robot-educatif.info) : réponse en 30 s, points à vérifier, fiches produits, tableau comparatif avec prix Amazon relevés (src/data/prix-amazon.json, relevé central), guide détaillé, FAQ (FAQPage), À lire aussi, notation de page et formulaire de question du Layout.
- Liens Amazon /dp/ uniquement, réécrits en /go/ par scripts/go-links.mjs au build, tag du site posé par apply-amazon-tags-site.mjs. ASIN ajoutés sans relevé de prix manuel : le relevé central les prendra.
- Photos produits : photos de fiche Amazon (public/images/amazon/ASIN.jpg). Illustrations d'ambiance : Canva du compte Emmanuel Sauvage, crédit « Emmanuel Sauvage ».
- Contexte réel utilisable : Emmanuel Sauvage possède un Homey Pro reçu gratuitement d'Athom pour test (test commencé le 03/11/2026, partie 1 publiée sur robot-educatif.info), double diplôme électronicien et informaticien, installation monophasée. Aucun test ni résultat inventé.
- Signature « Emmanuel Sauvage ». Français d'abord ; pas de traduction dans cette PR.

## Avancement au 05/12/2026 (lot 1, branche feat/rubriques-peinture-domotique-20261205)

- 7 pages créées (2 hubs, 3 articles, 2 guides d'achat), gabarit guide pilote (PR #32), marché fr uniquement, hreflang fr + x-default.
- Note d'audit (score_regle + score_auto, dist local) : 97,6/100 pour chacune des 7 pages après 2 cycles.
- Scangrip Multimatch R (B0B6XXP51W) retiré du guide chantier : fiche Amazon.fr aux points clés génériques, caractéristiques non vérifiables.
- Aucun prix saisi : les nouveaux ASIN sont écrits avec une clé 'asin' entre guillemets pour être repris par le relevé central (prix-central).
- Restent pour un lot suivant : les 7 pages marquées « PR suivante » ci-dessus.

---

# Rubriques 3 et 4 (demande d'Emmanuel Sauvage du 05/12/2026, 12 h 36)

Sources : Search Console (même extraction 90 jours, 1 434 couples requête × page), pages existantes du dépôt (master cf023ee), fiches Amazon.fr contrôlées le 05/12/2026 (titre, points clés, bouton panier, photo), plan du site wattbalcon.fr (sitemap, URL contrôlées en HTTP 200 le 05/12/2026).

## Ce que dit la Search Console (rubriques 3 et 4)

- Torches : 3 requêtes seulement, toutes sur le test Imalent (« imalent gr35 review » → /en/tests/imalent-gr35/, « imalent gr35 vs olight » → /es/pruebas/imalent-gr35/, « imalent » → /partenaires/imalent/). Aucune impression sur « lampe torche », « lampe frontale », « panne de courant » : **territoire neuf**.
- Vans : aucune impression sur « van », « fourgon », « camping-car », « 12 V » (hors « ampoule gu10 12v » → /articles/gu10-ou-gu5-3/). Les requêtes « ruban LED » (branchement, cuisine, plafond, angles) vont à /articles/installer-ruban-led/ : la rubrique van ne doit pas viser « installer ruban led » en général, seulement « ruban led 12 V van / camping-car ».

## Règles anti-cannibalisation (rubriques 3 et 4)

- /tests/imalent-gr35/ reste **la page phare** de la rubrique torches et la seule cible de « imalent gr35 » : les nouvelles pages la citent et la relient, sans reprendre ses mesures ni ses photos en détail. Ajout uniquement de liens sortants dans le test.
- /tutoriels/eclairer-cave-sans-electricite/ garde « éclairer une cave sans électricité » ; le comparatif maison et panne de courant (lot 2) renverra vers lui.
- /articles/installer-ruban-led/ et /tutoriels/poser-ruban-led-sous-meuble-cuisine/ gardent la pose d'un ruban LED à la maison ; /outils/calculateur-ruban-led-alimentation-24v/ garde le dimensionnement de l'alimentation secteur. La rubrique van traite le 12 V sur batterie et renvoie vers ces pages pour la découpe et la pose.
- /guides/ip-indice-protection/ garde les indices IP ; les pages citent l'IP annoncé par chaque fiche et renvoient vers ce guide.
- /articles/gu10-ou-gu5-3/ garde « GU5.3 12 V » à la maison.
- Solaire, batteries, convertisseurs, chargeurs DC-DC, autonomie électrique : **wattbalcon.fr** (liens sortants, pas de pages concurrentes ici).

## Rubrique 3 — Lampes torches et frontales (/lampes-torches/)

| Page | URL | Mot-clé principal | Secondaires | Lot |
|---|---|---|---|---|
| Hub | /lampes-torches/ | lampe torche et frontale | lampe torche LED rechargeable, choisir lampe frontale, lumens portée IP | 1 |
| Guide d'achat (7 torches) | /lampes-torches/meilleure-lampe-torche/ | meilleure lampe torche | lampe torche rechargeable puissante, lampe torche 18650 21700, lampe torche AA | 1 |
| Comparatif frontales randonnée et chantier | /lampes-torches/lampe-frontale-randonnee-chantier/ | lampe frontale randonnée | lampe frontale chantier, frontale rechargeable, frontale casque | 1 |
| Test phare (existant) | /tests/imalent-gr35/ | imalent gr35 | test, avis | existant, liens ajoutés |
| Comparatif maison et panne de courant | /lampes-torches/lampe-torche-panne-de-courant/ | lampe torche panne de courant | lampe à piles AA, lanterne, kit coupure de courant | 2 |
| Comparatif torche de chantier et atelier | /lampes-torches/lampe-torche-chantier/ | lampe de travail LED | baladeuse, torche aimantée, IRC élevé | 2 |
| Lumens, candela et portée (article) | /lampes-torches/lumens-portee-candela/ | portée lampe torche | ANSI FL1, candela, lux à 1 m | 2 |
| Accus 18650 et 21700 (article) | /lampes-torches/accu-18650-21700/ | accu 18650 lampe torche | 21700, protégé, recharge USB-C | 2 |

## Rubrique 4 — Éclairage des vans et fourgons aménagés (/eclairage-van-amenage/)

| Page | URL | Mot-clé principal | Secondaires | Lot |
|---|---|---|---|---|
| Hub | /eclairage-van-amenage/ | éclairage van aménagé | éclairage fourgon aménagé, éclairage camping-car LED | 1 |
| Guide d'achat LED 12 V (7 produits) | /eclairage-van-amenage/led-12v-van/ | led 12v van | ruban led 12v camping-car, spot led 12v encastrable, liseuse 12v, lampe auvent | 1 |
| Câblage et consommation sur batterie auxiliaire | /eclairage-van-amenage/cablage-consommation-eclairage-12v/ | câblage éclairage 12v van | consommation led 12v, boîte à fusibles 12v, variateur PWM 12v | 1 |
| Éclairage d'ambiance | /eclairage-van-amenage/eclairage-ambiance-van/ | éclairage ambiance van | ruban indirect, blanc chaud, RGB | 2 |
| Éclairage extérieur et auvent | /eclairage-van-amenage/eclairage-exterieur-auvent/ | éclairage auvent camping-car | lampe porche, IP | 2 |
| Variateurs 12 V | /eclairage-van-amenage/variateur-led-12v/ | variateur led 12v | dimmer PWM, tactile, télécommande | 2 |

Règles propres au câblage : uniquement des faits vérifiables (loi d'Ohm, intensités et puissances reprises des fiches produits, principe « un fusible protège le câble, au plus près de la batterie »). Aucune section de câble ni calibre de fusible chiffré sans source : renvoi au tableau du fabricant du câble et aux notices.

Liens wattbalcon.fr (contrôlés en 200 le 05/12/2026) : /van-camping-car/, /calculateurs/autonomie-electrique-van/, /van-camping-car/meilleure-batterie-van-amenage/, /van-camping-car/batterie-lithium-12v-100ah-van/, /van-camping-car/installation-solaire-van-amenage/, /van-camping-car/tutoriels/chargeur-dc-dc-alternateur-van/, /van-camping-car/tutoriels/brancher-regulateur-mppt-batterie/, /van-camping-car/tutoriels/convertisseur-230v-circuit-12v-van/, /van-camping-car/station-electrique-van/.

## Avancement au 05/12/2026 (lot 1 rubriques 3 et 4, branche feat/rubriques-torches-vans-20261205)

- 6 pages prévues (2 hubs, 2 guides d'achat, 1 comparatif, 1 guide câblage), même gabarit que les rubriques 1 et 2, marché fr uniquement.
- ASIN contrôlés le 05/12/2026 (HTTP 200, bouton panier, titre et points clés) ; photos de fiche Amazon dans public/images/amazon/.
- L'Imalent GR35 n'est pas vendue sur Amazon.fr : elle apparaît par le lien vers le test et le lien partenaire de la boutique Imalent, jamais comme fiche Amazon.
- Restent pour un lot suivant : les pages marquées « 2 » ci-dessus.
