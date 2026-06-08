# Plan du Site Portfolio — Alec K.

## 0. Identité du Propriétaire

- **Nom** : ALEC Ken Potil
- **Affichage** : Alec K. (ou Nyav / ALEC)
- **Localisation** : Antsiranana (Madagascar) — originaire de Tamatave
- **Âge** : 28 ans
- **Master 2** : Électronique Informatique Industriel (EII) — ESP Antsiranana, fin déc. 2026
- **Diplômes** : Licence EIT (2024), BAC Série C (2019)
- **Emails** : alecken50@gmail.com / avynnyav@gmail.com
- **LinkedIn** : www.linkedin.com/in/ken-alec-bb589233a
- **Langues** : Français, Malgache (Anglais ? à confirmer)

## 1. Vision & Objectif

Site personnel multidisciplinaire présentant des compétences en **informatique** (développement fullstack web/mobile/logiciel, data science/IA, administration système, IoT) et en **électronique** (conception, dépannage, systèmes embarqués). L'objectif est de convaincre tout recruteur, quel que soit le domaine visé.

## 2. Architecture du Site

### Structure des Pages

```
/
├── /                    # Accueil — Hero + aperçu multidisciplinaire
├── /propos              # Bio détaillée + parcours académique
├── /competences         # Grille de compétences par domaine
├── /projets             # Portfolio de projets classés
│   ├── /projets/web
│   ├── /projets/mobile
│   ├── /projets/logiciel
│   ├── /projets/iot
│   ├── /projets/electronique
│   ├── /projets/embarque
│   ├── /projets/data-ia
│   └── /projets/ml
├── /experience          # Expériences (projets univ., formations, dépannage)
├── /cv                  # CV en ligne + téléchargement PDF
└── /contact             # Formulaire + liens
```

### Navigation & UX
- **Navigation principale** : sticky header avec menu responsive
- **Filtres par domaine** : chaque visiteur (recruteur IT ou électronique) peut filtrer pour ne voir que ce qui l'intéresse
- **Mode sombre/clair** : optionnel mais valorisé en dev
- **Animations subtiles** : transitions entre sections, apparitions au scroll

## 3. Stack Technique Recommandée

| Couche | Technologie | Justification |
|--------|------------|---------------|
| **Framework** | Next.js 16 (App Router) | Moderne, SEO, SSR, montre les compétences web |
| **Style** | Tailwind CSS v4 | Rapide, maintenable, très demandé |
| **Animations** | Framer Motion | Transition fluides, effet "wow" |
| **Hébergement** | Vercel (Hobby — gratuit) | CI/CD automatique, déploiement en 1 clic |
| **CMS/Contenu** | Markdown + MDX | Simple, versionnable, pas de DB |
| **3D/Visuels** | Three.js (optionnel) | Pour des démos électroniques/IoT interactives |
| **Email** | Resend + React Email | Formulaire de contact fonctionnel |

## 4. Design & Identité Visuelle

- **Palette** : Thème technique (bleu foncé / cyan / gris) avec accent carte de circuit imprimé
- **Typographie** : Mono pour le code, sans-serif pour le contenu
- **Éléments signatures** : Diagrammes de circuits, schémas, extraits de code, interfaces d'apps
- **Responsive** : Mobile-first, tablette et desktop
- **Madagascar context** : Mettre en avant le marché local et la capacité à travailler à distance

## 5. Sections Clés Détaillées

### Page d'Accueil
- Hero avec animation de particules/circuits (JS ou Three.js)
- Tagline : *"Fullstack Developer · Data/ML Engineer · Electronic Engineer · IoT Architect"*
- Aperçu rapide des 4 piliers : Dev, Data/IA, Électronique, Infra
- Call-to-action : Voir les projets / Télécharger le CV

### Compétences
- Grille visuelle par domaine avec niveaux
- Chaque compétence cliquable → filtre les projets correspondants
- Badges : langages, frameworks, outils, plateformes

### Projets
- Tuiles avec image/vidéo, tags, description rapide
- Filtrage par domaine + année + techno
- Page détaillée pour chaque projet : contexte, technos, résultats

### Expérience
- Timeline chronologique : université, formations, dépannage
- Mise en avant des projets de Master 2

## 6. SEO & Performance

- Meta tags par page (title, description, Open Graph)
- Sitemap XML automatisé
- Images optimisées (next/image)
- Score Lighthouse cible : 95+ tout domaine
- Blog technique optionnel pour référencement long-terme
