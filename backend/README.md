# Le Village Résistant — API Carbonari

Responsable backend : Zekerya Weddou. Branche proposée : `feature/backend`.

## Installer et lancer

Depuis `projet_village/backend`, avec Node.js 22 ou supérieur et PowerShell.

```powershell
npm ci
Copy-Item .env.example .env
npm test
```

Dans `.env`, indiquez l’URL du projet Supabase, sa clé publique dans `SUPABASE_PUBLISHABLE_KEY` et sa clé secrète dans `SUPABASE_SECRET_KEY`. La clé privilégiée reste dans l’environnement de Node.js. Le serveur accepte aussi l’ancienne clé `service_role` dans cette variable. L’API Data de Supabase doit exposer le schéma `public`.

Appliquez la migration d’abord sur un projet Supabase de test. Avec `psql` installé, renseignez `VILLAGE_TEST_DATABASE_URL` dans votre session avec la chaîne de connexion du projet de test, puis exécutez la commande suivante. Vous pouvez aussi exécuter le fichier dans le SQL Editor de ce projet. Appliquez la même migration une seule fois sur chaque projet cible.

```powershell
psql "$env:VILLAGE_TEST_DATABASE_URL" -v ON_ERROR_STOP=1 -f ./supabase/migrations/20261201000100_create_experiences.sql
npm start
```

L’API écoute par défaut sur `http://localhost:3000`. Pour un frontend hébergé séparément, renseignez son origine exacte dans `FRONTEND_ORIGIN`, par exemple `http://localhost:5173` ou `https://village.example.org`. Incluez le port s’il fait partie de l’origine et omettez le slash final. Pour un déploiement sous la même origine, laissez cette variable vide si aucun accès inter-origines n’est nécessaire.

Dans le frontend, `VITE_API_BASE_URL` désigne l’URL de Node.js sans le suffixe `/api`. `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` désignent le même projet Supabase que le backend. Le frontend envoie le jeton de session Supabase Auth dans l’en-tête `Authorization: Bearer <access_token>` pour les routes de modération.

## Comptes de modération

Créez ou invitez les membres de l’équipe dans Supabase Auth et configurez le projet pour réserver les comptes à l’équipe. Accordez le droit de modération à un compte précis en exécutant cette requête dans le SQL Editor, avec son UUID Supabase Auth.

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"moderator":true}'::jsonb
where id = 'UUID_DU_COMPTE'::uuid
returning id;
```

Pour révoquer ce droit, retirez la clé `moderator` de `raw_app_meta_data`. L’API interroge Supabase Auth à chaque requête administrative et vérifie `app_metadata.moderator === true`. [Gestion des métadonnées Supabase](https://supabase.com/docs/guides/auth/managing-user-data)

## Contrat HTTP

Les quatre échanges complets figurent dans [examples/api.json](examples/api.json).

| Route | Résultat |
| --- | --- |
| `GET /api/experiences` | Contributions approuvées, de la plus récente à la plus ancienne |
| `POST /api/experiences` | Création publique avec réponse `201` et statut `pending` |
| `GET /api/admin/experiences` | Contributions en attente, avec `status` et `reviewedAt` |
| `PATCH /api/admin/experiences/:id` | Approbation ou refus d’une contribution en attente |

Les écritures acceptent du JSON UTF-8, jusqu’à 24 Kio. La soumission retire les espaces de bordure et compte les points de code Unicode. Le quota est de cinq tentatives de soumission par minute et par adresse de connexion, par processus Node.js. Derrière un proxy inverse, les clients qui partagent la même adresse de connexion Node.js partagent ce quota. Les déploiements derrière un proxy ou sur plusieurs instances peuvent appliquer un quota par client au point d’entrée.

Les erreurs ont la forme `{ "error": { "code": "...", "message": "...", "fields": { "...": "..." } } }`. Le champ `fields` est facultatif.

| HTTP | Code | Cas |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR` | Payload ou identifiant invalide |
| 401 | `UNAUTHENTICATED` | Session absente, invalide ou expirée |
| 403 | `FORBIDDEN` | Compte dépourvu du droit de modérer |
| 404 | `NOT_FOUND` | Route ou contribution introuvable |
| 409 | `ALREADY_REVIEWED` | Contribution déjà traitée |
| 429 | `RATE_LIMITED` | Quota atteint. L’en-tête `Retry-After` indique le délai en secondes |
| 500 | `INTERNAL_ERROR` | Échec interne |

## Données pour Mouadh

- [scenarios.v1.json](data/scenarios.v1.json) contient Matériel, Licences et Plateforme dans l’ordre de jeu. Chaque choix fournit ses quatre variations, une explication et une action à essayer.
- [fiches-nird.v1.json](data/fiches-nird.v1.json) contient les trois fiches Réemploi, Logiciels libres et Données.

React initialise les jauges à 50. À chaque confirmation, il applique une seule fois les quatre variations et borne les résultats entre 0 et 100. Budget représente la marge restante. « Rejouer » restaure les valeurs initiales et efface les choix confirmés. Les identifiants `-v1` permettent de référencer cette version des scénarios et des choix.

## Recette avant fusion

`npm test` applique la migration à un PostgreSQL de test en mémoire avec PGlite, puis vérifie les permissions, les contraintes, les parcours HTTP locaux, la double modération et le résultat du choix Linux. Le test simule la passerelle Data API et Supabase Auth.

1. Sur le projet Supabase de test, appliquer la migration, créer un compte modérateur et démarrer l’API avec les clés de test.
2. Soumettre une expérience, vérifier son absence côté public, puis l’approuver et vérifier sa publication. Refuser une seconde expérience et vérifier qu’elle reste invisible.
3. Vérifier les erreurs du formulaire, l’accès avec une session expirée et deux mises à jour simultanées de la même contribution. Les deux mises à jour doivent produire un `200` et un `409`.
4. Dans React, choisir Linux et vérifier les quatre jauges dans l’ordre Autonomie, Budget, Écologie, Inclusion. Les valeurs attendues sont 65, 45, 60 et 55. Terminer les trois scénarios, vérifier que « Rejouer » restaure les jauges à 50, puis parcourir l’interface sur mobile et au clavier.
