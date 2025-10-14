# Gestion des données COUPE

Application web pour la gestion centralisée des données de câblage avec une structure hiérarchique : Projet → Famille → Module → MCC.

## Fonctionnalités

- **Gestion hiérarchique** : Organisation des données par Projet, Famille, Module et MCC
- **Import Excel** : Importation en masse des données depuis fichiers Excel
- **Visualisation MCC** : Affichage détaillé des fiches MCC avec composition en fils
- **Impression PDF** : Génération de fiches MCC au format Kanban Order
- **API REST** : Interface complète pour toutes les entités

## Structure du projet

```
coupe/
├── backend/
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── routes/
│   │   ├── projects.js
│   │   ├── families.js
│   │   ├── modules.js
│   │   ├── mccs.js
│   │   ├── wires.js
│   │   ├── import.js
│   │   └── print.js
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   └── App.css
    ├── package.json
    └── vite.config.js
```

## Installation

### Backend

```bash
cd backend
npm install
```

Configuration de la base de données PostgreSQL dans `.env` :
```
DATABASE_URL="postgresql://username:password@localhost:5432/coupe_db?schema=public"
```

Migration de la base de données :
```bash
npx prisma migrate dev --name init
npx prisma generate
```

Démarrage du serveur :
```bash
npm start
# ou en mode développement
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Projets
- `GET /api/projects` - Liste tous les projets
- `POST /api/projects` - Créer un projet
- `GET /api/projects/:id` - Détails d'un projet
- `PUT /api/projects/:id` - Modifier un projet
- `DELETE /api/projects/:id` - Supprimer un projet

### Familles
- `GET /api/families` - Liste toutes les familles
- `POST /api/families` - Créer une famille
- `GET /api/families/:id` - Détails d'une famille
- `PUT /api/families/:id` - Modifier une famille
- `DELETE /api/families/:id` - Supprimer une famille

### Modules
- `GET /api/modules` - Liste tous les modules
- `POST /api/modules` - Créer un module
- `GET /api/modules/:id` - Détails d'un module
- `PUT /api/modules/:id` - Modifier un module
- `DELETE /api/modules/:id` - Supprimer un module

### MCC
- `GET /api/mccs` - Liste tous les MCC
- `POST /api/mccs` - Créer un MCC
- `GET /api/mccs/:id` - Détails d'un MCC
- `PUT /api/mccs/:id` - Modifier un MCC
- `DELETE /api/mccs/:id` - Supprimer un MCC

### Fils
- `GET /api/wires` - Liste tous les fils
- `POST /api/wires` - Créer un fil
- `GET /api/wires/:id` - Détails d'un fil
- `PUT /api/wires/:id` - Modifier un fil
- `DELETE /api/wires/:id` - Supprimer un fil

### Import/Export
- `POST /api/import/excel` - Importer depuis Excel
- `GET /api/print/mcc/:id` - Générer PDF d'un MCC

## Format Excel

Le fichier Excel doit contenir les colonnes suivantes :
- A: Projet
- E: Famille
- H: MCC
- L: Cable
- O: Section
- P: Couleur
- R: Longueur
- U: REF CONTACT
- X: REF SEAL 1
- AC: DEG1
- AE: REF CONTACT
- AH: REFSEAL 2
- AI: Lcoupe
- AP: REFGAN
- AQ: DIAMETRE
- AR: LONGGANF
- AV: REFTRESSE
- AW: LONGTRESSE
- J: Marquage
- O: All_Sert
- O: All_Marq

## Technologies utilisées

- **Backend** : Node.js, Express.js, Prisma ORM
- **Base de données** : PostgreSQL
- **Frontend** : React, Vite
- **Import Excel** : exceljs
- **Génération PDF** : Puppeteer
- **Validation** : express-validator

## Déploiement

L'application est conçue pour être déployée sur un serveur Ubuntu avec accès distant. Assurez-vous que PostgreSQL est installé et configuré, et que les variables d'environnement sont correctement définies.