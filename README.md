# AutoSweggg 🚗

Plateforme d'annonces de véhicules d'occasion avec contact direct (WhatsApp, téléphone, email).

## 🚀 Fonctionnalités

### Site public
- **Accueil** : Hero, derniers véhicules, sections confiance
- **Liste véhicules** : Recherche, filtres (prix, année, km, énergie, boîte, ville), tri
- **Détail véhicule** : Galerie photos, caractéristiques, description, boutons contact
- **Contact multi-canal** : WhatsApp (message prérempli), téléphone, email, formulaire
- **Pages légales** : Mentions légales, politique de confidentialité, CGU

### Admin
- **Dashboard** : Statistiques (véhicules, leads, clics contact)
- **Gestion annonces** : CRUD complet, upload photos drag & drop, prévisualisation
- **Gestion leads** : Liste, changement de statut, export CSV
- **Authentification** : Login sécurisé avec JWT

### Technique
- **SEO** : URLs propres, meta tags dynamiques, OpenGraph, sitemap.xml
- **Performance** : Compression images automatique, thumbnails
- **Sécurité** : Rate limiting, validation Zod, CSRF protection

## 🛠 Stack technique

- **Framework** : Next.js 14 (App Router)
- **Base de données** : PostgreSQL + Prisma ORM
- **Styling** : Tailwind CSS
- **Stockage images** : S3 compatible (Cloudflare R2 / AWS S3)
- **Auth** : JWT + bcrypt
- **Email** : Nodemailer (SMTP)

## 📦 Installation

### 1. Cloner et installer

```bash
cd AchatRevente
npm install
```

### 2. Configurer l'environnement

Copier `env.example` vers `.env` et configurer :

```bash
cp env.example .env
```

Variables requises :
- `DATABASE_URL` : URL PostgreSQL
- `JWT_SECRET` : Clé secrète pour JWT (min 32 caractères)
- `ADMIN_EMAIL` : Email admin
- `ADMIN_PASSWORD_HASH` : Hash bcrypt du mot de passe

Pour générer un hash de mot de passe :
```bash
npx tsx -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('votre-mot-de-passe', 12));"
```

### 3. Initialiser la base de données

```bash
npm run db:generate
npm run db:push
npm run db:seed  # Données de démo
```

### 4. Lancer en développement

```bash
npm run dev
```

Le site est accessible sur http://localhost:3000

## 🔧 Configuration

### Variables d'environnement

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | URL PostgreSQL |
| `JWT_SECRET` | Clé secrète JWT |
| `ADMIN_EMAIL` | Email admin |
| `ADMIN_PASSWORD_HASH` | Hash bcrypt mot de passe |
| `S3_ENDPOINT` | Endpoint S3 |
| `S3_ACCESS_KEY_ID` | Clé d'accès S3 |
| `S3_SECRET_ACCESS_KEY` | Secret S3 |
| `S3_BUCKET_NAME` | Nom du bucket |
| `S3_PUBLIC_URL` | URL publique du bucket |
| `NEXT_PUBLIC_SITE_URL` | URL du site |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp (format: 33612345678) |
| `NEXT_PUBLIC_PHONE_NUMBER` | Numéro téléphone affiché |
| `NEXT_PUBLIC_EMAIL` | Email contact |
| `NEXT_PUBLIC_CITY` | Ville principale |
| `SMTP_*` | Configuration email |

### Stockage d'images

Options compatibles :
- **Cloudflare R2** (recommandé, gratuit jusqu'à 10GB)
- **AWS S3**
- **Supabase Storage**

## 🚀 Déploiement

### Vercel (recommandé)

1. Créer un projet Vercel
2. Connecter le repo Git
3. Configurer les variables d'environnement
4. Déployer

### Base de données

Options recommandées :
- **Neon** (PostgreSQL serverless)
- **Supabase** (PostgreSQL + storage inclus)
- **Railway**

## 📱 Utilisation

### Créer une annonce (< 2 min)

1. Aller sur `/admin`
2. Se connecter
3. Cliquer "Nouvelle annonce"
4. Remplir : marque, modèle, année, prix, km, énergie, boîte, ville
5. Ajouter photos (drag & drop)
6. Publier

### Contact visiteur

Sur chaque annonce :
- **WhatsApp** : Ouvre conversation préremplie
- **Appeler** : Lance l'appel
- **Email** : Ouvre le client mail
- **Formulaire** : Enregistre un lead + envoie email

## 📊 Structure du projet

```
src/
├── app/
│   ├── admin/           # Pages admin
│   ├── api/             # API routes
│   ├── vehicules/       # Pages véhicules
│   └── ...              # Pages publiques
├── components/
│   ├── admin/           # Composants admin
│   ├── forms/           # Formulaires
│   ├── layout/          # Header, Footer
│   ├── ui/              # Composants UI réutilisables
│   └── vehicles/        # Composants véhicules
├── lib/
│   ├── auth.ts          # Authentification
│   ├── email.ts         # Envoi emails
│   ├── prisma.ts        # Client Prisma
│   ├── rate-limit.ts    # Rate limiting
│   ├── s3.ts            # Upload images
│   ├── utils.ts         # Utilitaires
│   └── validations.ts   # Schémas Zod
└── middleware.ts        # Protection routes admin
```

## 📝 Scripts

```bash
npm run dev          # Développement
npm run build        # Build production
npm run start        # Démarrer production
npm run db:generate  # Générer client Prisma
npm run db:push      # Synchroniser schéma DB
npm run db:migrate   # Créer migration
npm run db:seed      # Données de démo
npm run db:studio    # Interface Prisma Studio
```

## 📄 Licence

MIT

