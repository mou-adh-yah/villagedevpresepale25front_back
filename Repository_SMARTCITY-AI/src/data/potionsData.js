export const NIRD_PILLARS = [
  { id: 'all', label: 'Tous' },
  { id: 'Inclusion', label: 'Inclusion' },
  { id: 'Responsabilité', label: 'Responsabilité' },
  { id: 'Durabilité', label: 'Durabilité' },
];

export const POTIONS_DATA = [
  {
    id: 'reuse-hardware',
    title: 'Réemployer le matériel',
    shortSummary: 'Vérifier ce qui peut être réparé et prolonger la durée de vie des ordinateurs du lycée.',
    pillar: 'Durabilité',
    themeKey: 'reuse',
    image: '/images/potion-reuse.jpg',
    imageAlt: 'Ordinateur portable accompagné d’outils de réparation et d’un bac de réemploi',
    action:
      'Identifier 5 postes jugés obsolètes, ajouter de la RAM ou un SSD récupéré, et installer un système libre léger comme Linux Mint ou PrimTux.',
    resource: {
      label: 'Guide du reconditionnement en établissement scolaire (Collectif NIRD / ADEME)',
      url: 'https://nird.forge.apps.education.fr/',
      note: 'Démarche NIRD & fiches pratiques de réemploi',
    },
    steps: [
      'Recenser les ordinateurs stockés au lycée et tester leur alimentation et écran.',
      'Impliquer les élèves volontaires lors d’un atelier hebdomadaire encadré.',
      'Documenter chaque machine remise en route avec une étiquette de suivi.',
    ],
  },
  {
    id: 'open-source-software',
    title: 'Choisir des logiciels libres',
    shortSummary: 'Adopter des outils pédagogiques ouverts, gratuits pour les familles et pérennes.',
    pillar: 'Inclusion',
    themeKey: 'open_source',
    image: '/images/potion-libre.jpg',
    imageAlt: 'Ordinateur affichant du code libre entouré de livres et de feuillages',
    action:
      'Remplacer progressivement les suites propriétaires payantes par LibreOffice, GIMP, Audacity ou La Digitale, accessibles sans coût aux élèves chez eux.',
    resource: {
      label: 'La Forge des communs numériques éducatifs (Apps.education.fr)',
      url: 'https://apps.education.fr/',
      note: 'Services et logiciels libres portés par l’Éducation nationale',
    },
    steps: [
      'Activer l’enregistrement par défaut en formats ouverts (.odt, .ods, .pdf).',
      'Fournir aux élèves le même pack logiciel pour la maison et la classe.',
      'Mutualiser les supports de cours entre enseignants sur des formats libres.',
    ],
  },
  {
    id: 'data-sovereignty',
    title: 'Maîtriser ses données',
    shortSummary: 'Garder le contrôle sur les données scolaires, leur hébergement et leur export.',
    pillar: 'Responsabilité',
    themeKey: 'data',
    image: '/images/potion-data.jpg',
    imageAlt: 'Dossier doré sécurisé par un cadenas et entouré de feuilles vertes',
    action:
      'Vérifier la conformité RGPD des services utilisés, exiger un format d’export standard et privilégier les outils institutionnels souverains.',
    resource: {
      label: 'Référentiel RGPD et souveraineté numérique à l’école (CNIL / Éduscol)',
      url: 'https://www.cnil.fr/fr/education-et-numerique',
      note: 'Bonnes pratiques de protection des données des élèves',
    },
    steps: [
      'Cartographier les plateformes utilisées par les classes et leurs lieux d’hébergement.',
      'Tester l’export complet des cours et notes avant tout engagement pluriannuel.',
      'Sensibiliser les élèves à l’hygiène numérique et aux traces en ligne.',
    ],
  },
];
