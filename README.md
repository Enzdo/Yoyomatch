# 💕 YoyoMatch

Plateforme de matching premium pour trouver l'amour de votre vie ou un partenaire ponctuel.

## 🎯 Fonctionnalités

- **Quiz de personnalité** - Algorithme de compatibilité basé sur vos réponses
- **Matching premium** - 1 match par mois (One Match) ou toutes les 2 semaines (One Night)
- **Anonymat total** - Identité révélée uniquement après acceptation mutuelle
- **Second round** - Nouvelle chance si refus mutuel
- **Upsells** - Nuit d'hôtel et conseils amoureux

## 🏗️ Architecture

```
/yoyomatch
├── apps/
│   ├── backend/      # AdonisJS 6 API
│   └── frontend/     # Nuxt 3 + TailwindCSS
├── packages/
│   └── shared/       # Types, schémas Zod, contrat API
├── infra/
│   ├── docker/       # Docker Compose & Dockerfiles
│   └── scripts/      # Scripts de setup
└── .env.example      # Variables d'environnement
```

## 🛠️ Stack technique

| Composant | Technologie |
|-----------|-------------|
| Backend | AdonisJS 6 (TypeScript) |
| Frontend | Nuxt 3 + Nuxt UI |
| Base de données | PostgreSQL (Supabase) |
| Paiement | Stripe |
| Email | Mailgun / SendGrid |
| Styling | TailwindCSS |

## 🚀 Installation

### Prérequis

- Node.js >= 20
- pnpm >= 8
- PostgreSQL (ou compte Supabase)

### Setup

```bash
# Cloner le repo
git clone <repo-url>
cd yoyomatch

# Lancer le script de setup
chmod +x infra/scripts/setup.sh
./infra/scripts/setup.sh

# Ou manuellement :
pnpm install
cp .env.example .env
# Éditer .env avec vos credentials
```

### Configuration

Éditer `.env` avec vos credentials :

```env
# Supabase
DATABASE_URL=postgresql://...
SUPABASE_URL=https://...
SUPABASE_ANON_KEY=...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email
MAILGUN_API_KEY=...
MAILGUN_DOMAIN=...
```

### Lancer le projet

```bash
# Développement (frontend + backend)
pnpm dev

# Ou séparément
pnpm dev:backend   # http://localhost:3333
pnpm dev:frontend  # http://localhost:3000

# Migrations
pnpm db:migrate

# Build production
pnpm build
```

### Docker

```bash
cd infra/docker
docker-compose up -d
```

## 📡 API Endpoints

### Auth
- `POST /auth/signup` - Inscription
- `POST /auth/login` - Connexion
- `POST /auth/logout` - Déconnexion
- `POST /auth/verify` - Vérification email
- `GET /auth/me` - Utilisateur courant

### Profile
- `GET /profile` - Récupérer profil
- `POST /profile` - Créer profil
- `PUT /profile` - Modifier profil

### Quiz
- `GET /quiz/questions` - Questions du quiz
- `POST /quiz/submit` - Soumettre réponses
- `GET /quiz/results` - Résultats

### Match
- `GET /match/current` - Match actuel
- `POST /match/respond` - Accepter/Refuser
- `GET /match/history` - Historique

### Payment
- `POST /payment/create-session` - Créer session Stripe
- `POST /payment/webhook` - Webhook Stripe

## 📁 Structure Backend

```
apps/backend/
├── app/
│   ├── controllers/    # AuthController, MatchController, etc.
│   ├── models/         # User, Profile, Match, Payment, etc.
│   ├── middleware/     # AuthMiddleware
│   └── exceptions/     # Handler d'erreurs
├── config/             # Configuration Adonis
├── database/
│   └── migrations/     # Migrations SQL
├── start/
│   ├── routes.ts       # Définition des routes
│   └── kernel.ts       # Middleware global
└── bin/                # Entry points
```

## 📁 Structure Frontend

```
apps/frontend/
├── pages/              # Routes Nuxt
│   ├── index.vue       # Landing page
│   ├── signup.vue      # Inscription
│   ├── login.vue       # Connexion
│   ├── quiz.vue        # Quiz personnalité
│   ├── dashboard.vue   # Espace utilisateur
│   └── faq.vue         # FAQ
├── layouts/            # Layouts
├── stores/             # Pinia stores
├── middleware/         # Auth middleware
└── assets/             # CSS, images
```

## 🔐 Sécurité

- Mots de passe hashés avec scrypt
- Sessions sécurisées (cookies HttpOnly)
- CORS configuré
- Validation Zod côté client et serveur
- Anonymat jusqu'à acceptation mutuelle

## 📝 License

Propriétaire - Tous droits réservés

---

Made with 💕 by YoyoMatch Team
