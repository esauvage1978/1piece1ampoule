export type AnnoncerLang = 'fr' | 'en' | 'de' | 'nl' | 'es' | 'it';

export type AnnoncerCopy = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  offerTitle: string;
  offer: string[];
  charterTitle: string;
  linksTitle: string;
  links: string;
  mentionTitle: string;
  mention: string;
  themesTitle: string;
  themes: string;
  refuseTitle: string;
  refuse: string;
  extraRules: string[];
  volumeTitle: string;
  volume: string;
  reviewTitle: string;
  review: string;
  billingTitle: string;
  billing: string;
  contactTitle: string;
  contactIntro: string;
  contactMailLabel: string;
  formLabel: string;
  formHref: string;
  legalLabel: string;
  legalHref: string;
};

const MAIL = 'contact@1piece1ampoule.fr';

export const ANNONCER: Record<AnnoncerLang, AnnoncerCopy> = {
  fr: {
    title: 'Annoncer / Partenariats — 1 pièce 1 ampoule',
    description:
      'Articles sponsorisés sur 1 pièce 1 ampoule au prix fixe de 150 € HT. Charte des liens (rel="sponsored"), facturation par Sauvtek SARL, contact contact@1piece1ampoule.fr.',
    kicker: 'Partenariats',
    h1: 'Annoncer / Partenariats',
    lead:
      '1 pièce 1 ampoule publie des guides d’éclairage indépendants. Les demandes d’articles sponsorisés sont portées par Sauvtek SARL, éditeur du site. Cette page décrit l’offre, la charte des liens et le contact.',
    offerTitle: 'Ce qui est proposé',
    offer: [
      'Un article sponsorisé, identifié comme tel, rédigé ou relu par la rédaction, sur la thématique de l’éclairage (ampoules, luminaires, installations et usages voisins).',
      'L\'article sponsorisé est à 150 € HT. Ils peuvent varier selon le format et se discuter aussi via les plateformes de mise en relation.',
      'Cette offre est distincte de l’affiliation (Amazon, Awin) et de la page « Proposer un produit à tester », qui concerne les dons de produits pour des essais.',
    ],
    charterTitle: 'Charte des liens sponsorisés',
    linksTitle: 'Liens',
    links:
      'Chaque lien payé porte l’attribut rel="sponsored". Le nombre de liens et les ancres sont convenus à l’avance. Une ancre sur-optimisée qui rendrait le texte artificiel est refusée ou reformulée.',
    mentionTitle: 'Mention',
    mention:
      'Chaque article concerné porte, en tête et de façon lisible sur mobile, la mention « Article sponsorisé » suivie du nom de l’annonceur.',
    themesTitle: 'Thèmes acceptés',
    themes:
      'Uniquement la thématique du site, ou un voisinage évident : éclairage, ampoules, luminaires, accessoires d’installation, et usages domestiques directement liés.',
    refuseTitle: 'Refus systématique',
    refuse:
      'Casinos et paris, crypto et trading douteux, CBD, santé douteuse ou médicaments, contenus pour adultes, prêts ou rachat de crédits, voyance, contenus haineux ou politiques, usurpation de marque.',
    extraRules: ['1 à 2 liens, tous en rel="sponsored"', 'Publication sous 10 jours ouvrés après validation du texte'],
    volumeTitle: 'Volume',
    volume: 'Au maximum 1 à 2 articles sponsorisés par mois.',
    reviewTitle: 'Texte et durée',
    review:
      'Tout texte, même fourni par l’annonceur, est relu. Un texte de mauvaise qualité ou trompeur peut être refusé. L’article reste en ligne selon le contrat, sauf obligation légale de retrait.',
    billingTitle: 'Facturation',
    billing:
      'La facturation est établie par Sauvtek SARL. Aucun paiement n’est accepté hors facture.',
    contactTitle: 'Contact',
    contactIntro:
      'Pour une demande d’article sponsorisé, écrivez à l’adresse de contact du site. La facturation est assurée par Sauvtek SARL.',
    contactMailLabel: MAIL,
    formLabel: 'formulaire de contact',
    formHref: '/contact/',
    legalLabel: 'Mentions légales',
    legalHref: '/mentions-legales/',
  },
  en: {
    title: 'Advertise / Partnerships — 1 pièce 1 ampoule',
    description:
      'The sponsored article on 1 pièce 1 ampoule costs €150 excl. VAT. Link policy (rel="sponsored"), invoiced by Sauvtek SARL, contact contact@1piece1ampoule.fr.',
    kicker: 'Partnerships',
    h1: 'Advertise / Partnerships',
    lead:
      '1 pièce 1 ampoule publishes independent lighting guides. Requests for sponsored articles are handled by Sauvtek SARL, the site’s publisher. This page sets out the offer, the link policy and how to get in touch.',
    offerTitle: 'What we offer',
    offer: [
      'A sponsored article, clearly identified as such, written or reviewed by the editorial team, on lighting (bulbs, luminaires, installation and closely related uses).',
      'The sponsored article costs €150 excluding VAT. They may vary by format and can also be discussed through intermediary platforms.',
      'This offer is separate from affiliate programmes (Amazon, Awin) and from the “Offer a product for testing” page, which covers product loans for reviews.',
    ],
    charterTitle: 'Sponsored-link policy',
    linksTitle: 'Links',
    links:
      'Every paid link carries rel="sponsored". The number of links and the anchors are agreed in advance. An over-optimised anchor that would make the text sound unnatural is refused or rephrased.',
    mentionTitle: 'Labelling',
    mention:
      'Each such article carries, at the top and clearly readable on mobile, the wording “Sponsored article” followed by the advertiser’s name.',
    themesTitle: 'Accepted topics',
    themes:
      'Only the site’s subject matter, or a clear neighbour: lighting, bulbs, luminaires, installation accessories, and directly related household uses.',
    refuseTitle: 'Automatic refusal',
    refuse:
      'Casinos and betting, crypto and dubious trading, CBD, dubious health claims or medicines, adult content, loans or debt consolidation, fortune-telling, hateful or political content, and brand impersonation.',
    extraRules: ['1 to 2 links, all with rel="sponsored"', 'Publication within 10 working days after the text is approved'],
    volumeTitle: 'Volume',
    volume: 'At most one or two sponsored articles per month.',
    reviewTitle: 'Copy and duration',
    review:
      'Every text, even when supplied by the advertiser, is reviewed. Poor or misleading copy may be refused. The article stays online as agreed in the contract, unless the law requires its removal.',
    billingTitle: 'Invoicing',
    billing: 'Invoices are issued by Sauvtek SARL. No payment is accepted off-invoice.',
    contactTitle: 'Contact',
    contactIntro:
      'To enquire about a sponsored article, write to the site’s contact address. Invoicing is handled by Sauvtek SARL.',
    contactMailLabel: MAIL,
    formLabel: 'contact form',
    formHref: '/en/contact/',
    legalLabel: 'Legal notice',
    legalHref: '/en/legal-notice/',
  },
  de: {
    title: 'Anzeigen / Partnerschaften — 1 pièce 1 ampoule',
    description:
      'Der gesponserte Artikel auf 1 pièce 1 ampoule kostet 150 € zzgl. MwSt. Link-Richtlinie (rel="sponsored"), Abrechnung durch Sauvtek SARL, Kontakt contact@1piece1ampoule.fr.',
    kicker: 'Partnerschaften',
    h1: 'Anzeigen / Partnerschaften',
    lead:
      '1 pièce 1 ampoule veröffentlicht unabhängige Lichtratgeber. Anfragen zu gesponserten Artikeln bearbeitet Sauvtek SARL, die Herausgeberin der Website. Diese Seite beschreibt das Angebot, die Link-Richtlinie und den Kontakt.',
    offerTitle: 'Was angeboten wird',
    offer: [
      'Ein gesponserter Artikel, als solcher gekennzeichnet, von der Redaktion verfasst oder gegengelesen, zum Thema Beleuchtung (Lampen, Leuchten, Installation und nahe verwandte Anwendungen).',
      'Der gesponserte Artikel kostet 150 € zzgl. MwSt. Sie können je nach Format variieren und auch über Vermittlungsplattformen vereinbart werden.',
      'Dieses Angebot ist getrennt von der Affiliate-Vermittlung (Amazon, Awin) und von der Seite „Produkt zum Testen anbieten“, die Produktleihgaben für Tests betrifft.',
    ],
    charterTitle: 'Richtlinie für gesponserte Links',
    linksTitle: 'Links',
    links:
      'Jeder bezahlte Link trägt das Attribut rel="sponsored". Anzahl der Links und Ankertexte werden im Voraus vereinbart. Ein überoptimierter Anker, der den Text unnatürlich wirken ließe, wird abgelehnt oder umformuliert.',
    mentionTitle: 'Kennzeichnung',
    mention:
      'Jeder betreffende Artikel trägt oben, auch auf dem Smartphone gut lesbar, den Hinweis „Gesponserter Artikel“ gefolgt vom Namen des Werbetreibenden.',
    themesTitle: 'Akzeptierte Themen',
    themes:
      'Nur das Thema der Website oder ein naheliegendes Umfeld: Beleuchtung, Lampen, Leuchten, Installationszubehör und unmittelbar damit verbundene Anwendungen im Haushalt.',
    refuseTitle: 'Systematische Ablehnung',
    refuse:
      'Casinos und Wetten, Krypto und dubioser Handel, CBD, zweifelhafte Gesundheitsversprechen oder Arzneimittel, Inhalte für Erwachsene, Kredite oder Umschuldung, Wahrsagen, hasserfüllte oder politische Inhalte sowie Markenmissbrauch.',
    extraRules: ['1 bis 2 Links, alle mit rel="sponsored"', 'Veröffentlichung innerhalb von 10 Werktagen nach Freigabe des Textes'],
    volumeTitle: 'Umfang',
    volume: 'Höchstens ein bis zwei gesponserte Artikel pro Monat.',
    reviewTitle: 'Text und Dauer',
    review:
      'Jeder Text, auch wenn er vom Werbetreibenden geliefert wird, wird gegengelesen. Ein qualitativ schlechter oder irreführender Text kann abgelehnt werden. Der Artikel bleibt gemäß Vertrag online, sofern keine gesetzliche Pflicht zur Entfernung besteht.',
    billingTitle: 'Abrechnung',
    billing: 'Die Abrechnung erfolgt durch Sauvtek SARL. Zahlungen außerhalb einer Rechnung werden nicht angenommen.',
    contactTitle: 'Kontakt',
    contactIntro:
      'Für eine Anfrage zu einem gesponserten Artikel schreiben Sie an die Kontaktadresse der Website. Die Abrechnung übernimmt Sauvtek SARL.',
    contactMailLabel: MAIL,
    formLabel: 'Kontaktformular',
    formHref: '/de/kontakt/',
    legalLabel: 'Impressum',
    legalHref: '/de/impressum/',
  },
  nl: {
    title: 'Adverteren / Partnerschappen — 1 pièce 1 ampoule',
    description:
      'Het gesponsorde artikel op 1 pièce 1 ampoule kost 150 € excl. btw. Linkbeleid (rel="sponsored"), facturatie door Sauvtek SARL, contact contact@1piece1ampoule.fr.',
    kicker: 'Partnerschappen',
    h1: 'Adverteren / Partnerschappen',
    lead:
      '1 pièce 1 ampoule publiceert onafhankelijke verlichtingsgidsen. Aanvragen voor gesponsorde artikelen worden behandeld door Sauvtek SARL, uitgever van de site. Deze pagina beschrijft het aanbod, het linkbeleid en het contact.',
    offerTitle: 'Wat we aanbieden',
    offer: [
      'Een gesponsord artikel, als zodanig aangeduid, geschreven of nagelezen door de redactie, over verlichting (lampen, armaturen, installatie en nauw verwante toepassingen).',
      'Het gesponsorde artikel kost 150 € exclusief btw. Ze kunnen per format verschillen en ook via bemiddelingsplatforms worden besproken.',
      'Dit aanbod staat los van affiliateprogramma’s (Amazon, Awin) en van de pagina „Een product aanbieden om te testen”, die gaat over productleningen voor tests.',
    ],
    charterTitle: 'Beleid voor gesponsorde links',
    linksTitle: 'Links',
    links:
      'Elke betaalde link draagt het attribuut rel="sponsored". Het aantal links en de ankerteksten worden vooraf afgesproken. Een overgeoptimaliseerd anker dat de tekst onnatuurlijk maakt, wordt geweigerd of herformuleerd.',
    mentionTitle: 'Vermelding',
    mention:
      'Elk betrokken artikel draagt bovenaan, ook goed leesbaar op mobiel, de vermelding „Gesponsord artikel” gevolgd door de naam van de adverteerder.',
    themesTitle: 'Aanvaarde thema’s',
    themes:
      'Enkel het thema van de site, of een duidelijk aanverwant onderwerp: verlichting, lampen, armaturen, installatieaccessoires en rechtstreeks daarmee samenhangend huishoudelijk gebruik.',
    refuseTitle: 'Systematische weigering',
    refuse:
      'Casino’s en weddenschappen, crypto en twijfelachtige trading, CBD, twijfelachtige gezondheidsclaims of geneesmiddelen, content voor volwassenen, leningen of herfinanciering, waarzeggerij, haatzaaiende of politieke content, en merkimpersonatie.',
    extraRules: ['1 tot 2 links, allemaal met rel="sponsored"', 'Publicatie binnen 10 werkdagen na goedkeuring van de tekst'],
    volumeTitle: 'Volume',
    volume: 'Maximaal één à twee gesponsorde artikelen per maand.',
    reviewTitle: 'Tekst en duur',
    review:
      'Elke tekst, ook als die door de adverteerder wordt aangeleverd, wordt nagelezen. Een tekst van slechte kwaliteit of die misleidend is, kan worden geweigerd. Het artikel blijft online volgens het contract, tenzij een wettelijke verplichting tot verwijdering geldt.',
    billingTitle: 'Facturatie',
    billing: 'De facturatie gebeurt door Sauvtek SARL. Betalingen buiten een factuur worden niet aanvaard.',
    contactTitle: 'Contact',
    contactIntro:
      'Voor een vraag over een gesponsord artikel schrijft u naar het contactadres van de site. De facturatie verloopt via Sauvtek SARL.',
    contactMailLabel: MAIL,
    formLabel: 'contactformulier',
    formHref: '/nl/contact/',
    legalLabel: 'Colofon',
    legalHref: '/nl/colofon/',
  },
  es: {
    title: 'Anunciar / Colaboraciones — 1 pièce 1 ampoule',
    description:
      'El artículo patrocinado en 1 pièce 1 ampoule cuesta 150 € + IVA. Política de enlaces (rel="sponsored"), facturación por Sauvtek SARL, contacto contact@1piece1ampoule.fr.',
    kicker: 'Colaboraciones',
    h1: 'Anunciar / Colaboraciones',
    lead:
      '1 pièce 1 ampoule publica guías de iluminación independientes. Las solicitudes de artículos patrocinados las gestiona Sauvtek SARL, editora del sitio. Esta página describe la oferta, la política de enlaces y el contacto.',
    offerTitle: 'Qué se propone',
    offer: [
      'Un artículo patrocinado, identificado como tal, redactado o revisado por la redacción, sobre iluminación (bombillas, luminarias, instalación y usos cercanos).',
      'El artículo patrocinado cuesta 150 € + IVA. Pueden variar según el formato y también pactarse a través de plataformas intermediarias.',
      'Esta oferta es distinta de la afiliación (Amazon, Awin) y de la página «Proponer un producto para probarlo», que se refiere a cesiones de productos para pruebas.',
    ],
    charterTitle: 'Política de enlaces patrocinados',
    linksTitle: 'Enlaces',
    links:
      'Cada enlace de pago lleva el atributo rel="sponsored". El número de enlaces y las áncoras se acuerdan de antemano. Un ancla sobreoptimizada que haga el texto artificial se rechaza o se reformula.',
    mentionTitle: 'Mención',
    mention:
      'Cada artículo concernido lleva, al inicio y de forma legible en el móvil, la mención «Artículo patrocinado» seguida del nombre del anunciante.',
    themesTitle: 'Temas aceptados',
    themes:
      'Únicamente la temática del sitio, o un ámbito claramente próximo: iluminación, bombillas, luminarias, accesorios de instalación y usos domésticos directamente relacionados.',
    refuseTitle: 'Rechazo sistemático',
    refuse:
      'Casinos y apuestas, cripto y trading dudoso, CBD, salud dudosa o medicamentos, contenido para adultos, préstamos o reunificación de deudas, videncia, contenidos de odio o políticos, y usurpación de marca.',
    extraRules: ['1 a 2 enlaces, todos con rel="sponsored"', 'Publicación en un plazo de 10 días laborables tras la validación del texto'],
    volumeTitle: 'Volumen',
    volume: 'Como máximo uno o dos artículos patrocinados al mes.',
    reviewTitle: 'Texto y duración',
    review:
      'Todo texto, aunque lo aporte el anunciante, se revisa. Un texto de mala calidad o engañoso puede rechazarse. El artículo permanece en línea según el contrato, salvo obligación legal de retirada.',
    billingTitle: 'Facturación',
    billing: 'La facturación la realiza Sauvtek SARL. No se acepta ningún pago fuera de factura.',
    contactTitle: 'Contacto',
    contactIntro:
      'Para una solicitud de artículo patrocinado, escriba a la dirección de contacto del sitio. La facturación corre a cargo de Sauvtek SARL.',
    contactMailLabel: MAIL,
    formLabel: 'formulario de contacto',
    formHref: '/es/contacto/',
    legalLabel: 'Aviso legal',
    legalHref: '/es/aviso-legal/',
  },
  it: {
    title: 'Annunciare / Partnership — 1 pièce 1 ampoule',
    description:
      'L’articolo sponsorizzato su 1 pièce 1 ampoule costa 150 € + IVA. Policy dei link (rel="sponsored"), fatturazione a cura di Sauvtek SARL, contatto contact@1piece1ampoule.fr.',
    kicker: 'Partnership',
    h1: 'Annunciare / Partnership',
    lead:
      '1 pièce 1 ampoule pubblica guide all’illuminazione indipendenti. Le richieste di articoli sponsorizzati sono gestite da Sauvtek SARL, editrice del sito. Questa pagina descrive l’offerta, la policy dei link e il contatto.',
    offerTitle: 'Cosa si propone',
    offer: [
      'Un articolo sponsorizzato, identificato come tale, redatto o riletto dalla redazione, sul tema dell’illuminazione (lampadine, apparecchi, installazione e usi strettamente correlati).',
      'L’articolo sponsorizzato costa 150 € + IVA. Possono variare in base al formato e essere discusse anche tramite piattaforme di intermediazione.',
      'Questa offerta è distinta dall’affiliazione (Amazon, Awin) e dalla pagina «Proporre un prodotto da testare», che riguarda i prestiti di prodotti per i test.',
    ],
    charterTitle: 'Policy dei link sponsorizzati',
    linksTitle: 'Link',
    links:
      'Ogni link a pagamento reca l’attributo rel="sponsored". Il numero di link e le ancore sono concordati in anticipo. Un’ancora sovra-ottimizzata che renderebbe il testo innaturale viene rifiutata o riformulata.',
    mentionTitle: 'Menzione',
    mention:
      'Ogni articolo interessato riporta, in apertura e in modo leggibile su mobile, la dicitura «Articolo sponsorizzato» seguita dal nome dell’inserzionista.',
    themesTitle: 'Temi accettati',
    themes:
      'Solo la tematica del sito, o un ambito chiaramente affine: illuminazione, lampadine, apparecchi, accessori di installazione e usi domestici direttamente collegati.',
    refuseTitle: 'Rifiuto sistematico',
    refuse:
      'Casinò e scommesse, cripto e trading dubbi, CBD, salute dubbia o farmaci, contenuti per adulti, prestiti o consolidamento debiti, cartomanzia, contenuti d’odio o politici, e usurpazione di marchio.',
    extraRules: ['Da 1 a 2 link, tutti con rel="sponsored"', 'Pubblicazione entro 10 giorni lavorativi dalla convalida del testo'],
    volumeTitle: 'Volume',
    volume: 'Al massimo uno o due articoli sponsorizzati al mese.',
    reviewTitle: 'Testo e durata',
    review:
      'Ogni testo, anche se fornito dall’inserzionista, viene riletto. Un testo di scarsa qualità o fuorviante può essere rifiutato. L’articolo resta online secondo il contratto, salvo obbligo legale di rimozione.',
    billingTitle: 'Fatturazione',
    billing: 'La fatturazione è intestata a Sauvtek SARL. Non si accettano pagamenti fuori fattura.',
    contactTitle: 'Contatto',
    contactIntro:
      'Per una richiesta di articolo sponsorizzato, scrivete all’indirizzo di contatto del sito. La fatturazione è a cura di Sauvtek SARL.',
    contactMailLabel: MAIL,
    formLabel: 'modulo di contatto',
    formHref: '/it/contatti/',
    legalLabel: 'Note legali',
    legalHref: '/it/note-legali/',
  },
};
