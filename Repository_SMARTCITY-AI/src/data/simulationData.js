export const GAUGE_META = [
  {
    key: 'autonomy',
    label: 'Autonomie',
    description: 'Indépendance technique et maîtrise des outils du lycée.',
    color: '#1b5e3a',
  },
  {
    key: 'budget',
    label: 'Budget',
    description: 'Marge financière restante pour les projets pédagogiques.',
    color: '#e07a24',
  },
  {
    key: 'ecology',
    label: 'Écologie',
    description: 'Réduction de l’empreinte matérielle et des déchets électroniques.',
    color: '#4c9a2a',
  },
  {
    key: 'inclusion',
    label: 'Inclusion',
    description: 'Accessibilité et continuité d’usage pour tous les élèves et équipes.',
    color: '#2577a8',
  },
];

export const SIMULATION_SCENARIOS = [
  {
    id: 'hardware',
    stepNumber: 1,
    stepLabel: 'Matériel',
    title: 'Matériel : Que faire de nos anciens ordinateurs ?',
    context:
      'Vingt postes fixes du lycée arrivent en fin de support constructeur. Les vieux ordinateurs dorment dans un placard… Que décidez-vous ?',
    tip: 'Prolonger la vie d’un ordinateur de 3 ans réduit fortement son empreinte carbone sur tout son cycle de vie.',
    choices: [
      {
        id: 'buy_new',
        label: 'Acheter des appareils neufs',
        summary: 'Équiper rapidement les classes avec un renouvellement complet.',
        iconType: 'laptop-new',
        deltas: { autonomy: 0, budget: -25, ecology: -15, inclusion: 10 },
        explanation:
          'Le parc est immédiatement homogène et accessible à tous, mais l’investissement pèse lourdement sur le budget et la fabrication de machines neuves alourdit fortement le bilan écologique.',
        nextAction:
          'Auditer les usages réels des salles avant tout futur achat et prévoir une filière de réemploi pour les anciens postes.',
      },
      {
        id: 'test_linux',
        label: 'Tester Linux sur un appareil',
        summary: 'Installer une distribution libre légère sur un poste témoin pour vérifier logiciels et périphériques.',
        iconType: 'linux-test',
        illuminatesWorkshop: true,
        deltas: { autonomy: 15, budget: -5, ecology: 10, inclusion: 5 },
        explanation:
          'L’atelier du village s’illumine ! Un simple essai ciblé prouve que les anciens ordinateurs restent rapides avec un système libre, tout en limitant les risques techniques et financiers.',
        nextAction:
          'Monter un atelier pilote avec un enseignant référent et deux élèves éco-délégués pour valider imprimantes, TBI et ENT sur le poste test.',
      },
      {
        id: 'reuse_old',
        label: 'Réemployer les anciens',
        summary: 'Reconditionner les postes existants et adapter les usages légers aux appareils disponibles.',
        iconType: 'reuse',
        deltas: { autonomy: 5, budget: 10, ecology: 20, inclusion: 5 },
        explanation:
          'Vous évitez un achat coûteux et réduisez massivement l’impact environnemental. Il faudra toutefois accompagner les équipes sur les postes aux performances modestes.',
        nextAction:
          'Organiser un inventaire des composants (RAM, SSD) avec le club informatique pour remettre en service les postes les plus fiables.',
      },
    ],
  },
  {
    id: 'licenses',
    stepNumber: 2,
    stepLabel: 'Licences',
    title: 'Licences : Quel choix pour vos logiciels ?',
    context:
      'Les licences bureautiques et pédagogiques arrivent à échéance avec une hausse tarifaire de 25 %. Comment équiper les postes du lycée ?',
    tip: 'Les formats ouverts (ODT, PDF, CSV) garantissent que les travaux des élèves restent lisibles dans le temps.',
    choices: [
      {
        id: 'renew_current',
        label: 'Renouveler la suite actuelle',
        summary: 'Conserver les habitudes existantes malgré des coûts récurrents élevés.',
        iconType: 'proprietary',
        deltas: { autonomy: -10, budget: -15, ecology: 0, inclusion: 5 },
        explanation:
          'Les habitudes des usagers restent intactes à court terme, mais le lycée reste dépendant des hausses tarifaires et voit sa marge budgétaire diminuer.',
        nextAction:
          'Activer systématiquement l’enregistrement en formats ouverts dans les paramètres par défaut pour préparer une future transition.',
      },
      {
        id: 'test_libre',
        label: 'Tester une suite libre',
        summary: 'Déployer une suite bureautique libre sur une classe pilote et gagner en indépendance.',
        iconType: 'libre-suite',
        deltas: { autonomy: 15, budget: 10, ecology: 0, inclusion: 5 },
        explanation:
          'Le lycée réduit ses dépenses de licences et reprend la main sur ses outils. Les élèves peuvent installer exactement les mêmes logiciels gratuitement chez eux.',
        nextAction:
          'Partager une fiche mémo de 10 minutes aux enseignants et installer la suite libre sur les postes en libre-service du CDI.',
      },
      {
        id: 'coexist',
        label: 'Faire cohabiter les deux',
        summary: 'Maintenir un socle minimal propriétaire tout en introduisant progressivement des outils libres.',
        iconType: 'coexist',
        deltas: { autonomy: 5, budget: -5, ecology: 0, inclusion: 10 },
        explanation:
          'La transition douce rassure tous les profils et assure une continuité maximale pour les examens, au prix d’une double maintenance modérée.',
        nextAction:
          'Définir un calendrier semestriel pour basculer les usages courants vers le libre tout en conservant un poste dédié aux logiciels spécifiques.',
      },
    ],
  },
  {
    id: 'platform',
    stepNumber: 3,
    stepLabel: 'Plateforme',
    title: 'Plateforme : Où héberger les cours et les données ?',
    context:
      'Un éditeur propose une plateforme tout-en-un attractive mais fermée, où l’export des ressources pédagogiques est complexe. Quelle stratégie adopter ?',
    tip: 'Pouvoir exporter ses cours et données sans friction est la clé contre l’enfermement numérique.',
    choices: [
      {
        id: 'keep_single',
        label: 'Conserver la plateforme unique',
        summary: 'Rester sur la solution clé en main existante sans changer les routines.',
        iconType: 'single-cloud',
        deltas: { autonomy: -10, budget: 0, ecology: 0, inclusion: 5 },
        explanation:
          'L’accès reste familier pour la communauté éducative, mais l’établissement accentue sa dépendance à un fournisseur unique pour l’hébergement et les évolutions.',
        nextAction:
          'Vérifier les clauses contractuelles de réversibilité et lancer une sauvegarde locale trimestrielle des supports de cours.',
      },
      {
        id: 'test_interoperable',
        label: 'Tester une solution interopérable',
        summary: 'Expérimenter une plateforme reposant sur des standards ouverts et hébergée en souveraineté.',
        iconType: 'interoperable',
        deltas: { autonomy: 15, budget: -5, ecology: 0, inclusion: 5 },
        explanation:
          'En choisissant des standards ouverts, le lycée protège les données des élèves et reste libre de changer d’hébergeur sans perdre ses contenus.',
        nextAction:
          'Tester la connexion unique (SSO académique) et la compatibilité des quiz avec une équipe pédagogique volontaire.',
      },
      {
        id: 'test_export',
        label: 'Tester l’export avant toute migration',
        summary: 'Vérifier concrètement la récupération complète des cours et fichiers avant de décider.',
        iconType: 'export-check',
        deltas: { autonomy: 10, budget: 5, ecology: 0, inclusion: 0 },
        explanation:
          'Démarche prudente et méthodique : vous évitez les mauvaises surprises techniques, économisez du temps d’équipe et reprenez le contrôle de vos archives.',
        nextAction:
          'Réaliser un test d’export complet sur une matière pilote et documenter la procédure pour l’ensemble de l’établissement.',
      },
    ],
  },
];
