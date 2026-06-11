# SociaLink 🤝

SociaLink est une plateforme web moderne de mise en relation entre des professionnels indépendants (prestataires / intérimaires) et des établissements (entreprises / structures) pour la réalisation de missions de courte ou longue durée.

---

## 🚀 Fonctionnalités Clés

La plateforme se structure autour de 3 rôles principaux :

### 👤 1. Prestataires (Workers)
* **Création de profil** : Renseignement de l'expérience, bio, adresse, CV et diplômes.
* **Calendrier d'Indisponibilités** : Interface interactive permettant de déclarer ses jours de disponibilité (Disponible, Occupé, Vacances, Indisponible).
* **Recherche de Missions** : Consultation des offres de missions publiées par les établissements.
* **Candidatures** : Postuler à des missions et suivre l'état de validation (En attente, Accepté, Refusé, En cours, Terminé).

### 🏢 2. Établissements (Establishments)
* **Profil d'Établissement** : Enregistrement de l'entreprise avec vérification administrative (Numéros ICE et RC).
* **Publication de Missions** : Formulaire complet de création de mission (Titre, description, dates, budget, ville, spécialités requises).
* **Gestion des Candidatures** : Examen des profils des prestataires intéressés et validation/refus de leur candidature.
* **Recherche de Talents** : Moteur de recherche pour trouver des prestataires en fonction de leur spécialité et de leur disponibilité.

### 🛡️ 3. Administrateurs (Admin)
* **Modération & Validation** : Validation des profils d'établissements, des profils de prestataires et vérification des diplômes importés.
* **Gestion des Utilisateurs** : Suivi global de l'activité sur la plateforme.

### 💬 Fonctionnalités Transverses
* **Messagerie en temps réel** : Chat privé pour permettre aux prestataires et aux établissements d'échanger directement.
* **Système de Notation (Feedback)** : Évaluation des interventions à la fin d'une mission (notes et avis).
* **Notifications** : Alertes et notifications dynamiques pour suivre les nouvelles candidatures, statuts de mission, etc.

---

## 🛠️ Stack Technique

### Frontend
* **Framework** : [React](https://react.dev/) (avec [Vite](https://vite.dev/))
* **Routage** : [React Router v7](https://reactrouter.com/)
* **Gestion d'état & Requêtes** : [TanStack React Query v5](https://tanstack.com/query/latest) & [Axios](https://axios-http.com/)
* **Styling** : [Tailwind CSS](https://tailwindcss.com/) & [Lucide React](https://lucide.dev/) (icônes)
* **Notifications UI** : [React Hot Toast](https://react-hot-toast.com/)

### Backend
* **Runtime & Framework** : [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
* **Base de données / ORM** : [Prisma ORM](https://www.prisma.io/) avec connecteur **PostgreSQL**
* **Stockage** : Intégration [Supabase](https://supabase.com/) pour la gestion des fichiers (images de profil, CV, diplômes)
* **Sécurité & Authentification** : [JSON Web Tokens (JWT)](https://jwt.io/), [bcryptjs](https://github.com/dcodeIO/bcrypt.js) pour le hachage des mots de passe, et chiffrement de fichiers
* **Validation des données** : [Zod](https://zod.dev/)
* **Documentation** : [Swagger UI Express](https://swagger.io/) (Documentation de l'API)

---

## ⚙️ Installation & Configuration

### Prérequis
* [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)
* Une base de données **PostgreSQL** (locale ou hébergée comme sur Supabase/Render)
* Un compte **Supabase** pour la gestion du stockage des fichiers

---

### 1. Configuration du Backend

1. Accédez au dossier backend :
   ```bash
   cd backend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Créez un fichier `.env` à la racine du dossier `backend/` et configurez les variables d'environnement suivantes :
   ```env
   # Mode de l'environnement (development / production)
   NODE_ENV="development"

   # URL de connexion à votre base de données PostgreSQL
   DATABASE_URL="postgresql://<user>:<password>@<host>:<port>/<db_name>?schema=public"

   # Authentification JWT
   JWT_SECRET="votre_secret_jwt_ici"
   JWT_EXPIRES_IN="7d"

   # Configuration Supabase (pour le stockage de fichiers)
   SUPABASE_URL="https://votre-projet.supabase.co"
   SUPABASE_SERVICE_ROLE_KEY="votre_cle_supabase_service_role"

   # Clé de chiffrement pour les fichiers (ex: diplômes)
   FILE_ENCRYPTION_KEY="votre_cle_de_chiffrement_32_octets_en_hex"

   # Configuration de l'expéditeur Email (Nodemailer)
   EMAIL_USER="votre_email@gmail.com"
   EMAIL_PASS="votre_mot_de_passe_d_application"
   ```
4. Appliquez les migrations Prisma pour configurer les tables de la base de données :
   ```bash
   npx prisma migrate dev
   ```
5. Remplissez la base de données avec des données d'exemple (seeding) :
   ```bash
   npm run db:seed
   ```
6. Lancez le serveur de développement backend :
   ```bash
   npm run dev
   ```
   Le serveur backend démarrera par défaut sur `http://localhost:3000`.

---

### 2. Configuration du Frontend

1. Accédez au dossier frontend :
   ```bash
   cd ../frontend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Créez un fichier `.env` à la racine du dossier `frontend/` et configurez l'URL de l'API backend :
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
4. Lancez l'application frontend :
   ```bash
   npm run dev
   ```
   L'application sera accessible sur `http://localhost:5173`.

---

## 📂 Structure du Projet

```text
SociaLink/
├── backend/
│   ├── prisma/             # Schémas et migrations de la base de données
│   ├── src/
│   │   ├── config/         # Fichiers de configuration (Supabase, db...)
│   │   ├── controllers/    # Logique métier des routes
│   │   ├── middleware/     # Middlewares Express (Auth, validation...)
│   │   ├── routes/         # Définition des routes de l'API
│   │   ├── services/       # Services auxiliaires (emails, stockage...)
│   │   ├── utils/          # Fonctions utilitaires
│   │   ├── validators/     # Schémas de validation Zod
│   │   └── server.js       # Point d'entrée de l'API Express
│   └── package.json
├── frontend/
│   ├── public/             # Fichiers statiques
│   ├── src/
│   │   ├── api/            # Appels API (Axios & React Query)
│   │   ├── auth/           # Contextes et logique d'authentification
│   │   ├── components/     # Composants React réutilisables
│   │   ├── pages/          # Pages et Dashboards (Worker, Establishment, Admin)
│   │   ├── routes/         # Configuration du routage
│   │   ├── App.jsx         # Composant racine
│   │   └── main.jsx        # Point d'entrée React
│   └── package.json
└── README.md
```
