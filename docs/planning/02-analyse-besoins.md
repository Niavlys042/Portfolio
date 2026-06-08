# Analyse des Besoins — Site Portfolio Multidisciplinaire

## 1. Besoins Fonctionnels

### 1.1 Visibilité des Compétences Multiples
- **Problème** : Un recruteur IT ne doit pas être noyé dans les détails électroniques, et vice-versa.
- **Solution** : Navigation intelligente avec filtrage par domaine + page d'accueil équilibrée.
- **Priorité** : Critique

### 1.2 Crédibilité Technique
- **Problème** : Les recruteurs doivent voir la preuve des compétences.
- **Solution** : Projets détaillés avec captures, schémas, liens GitHub, démos live.
- **Priorité** : Critique

### 1.3 Adaptabilité aux Différents Recruteurs
- **Problème** : Un même site doit parler à des profils très différents (RH technique, CTO, chef d'atelier électronique).
- **Solution** : Langage adaptable, sections modulaires, CV personnalisable par domaine.
- **Priorité** : Élevée

### 1.4 Contact Facilité
- **Problème** : Les recruteurs doivent pouvoir contacter rapidement.
- **Solution** : Formulaire de contact, liens LinkedIn/GitHub, disponibilité affichée.
- **Priorité** : Élevée

## 2. Besoins Techniques

### 2.1 Hébergement & Déploiement
- **Hébergement** : Vercel (gratuit, CI/CD, HTTPS, domaine personnalisé)
- **Domaine** : aleck.dev (ou nom disponible)
- **CI/CD** : Déploiement automatique sur push Git

### 2.2 Performance
- **Temps de chargement** : < 2 secondes
- **Lighthouse** : > 95 sur tous les scores
- **Images** : WebP, lazy loading, responsive

### 2.3 SEO
- **Référencement** : Chaque page doit être indexée avec meta descriptions uniques
- **Blog (futur)** : Articles techniques pour SEO longue traîne

### 2.4 Accessibilité
- **Standards** : WCAG 2.1 AA
- **Navigation** : Full clavier, lecteurs d'écran

## 3. Besoins de Contenu

### 3.1 Contenu à Fournir (par toi)

| Élément | Description | Statut |
|---------|-------------|--------|
| Bio | Parcours académique et professionnel | À rédiger |
| Projets | Descriptions détaillées avec visuels | À compiler |
| Compétences | Liste + niveaux par domaine | À définir |
| CV | PDF + version web | À créer/adapter |
| Photos/Visuels | Images de projets, schémas, captures | À rassembler |
| GitHub | Liens vers les repos publics | À vérifier |
| LinkedIn | Profil à jour | À vérifier |

### 3.2 Ton & Style Rédactionnel
- **Professionnel mais accessible** — pas de jargon excessif
- **Orienté résultats** — chaque projet montre un problème résolu
- **Bilingue** — français pour le marché local, anglais pour l'international

## 4. Contraintes

- **Budget** : 0 € (stack gratuite)
- **Temps** : À définir selon tes disponibilités (Master 2 chargé)
- **Maintenance** : Faible — site statique sans base de données
- **Compétences requises pour la maintenance** : Toi-même (dev fullstack)

## 5. Critères de Succès

- Un recruteur IT comprend en < 30s tes compétences dev & data/IA
- Un recruteur électronique trouve en < 30s tes projets hardware
- Formulaire de contact fonctionnel
- CV téléchargeable sur toutes les pages
- Score Lighthouse > 90
- Temps de construction : 1-2 semaines à temps partiel
