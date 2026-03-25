# AssurMoi - API de gestion de sinistres automobiles

API backend Node.js pour la gestion de sinistres automobiles, développée avec Express 5, Sequelize 6 et MariaDB.

## Stack technique

- **Node.js** (v24) + **Express 5**
- **Sequelize 6** ORM + **MariaDB**
- **express-validator** (validation des requêtes)
- **Swagger/OpenAPI 3.0** (documentation)
- **Docker Compose** (Node.js, MariaDB, Adminer, MailHog)

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et lancé

## Installation et lancement

```bash
# 1. Cloner le repo
git clone https://github.com/Syllatre/assurmoi_aimen_jerbi.git
cd assurmoi_aimen_jerbi

# 2. Créer le fichier .env
cp .env.example .env
```

Remplir le fichier `.env` :

```env
PORT=3000
DB_USERNAME=root
DB_PASSWORD=root
DB_NAME=assurmoidb
DB_HOST=db
DB_PORT=3306
```

```bash
# 3. Lancer les containers Docker
docker-compose up --build -d

# 4. Installer les dépendances (dans le container)
docker exec app-assurmoi-API-nodejs npm install

# 5. Lancer les migrations (création des tables)
docker exec app-assurmoi-API-nodejs npx sequelize-cli db:migrate

# 6. Lancer les seeders (données de test)
docker exec app-assurmoi-API-nodejs npx sequelize-cli db:seed:all
```

L'API est accessible sur `http://localhost:3000`.

## Services Docker

| Service | URL | Description |
|---------|-----|-------------|
| API Node.js | http://localhost:3000 | API REST |
| Swagger UI | http://localhost:3000/api-docs | Documentation interactive |
| Adminer | http://localhost:8080 | Client base de données |
| MailHog | http://localhost:8025 | Serveur mail de test |

## Documentation Swagger

La documentation complète de l'API est disponible sur :

```
http://localhost:3000/api-docs
```

Swagger UI permet de visualiser toutes les routes, les schemas, et de tester les requêtes directement depuis le navigateur.

### Récupérer le JSON OpenAPI

Le fichier JSON brut est disponible sur :

```
http://localhost:3000/api-docs.json
```

## Importer dans Postman

### Méthode 1 — Import via URL

1. Ouvrir **Postman**
2. Cliquer sur **Import** (en haut à gauche)
3. Aller dans l'onglet **Link**
4. Coller l'URL : `http://localhost:3000/api-docs.json`
5. Cliquer sur **Continue** puis **Import**
6. Toutes les routes sont importées automatiquement dans une collection "AssurMoi API"

### Méthode 2 — Import via fichier

1. Ouvrir `http://localhost:3000/api-docs.json` dans le navigateur
2. Faire **Ctrl+S** pour sauvegarder le fichier JSON
3. Dans Postman, cliquer sur **Import** > **File** > sélectionner le fichier
4. Cliquer sur **Import**

### Configuration de l'environnement Postman

Après l'import, créer un environnement Postman avec :

| Variable | Valeur |
|----------|--------|
| `base_url` | `http://localhost:3000` |

## Structure du projet

```
assurmoi_aimen_jerbi/
├── app.js                    # Point d'entrée Express
├── swagger.js                # Configuration Swagger/OpenAPI
├── Dockerfile                # Image Docker Node.js
├── docker-compose.yml        # Orchestration des services
├── .env                      # Variables d'environnement (non versionné)
├── .env.example              # Template des variables d'environnement
├── .sequelizerc              # Configuration Sequelize CLI
├── config/
│   └── config.js             # Configuration base de données
├── models/                   # Modèles Sequelize
│   ├── index.js              # Auto-chargement des modèles + connexion DB
│   ├── user.js
│   ├── contrat.js
│   ├── sinistre.js
│   ├── dossier.js
│   ├── document.js
│   ├── actionlog.js
│   ├── notification.js
│   ├── passwordreset.js
│   └── twofactorcode.js
├── migrations/               # Migrations Sequelize (création des tables)
├── seeders/                  # Données de test
├── middlewares/               # Validation des requêtes (express-validator)
├── services/                  # Logique métier et CRUD
├── routes/                    # Définition des routes Express
└── db-data/                   # Volume MariaDB (non versionné)
```

## Entités et routes

### Users (`/user`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/user` | Lister les utilisateurs (filtres: search, role, is_active) |
| GET | `/user/:id` | Détail d'un utilisateur |
| POST | `/user` | Créer un utilisateur |
| PUT | `/user/:id` | Modifier un utilisateur |
| DELETE | `/user/:id` | Supprimer un utilisateur |
| PATCH | `/user/:id/toggle-active` | Activer/désactiver un utilisateur |

**Rôles** : admin, gestionnaire, charge_suivi, charge_clientele, assure

### Contrats (`/contrat`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/contrat` | Lister les contrats (filtres: insured_id, is_active, vehicle_registration) |
| GET | `/contrat/:id` | Détail d'un contrat |
| POST | `/contrat` | Créer un contrat |
| PUT | `/contrat/:id` | Modifier un contrat |
| DELETE | `/contrat/:id` | Supprimer un contrat |

**Types** : tous_risques, tiers, tiers_etendu, responsabilite_civile

### Sinistres (`/sinistre`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/sinistre` | Lister les sinistres (filtres: status, insured_id, contrat_id) |
| GET | `/sinistre/:id` | Détail d'un sinistre |
| POST | `/sinistre` | Déclarer un sinistre (référence auto-générée SIN-YYYY-XXXX) |
| PUT | `/sinistre/:id` | Modifier un sinistre |
| DELETE | `/sinistre/:id` | Supprimer un sinistre |
| PATCH | `/sinistre/:id/validate` | Valider ou rejeter un sinistre (gestionnaire) |

### Dossiers (`/dossier`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/dossier` | Lister les dossiers (filtres: status, assigned_to, scenario) |
| GET | `/dossier/:id` | Détail d'un dossier |
| POST | `/dossier` | Ouvrir un dossier (référence auto-générée DOS-YYYY-XXXX) |
| DELETE | `/dossier/:id` | Supprimer un dossier |
| PATCH | `/dossier/:id/advance` | Avancer le dossier dans le workflow (22 étapes) |

**Scénarios** : reparable (véhicule réparable), non_reparable (véhicule épave)

### Documents (`/document`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/document` | Lister les documents (filtres: sinistre_id, dossier_id, type, validation_status) |
| GET | `/document/:id` | Détail d'un document |
| POST | `/document` | Uploader un document |
| DELETE | `/document/:id` | Supprimer un document |
| PATCH | `/document/:id/validate` | Valider ou rejeter un document (gestionnaire) |

### Action Logs (`/action-log`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/action-log` | Lister les logs (filtres: entity_type, entity_id, action, user_id) |
| GET | `/action-log/:id` | Détail d'un log |
| GET | `/action-log/entity/:type/:id` | Historique d'une entité |
| POST | `/action-log` | Créer un log |

### Notifications (`/notification`)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/notification` | Lister les notifications (filtres: user_id, type, is_read) |
| GET | `/notification/user/:user_id` | Notifications d'un utilisateur |
| GET | `/notification/:id` | Détail d'une notification |
| POST | `/notification` | Créer une notification |
| PATCH | `/notification/:id/read` | Marquer comme lue |
| PATCH | `/notification/user/:user_id/read-all` | Tout marquer comme lu |
| DELETE | `/notification/:id` | Supprimer une notification |

### Auth (`/auth`)
| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/auth/password-reset/request` | Demander un reset (token valable 1h) |
| GET | `/auth/password-reset/verify/:token` | Vérifier un token |
| POST | `/auth/password-reset/reset` | Réinitialiser le mot de passe |
| POST | `/auth/2fa/request` | Demander un code 2FA (6 chiffres, 10min) |
| POST | `/auth/2fa/verify` | Vérifier un code 2FA |

## Commandes utiles

```bash
# Arrêter les containers
docker-compose down

# Voir les logs du serveur
docker logs app-assurmoi-API-nodejs

# Relancer les migrations
docker exec app-assurmoi-API-nodejs npx sequelize-cli db:migrate

# Annuler toutes les migrations
docker exec app-assurmoi-API-nodejs npx sequelize-cli db:migrate:undo:all

# Relancer les seeders
docker exec app-assurmoi-API-nodejs npx sequelize-cli db:seed:all

# Annuler les seeders
docker exec app-assurmoi-API-nodejs npx sequelize-cli db:seed:undo:all

# Accéder au shell du container
docker exec -it app-assurmoi-API-nodejs sh
```

## Données de test (seeders)

Les seeders créent les données suivantes :

- **6 utilisateurs** (1 admin, 1 gestionnaire, 1 chargé de suivi, 1 chargé de clientèle, 2 assurés)
- **2 contrats** (tous_risques + responsabilite_civile)
- **2 sinistres** (1 validé, 1 en attente)
- **1 dossier** (en cours, étape expertise_planifiee)
- **3 documents** (1 attestation validée, 1 carte grise, 1 pièce d'identité)
- **5 action logs** (historique des actions)
- **5 notifications** (mix lues/non lues)
- **2 password resets** + **2 codes 2FA**

Mot de passe de tous les utilisateurs : `MotDeP@ss123`
