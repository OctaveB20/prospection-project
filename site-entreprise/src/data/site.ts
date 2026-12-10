// Contenu du site Next On The Web, repris du brief du 10/12/2026.
// Règle : tout ce qui n'est pas décidé reste un placeholder visible entre crochets, rien d'inventé.

export const ENTREPRISE = {
  nom: 'Next On The Web',
  baseline: 'Sites vitrines pour commerces de quartier',
  fondateur: 'Octave',
  ville: 'Paris',
  telephone: '[téléphone]',
  email: '[email]',
  siret: '[SIRET]',
  adresse: '[adresse]',
  statut: 'Micro-entreprise (en cours de création)',
  delai: '[délai de mise en ligne]',
  tva: '[régime TVA]',
  rappel: '[délai de rappel]',
};

// Démos types. Aujourd'hui sur Cloudflare Pages ; à terme sur demo.nextontheweb.fr/<metier>.
export const DEMOS_URL = 'https://prospection-project.pages.dev';

export type Paiement = 'annuel' | 'mensuel';

export const FORMULES = [
  {
    id: 'basique',
    nom: 'Basique',
    pour: 'Une page claire pour être trouvé et contacté.',
    annuel: { premiere: 490, ensuite: 240 },
    mensuel: 39,
    points: ['1 page', 'Galerie de 15 photos', '1 module métier au choix', 'Lien vers votre fiche Google', '1 petite modification par mois', 'Rapport de visites trimestriel'],
  },
  {
    id: 'plus',
    nom: 'Plus',
    pour: 'Le bon équilibre pour recevoir des demandes et des réservations.',
    recommandee: 'Recommandée pour les artisans et restaurants',
    annuel: { premiere: 790, ensuite: 348 },
    mensuel: 69,
    points: ["Jusqu'à 4 pages", 'Galerie de 30 photos', '2 modules métier au choix', 'Produits ou services détaillés', 'Français + anglais', 'Fiche Google optimisée', '2 modifications par mois', 'Rapport de visites trimestriel'],
  },
  {
    id: 'premium',
    nom: 'Premium',
    pour: 'Tout compris, avec un suivi mensuel prioritaire.',
    annuel: { premiere: 1290, ensuite: 588 },
    mensuel: 109,
    points: ["Jusqu'à 6 pages", 'Galerie illimitée', 'Tous les modules utiles', 'Français + anglais + 1 langue', 'Fiche Google optimisée et gérée chaque mois', 'Précommande / click & collect', 'Modifications illimitées et prioritaires', 'Rapport de visites mensuel'],
  },
] as const;

export const TABLEAU = [
  { libelle: 'Pages', valeurs: ['1', "Jusqu'à 4", "Jusqu'à 6"] },
  { libelle: 'Galerie photos', valeurs: ['15 photos', '30 photos', 'Illimitée'] },
  { libelle: 'Réseaux sociaux, avis Google, appel, itinéraire, contact', valeurs: [true, true, true] },
  { libelle: 'Visible sur Google dans votre quartier', valeurs: [true, true, true] },
  { libelle: 'Modules métier (carte/menu, tarifs, devis, bouton réservation)', valeurs: ['1 au choix', '2 au choix', 'Tous les utiles'] },
  { libelle: 'Produits / services détaillés', valeurs: [false, true, true] },
  { libelle: 'Langues', valeurs: ['FR', 'FR + EN', 'FR + EN + 1'] },
  { libelle: 'Fiche Google', valeurs: ['Lien', 'Optimisée', 'Optimisée + gérée chaque mois'] },
  { libelle: 'Modifications', valeurs: ['1 petite / mois', '2 / mois', 'Illimitées, prioritaires'] },
  { libelle: 'Précommande / click & collect', valeurs: [false, false, true] },
  { libelle: 'Rapport de visites', valeurs: ['Trimestriel', 'Trimestriel', 'Mensuel'] },
] as const;

export const HORS_OFFRE = ['Boutique en ligne complète', 'Création de logo', 'Photos professionnelles', 'Blog', 'Application mobile'];

// Ce que le commerçant paie déjà (comparaison autorisée ; jamais avec une agence).
export const DEJA_PAYE = [
  { outil: 'Planity', prix: '39 à 79 € HT/mois', ce: 'un agenda et une page Planity, pas un vrai site', source: 'Comparatif Booksy', url: 'https://biz.booksy.com/fr-fr/comparison/planity-comparison' },
  { outil: 'Kouver (restaurants)', prix: '119 € HT/mois', ce: 'réservation, menu et site', source: 'Shine [lien et année à compléter]', url: null },
];

// Statistiques : BrightLocal, Consumer Search Behavior 2026, panel de consommateurs américains.
export const SOURCE_BRIGHTLOCAL = {
  nom: 'BrightLocal, Consumer Search Behavior 2026',
  precision: 'panel de consommateurs américains',
  url: 'https://www.brightlocal.com/resources/local-seo-statistics/',
};
export const CONSTAT = [
  { chiffre: '73 %', texte: 'des recherches de commerces locaux commencent sur un téléphone.' },
  { chiffre: '72 %', texte: 'des clients regardent 3 commerces ou moins avant de choisir.' },
  { chiffre: '75 %', texte: 'se décident en moins de 30 minutes, 28 % en moins de 5 minutes.' },
];

export const DIFFERENCES = [
  { titre: 'Vous voyez votre site avant de payer', texte: 'Après un premier échange, on construit une première version de votre site, gratuite et sans engagement. Vous payez seulement à la mise en ligne.', icone: 'oeil' },
  { titre: 'Visible sur Google dans votre quartier', texte: 'Référencement local et lien avec votre fiche Google, inclus dans toutes les formules.', icone: 'carte' },
  { titre: 'Pensé pour le téléphone', texte: "La plupart de vos clients vous cherchent sur mobile : le site est d'abord fait pour eux.", icone: 'mobile' },
  { titre: "On s'occupe de tout", texte: 'Hébergement, nom de domaine, modifications chaque mois. Vous n’avez rien à apprendre.', icone: 'main' },
  { titre: 'Vos outils actuels restent', texte: 'Planity, TheFork, Zenchef : on ajoute votre bouton de réservation sur le site, rien ne change pour vous.', icone: 'lien' },
  { titre: 'Pas de bandeau cookies', texte: 'Statistiques de visite sans cookies, et un rapport de visites inclus.', icone: 'bouclier' },
  { titre: 'Un interlocuteur à Paris', texte: 'Vous parlez toujours à la même personne, pas à un centre d’appels.', icone: 'personne' },
];

export const ETAPES = [
  { titre: 'On échange', texte: 'Par téléphone ou en boutique, sur votre commerce et vos clients.' },
  { titre: 'Votre première version, gratuite', texte: 'On construit votre site avec vos horaires, vos services et vos avis. Vous la regardez, sans engagement.' },
  { titre: 'Vous validez, on met en ligne', texte: 'Nom de domaine, fiche Google, statistiques. Vous payez à ce moment-là.' },
  { titre: "On s'en occupe chaque mois", texte: 'Modifications, hébergement, rapport de visites.' },
];

// Pages métier. Démos types : seules fleuriste et caviste existent aujourd'hui.
export const METIERS = [
  {
    slug: 'artisans',
    nom: 'Artisans',
    exemples: 'plombier, électricien, menuisier',
    titre: 'Un site qui vous fait appeler en premier',
    intro: "En cas d'urgence, le client appelle le premier artisan sérieux qu'il trouve sur son téléphone. Votre site lui montre vos services, votre zone et vos avis, avec un bouton d'appel toujours visible.",
    besoins: ['Être appelé en premier en cas d’urgence', 'Recevoir des demandes de devis précises', 'Montrer vos services, votre zone et vos avis Google'],
    modules: ['Formulaire de demande de devis', 'Services détaillés', 'Bouton d’appel fixe sur mobile'],
    formule: 'plus',
    conseil: 'Plus : formulaire de devis + services détaillés',
    calcul: { metier: 'artisan' },
    demos: [],
  },
  {
    slug: 'restaurants',
    nom: 'Restaurants',
    exemples: 'bistrot, brasserie, restaurant de quartier',
    titre: 'Votre menu lisible sur téléphone, vos réservations en direct',
    intro: 'Vos clients veulent voir la carte, les horaires et réserver en deux gestes. On met votre menu en ligne, votre bouton TheFork ou Zenchef, et une version anglaise pour les touristes.',
    besoins: ['Un menu lisible sur mobile', 'Un bouton « Réserver » (TheFork, Zenchef…)', 'Une version anglaise pour les touristes'],
    modules: ['Carte / menu', 'Bouton de réservation', 'Version anglaise (Plus)'],
    formule: 'plus',
    conseil: 'Basique (menu) ou Plus (menu + réservation + anglais)',
    calcul: { metier: 'restaurant' },
    demos: [],
  },
  {
    slug: 'boutiques',
    nom: 'Boutiques',
    exemples: 'fleuriste, caviste, épicerie fine',
    titre: 'Montrez votre sélection et faites venir en boutique',
    intro: 'Vos clients cherchent « fleuriste » ou « caviste » près de chez eux. Votre site montre votre sélection, vos horaires et vos événements, et les guide jusqu’à votre porte.',
    besoins: ['Montrer votre sélection', 'Horaires à jour et itinéraire', 'Annoncer vos événements (dégustations, ateliers)'],
    modules: ['Tarifs ou carte', 'Événements à venir', 'Formulaire de devis (mariages, coffrets)'],
    formule: 'basique',
    conseil: 'Basique ou Plus',
    calcul: { metier: 'caviste' },
    demos: ['fleuriste', 'caviste'],
  },
  {
    slug: 'coiffeurs',
    nom: 'Coiffeurs et instituts',
    exemples: 'coiffeur, barbier, institut de beauté',
    titre: 'Votre vitrine à vous, en plus de Planity',
    intro: "Planity gère vos rendez-vous, mais ce n'est pas votre site. On vous donne une vitrine à votre nom, avec votre galerie de réalisations et votre bouton Planity.",
    besoins: ['Garder votre prise de rendez-vous Planity', 'Montrer vos réalisations', 'Être trouvé sur Google à votre nom'],
    modules: ['Bouton Planity', 'Galerie de réalisations', 'Tarifs'],
    formule: 'basique',
    conseil: 'Basique + bouton Planity',
    calcul: { metier: 'coiffeur' },
    demos: [],
  },
] as const;

export const DEMOS = [
  { id: 'fleuriste', metier: 'Fleuriste', lieu: 'Montmartre', nom: 'Atelier Pétale', url: `${DEMOS_URL}/atelier-petale/`, image: 'exemples/fleuriste.webp' },
  { id: 'caviste', metier: 'Caviste', lieu: 'Batignolles', nom: 'Vins & Sarments', url: `${DEMOS_URL}/vins-et-sarments/`, image: 'exemples/caviste.webp' },
  { id: 'artisan', metier: 'Artisan', lieu: null, nom: null, url: null, image: null },
  { id: 'restaurant', metier: 'Restaurant', lieu: null, nom: null, url: null, image: null },
  { id: 'coiffeur', metier: 'Coiffeur', lieu: null, nom: null, url: null, image: null },
];

// Calculateur « clients pour rembourser le site » : prix ÷ (panier moyen × marge).
// Valeurs par défaut = estimations modifiables par le commerçant.
// Artisan et caviste viennent du brief, restaurant de l'exemple de CLAUDE.md ;
// fleuriste et coiffeur : estimations à valider en phase 0.
export const CALCUL_METIERS = [
  { id: 'artisan', nom: 'Artisan (plombier, électricien…)', panier: 180, marge: 60 },
  { id: 'restaurant', nom: 'Restaurant', panier: 25, marge: 30 },
  { id: 'caviste', nom: 'Caviste', panier: 35, marge: 40 },
  { id: 'fleuriste', nom: 'Fleuriste', panier: 45, marge: 40 },
  { id: 'coiffeur', nom: 'Coiffeur / institut', panier: 40, marge: 50 },
];

export const FAQ = [
  { q: 'Je dois payer pour voir la première version ?', r: 'Non. Vous ne payez qu’à la mise en ligne.' },
  { q: 'Je garde Planity, TheFork ou Zenchef ?', r: 'Oui. On ajoute simplement votre bouton de réservation sur votre site.' },
  { q: 'Qui fournit les photos ?', r: 'Vous, ou on utilise des visuels libres de droits adaptés à votre métier. Les photos professionnelles ne sont pas incluses.' },
  { q: 'Je peux demander des modifications ?', r: 'Oui : 1 par mois en Basique, 2 en Plus, illimitées en Premium.' },
  { q: 'Le site m’appartient-il ? Que se passe-t-il si j’arrête ?', r: '[À COMPLÉTER selon le contrat]' },
  { q: 'Combien de temps pour être en ligne ?', r: '[À COMPLÉTER]' },
  { q: 'Je n’y connais rien en informatique.', r: 'Vous n’avez rien à faire : on s’occupe de tout.' },
  { q: 'Pourquoi pas Wix ?', r: 'Si vous avez le temps de le faire vous-même, c’est une bonne option. On s’adresse à ceux qui préfèrent qu’on s’en occupe.' },
];

export const FAQ_PRIX = [
  { q: 'Quand est-ce que je paie ?', r: 'À la mise en ligne, par prélèvement SEPA, avec un engagement écrit au contrat. La première version est gratuite.' },
  { q: 'Quelle différence entre annuel et mensuel ?', r: 'En annuel, vous payez la première année tout compris, puis un renouvellement plus bas chaque année. En mensuel, pas de frais de création, avec un engagement de 12 mois.' },
  { q: 'La TVA est-elle incluse ?', r: '[régime TVA à compléter]' },
  { q: 'Et si j’ai besoin d’une boutique en ligne ?', r: 'La boutique en ligne complète n’est pas dans l’offre. Premium inclut la précommande et le click & collect.' },
];

export const prix = (n: number) => `${n.toLocaleString('fr-FR')} €`;
