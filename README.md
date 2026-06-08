# Portfolio — ALEC K.

Site web portfolio de **ALEC K.** (Ken Potil ALEC) — Développeur multidisciplinaire : Fullstack, Data/ML, IoT & Électronique.

Construit avec **Next.js 16**, **React 19**, **TypeScript** et **Tailwind CSS v4**.

---

## Prérequis

- **Node.js** 20+ (recommandé : v22+)
- **npm** (inclus avec Node.js)

---

## Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/Niavlys042/Site-web-ALEC.git
cd Site-web-ALEC

# 2. Installer les dépendances
npm install
```

---

## Lancer en développement

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans le navigateur.  
Le serveur utilise **Turbopack** pour le rechargement instantané.

---

## Construire pour la production

```bash
npm run build
```

Génère le dossier `.next/` avec les fichiers optimisés.

---

## Lancer en production

```bash
npm start
```

Serveur de production sur [http://localhost:3000](http://localhost:3000).  
À exécuter après `npm run build`.

---

## Structure du projet

```
Site-web-ALEC/
├── app/              # Pages Next.js (App Router)
│   ├── cv/           # Page CV
│   ├── competences/  # Compétences
│   ├── projets/      # Projets
│   ├── experience/   # Expérience
│   ├── contact/      # Contact
│   └── propos/       # À propos
├── components/       # Composants réutilisables
│   ├── Header.tsx    # Navigation
│   ├── HeroSection.tsx
│   └── ...
├── public/           # Fichiers statiques
│   ├── cv/           # CV à télécharger (PDF)
│   ├── images/       # Photos, logos
│   └── Video/        # Démonstrations vidéo
├── lib/              # Fonctions utilitaires
├── data/             # Données / contenus
└── docs/             # Documentation
```

---

## Technologies

| Technologie | Version |
|-------------|---------|
| Next.js | 16 |
| React | 19 |
| TypeScript | 6 |
| Tailwind CSS | 4 |
| Framer Motion | ~12 |
| react-icons | ~5 |

---

## Licence

MIT — ALEC K.
