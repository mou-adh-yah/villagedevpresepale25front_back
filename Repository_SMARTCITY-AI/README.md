# Le Village Résistant — Frontend

Application web éducative de l’**Équipe Carbonari** autour de la démarche **NIRD** (Numérique Inclusif, Responsable et Durable).

- **Responsable frontend** : Mouadh Yahya Haibou
- **Branche** : `feature/frontend`
- **Technologies** : React 19, Vite 6, JavaScript, HTML sémantique, CSS responsive, React Router, Supabase Auth (`@supabase/supabase-js`)

---

## Commandes de lancement

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer l’environnement

Copier le fichier d’exemple et adapter les variables :

```bash
cp .env.example .env
```

Variables disponibles dans `.env` :

- `VITE_API_BASE_URL` : URL de base du backend Node.js **sans `/api`** (ex. `http://localhost:3000`).
- `VITE_SUPABASE_URL` : URL du projet Supabase pour la connexion de l’équipe de modération.
- `VITE_SUPABASE_PUBLISHABLE_KEY` : clé publique (publishable / anon) Supabase.
- `VITE_USE_MOCKS` : mettre `true` pour utiliser les données simulées locales conformes au contrat d’API (utilisé automatiquement si `VITE_API_BASE_URL` est vide).

### 3. Lancer le serveur de développement

```bash
npm run dev
```

L’application est accessible par défaut sur `http://localhost:5173`.

### 4. Lancer les tests et la compilation de production

```bash
npm test
npm run build
npm run preview
```

---

## Écrans réalisés

1. **Accueil (`/`)** : titre « Ton lycée peut-il tenir tête à Goliath ? », illustration du village, bouton « Défendre mon village », accès aux potions NIRD et aux expériences des écoles.
2. **Simulation (`/simulation`)** : trois situations dans l’ordre (`Matériel` → `Licences` → `Plateforme`), trois choix par situation, progression, quatre jauges animées (`Autonomie`, `Budget`, `Écologie`, `Inclusion`), variations en texte, explication et action concrète après clic sur « Voir les conséquences », et atelier du village qui s’illumine lors du test de Linux.
3. **Bilan (`/bilan`)** : récapitulatif des décisions, quatre scores finaux, première action concrète recommandée et bouton « Rejouer ».
4. **Les potions NIRD (`/potions`)** : fiches filtrables par pilier (`Tous`, `Inclusion`, `Responsabilité`, `Durabilité`) sur le réemploi, les logiciels libres et la maîtrise des données, avec action, pilier NIRD et ressource utile.
5. **Expériences des écoles (`/experiences`)** : liste publique des retours approuvés (triés par `createdAt` décroissant) et formulaire de soumission avec états de chargement, liste vide, erreur, validation par champ et confirmation.
6. **Modération (`/moderation`)** : connexion de l’équipe avec Supabase Auth, liste des contributions en attente (`GET /api/admin/experiences`) et actions « Approuver » / « Refuser » (`PATCH /api/admin/experiences/:id`).

---

## Architecture du code

```text
src/
├── components/
│   ├── AppLayout.jsx            # Barre latérale responsive, bannière, pied de page
│   ├── GaugesPanel.jsx          # Affichage animé des 4 jauges et deltas
│   └── VillageIllustrations.jsx # Logo, roue NIRD, atelier du village interactif
├── context/
│   └── SimulationContext.jsx    # État de la simulation et règle d'application unique
├── data/
│   ├── potionsData.js           # Données des potions NIRD
│   └── simulationData.js        # Scénarios, choix et deltas conformes au contrat
├── pages/
│   ├── HomePage.jsx
│   ├── SimulationPage.jsx
│   ├── BilanPage.jsx
│   ├── PotionsPage.jsx
│   ├── ExperiencesPage.jsx
│   └── ModerationPage.jsx
├── services/
│   ├── apiClient.js             # Client HTTP isolé + mode simulé conforme au contrat
│   └── supabaseClient.js        # Initialisation Supabase Auth
├── styles/
│   ├── tokens.css               # Palette crème, vert forêt, terre cuite
│   └── global.css               # Mise en page responsive et prefers-reduced-motion
└── utils/
    ├── simulationEngine.js      # Calcul des scores (départ à 50, bornes [0, 100])
    └── validation.js            # Validation du formulaire de contribution
```

---

## Crédits des ressources visuelles

- **Illustrations du village, de la bannière et des potions NIRD** (`public/images/*.jpg`) : créations visuelles originales générées pour *Le Village Résistant* (Équipe Carbonari, 2026).
- **Composants vectoriels** (`VillageIllustrations.jsx`) : logo du village, roue NIRD, atelier interactif du village et vignettes de choix réalisés en SVG par l’Équipe Carbonari.
- **Icônes** : [Lucide Icons](https://lucide.dev/) (licence ISC).
- **Typographies** : *Fraunces* et *Plus Jakarta Sans* (Google Fonts, licence SIL Open Font).
