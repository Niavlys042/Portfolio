# Site Portfolio — Implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Créer un site portfolio multi-pages pour Alec K. (fullstack, data/ML, électronique, IoT) avec Next.js 16 + Tailwind CSS v4 + dark/light toggle.

**Architecture:** Next.js 16 App Router avec Server Components par défaut, Client Components uniquement pour les interactions. Contenu en JSX/TSX intégré (pas de CMS pour l'instant). Projets gérés via un fichier de données central. Toggle dark/light via next-themes.

**Tech Stack:** Next.js 16, Tailwind CSS v4, Framer Motion, next-themes, react-icons

---

## File Structure

```
portfolio/
├── app/
│   ├── layout.tsx              # Layout racine + providers (ThemeProvider)
│   ├── page.tsx                # Page d'accueil
│   ├── globals.css             # Styles globaux Tailwind + variables CSS
│   ├── propos/
│   │   └── page.tsx            # Page À propos
│   ├── competences/
│   │   └── page.tsx            # Page Compétences
│   ├── projets/
│   │   ├── page.tsx            # Liste des projets avec filtres
│   │   └── [slug]/
│   │       └── page.tsx        # Détail d'un projet
│   ├── experience/
│   │   └── page.tsx            # Timeline expérience
│   ├── cv/
│   │   └── page.tsx            # CV en ligne
│   └── contact/
│       └── page.tsx            # Formulaire de contact
├── components/
│   ├── Header.tsx              # Navigation sticky + toggle dark/light
│   ├── Footer.tsx              # Pied de page
│   ├── HeroSection.tsx         # Section hero accueil
│   ├── SkillCard.tsx           # Carte de compétence
│   ├── ProjectCard.tsx         # Carte de projet
│   ├── ProjectFilter.tsx       # Filtres par catégorie
│   ├── TimelineItem.tsx        # Élément de timeline
│   ├── ContactForm.tsx         # Formulaire de contact
│   ├── ThemeToggle.tsx         # Bouton toggle dark/light
│   └── SectionTitle.tsx        # Titre de section réutilisable
├── data/
│   ├── projects.ts             # Données des projets
│   └── skills.ts               # Données des compétences
├── lib/
│   └── utils.ts                # Fonctions utilitaires (cn, etc.)
├── public/
│   └── images/                 # Images statiques
├── tailwind.config.ts          # Config Tailwind
├── next.config.ts              # Config Next.js
├── package.json
└── tsconfig.json
```

---

### Task 1: Initialisation du projet Next.js

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`
- Modify: `app/globals.css`

- [ ] **Step 1: Installer Next.js 16 + dépendances**

```bash
cd "F:/Site developeur"
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm --yes
```

- [ ] **Step 2: Installer dépendances supplémentaires**

```bash
npm install framer-motion next-themes react-icons
```

- [ ] **Step 3: Configurer tailwind.config.ts pour le dark mode**

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#0ae",
          dark: "#0891b2",
        },
        secondary: {
          DEFAULT: "#7c3aed",
          dark: "#6d28d9",
        },
        "accent-orange": "#ff6b35",
        "accent-green": "#10b981",
        "accent-yellow": "#f59e0b",
        dark: {
          bg: "#0a0f1e",
          card: "#0d1321",
          border: "#1e293b",
          text: "#e2e8f0",
          muted: "#8892b0",
        },
        light: {
          bg: "#f8fafc",
          card: "#ffffff",
          border: "#e2e8f0",
          text: "#0f172a",
          muted: "#64748b",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Redémarrer le serveur de dev**

```bash
npm run dev
```

---

### Task 2: Mise en place du layout racine + ThemeProvider

**Files:**
- Modify: `app/layout.tsx` (créé par create-next-app)
- Modify: `app/globals.css`

- [ ] **Step 1: Remplacer globals.css avec les variables CSS dark/light**

```css
/* app/globals.css */
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-accent: #0ae;
  --color-accent-dark: #0891b2;
  --color-secondary: #7c3aed;
  --color-accent-orange: #ff6b35;
  --color-accent-green: #10b981;
  --color-accent-yellow: #f59e0b;
  --color-dark-bg: #0a0f1e;
  --color-dark-card: #0d1321;
  --color-dark-border: #1e293b;
  --color-dark-text: #e2e8f0;
  --color-dark-muted: #8892b0;
  --color-light-bg: #f8fafc;
  --color-light-card: #ffffff;
  --color-light-border: #e2e8f0;
  --color-light-text: #0f172a;
  --color-light-muted: #64748b;
  --font-mono: "JetBrains Mono", monospace;
}

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-light-bg text-light-text dark:bg-dark-bg dark:text-dark-text transition-colors duration-300;
}
```

- [ ] **Step 2: Créer le ThemeProvider wrapper**

```tsx
// components/ThemeProvider.tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </NextThemesProvider>
  );
}
```

- [ ] **Step 3: Créer le layout racine avec ThemeProvider et métadonnées**

```tsx
// app/layout.tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Alec K. — Fullstack · Data/ML · Électronique · IoT",
    template: "%s | Alec K.",
  },
  description:
    "Portfolio multidisciplinaire — Développement fullstack web/mobile/logiciel, Data Science / ML, IoT, Électronique et systèmes embarqués.",
  openGraph: {
    title: "Alec K. — Portfolio Multidisciplinaire",
    description:
      "Développeur fullstack, Data/ML Engineer, Electronicien, IoT Architect",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

---

### Task 3: Header + Navigation + ThemeToggle

**Files:**
- Create: `components/Header.tsx`
- Create: `components/ThemeToggle.tsx`

- [ ] **Step 1: Créer le ThemeToggle**

```tsx
// components/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HiSun, HiMoon } from "react-icons/hi";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
      aria-label="Basculer le thème"
    >
      {theme === "dark" ? (
        <HiSun className="w-5 h-5 text-accent-yellow" />
      ) : (
        <HiMoon className="w-5 h-5 text-secondary" />
      )}
    </button>
  );
}
```

- [ ] **Step 2: Créer le Header avec navigation sticky**

```tsx
// components/Header.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/competences", label: "Compétences" },
  { href: "/projets", label: "Projets" },
  { href: "/experience", label: "Expérience" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-light-border dark:border-dark-border bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold font-mono tracking-tight hover:text-accent transition-colors"
        >
          Alec K.
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                pathname === link.href
                  ? "bg-accent/10 text-accent font-medium"
                  : "text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text hover:bg-light-border dark:hover:bg-dark-border"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            aria-label="Menu"
          >
            {menuOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-light-border dark:border-dark-border">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  pathname === link.href
                    ? "bg-accent/10 text-accent font-medium"
                    : "text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 3: Créer le Footer**

```tsx
// components/Footer.tsx
import Link from "next/link";
import {
  HiMail,
  HiPhone,
} from "react-icons/hi";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold font-mono mb-3">Alec K.</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">
              Fullstack · Data/ML · Électronique · IoT
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-3">Navigation</h4>
            <div className="flex flex-col gap-2 text-sm text-light-muted dark:text-dark-muted">
              <Link href="/competences" className="hover:text-accent transition-colors">Compétences</Link>
              <Link href="/projets" className="hover:text-accent transition-colors">Projets</Link>
              <Link href="/cv" className="hover:text-accent transition-colors">CV</Link>
              <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact & social */}
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-light-muted dark:text-dark-muted">
              <a
                href="mailto:alecken50@gmail.com"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <HiMail className="w-4 h-4" /> alecken50@gmail.com
              </a>
            </div>
            <div className="flex gap-3 mt-4">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ken-alec-bb589233a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-light-border dark:border-dark-border text-center text-sm text-light-muted dark:text-dark-muted">
          <p>&copy; {new Date().getFullYear()} Alec K. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
```

---

### Task 4: Composants réutilisables

**Files:**
- Create: `components/SectionTitle.tsx`
- Create: `lib/utils.ts`

- [ ] **Step 1: Créer SectionTitle**

```tsx
// components/SectionTitle.tsx
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`mb-12 text-center ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-3">{title}</h2>
      {subtitle && (
        <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-accent to-secondary rounded-full" />
    </div>
  );
}
```

- [ ] **Step 2: Créer les utilitaires**

```tsx
// lib/utils.ts
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
```

---

### Task 5: Données — Compétences et Projets

**Files:**
- Create: `data/skills.ts`
- Create: `data/projects.ts`

- [ ] **Step 1: Fichier de données des compétences**

```ts
// data/skills.ts
export interface Skill {
  name: string;
  level: number; // 1-5
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "web",
    title: "Développement Web",
    description: "Applications web modernes, APIs, bases de données",
    color: "accent",
    skills: [
      { name: "HTML / CSS / JavaScript", level: 4 },
      { name: "TypeScript", level: 3 },
      { name: "React / Next.js", level: 3 },
      { name: "Django / Python", level: 3 },
      { name: "Node.js", level: 2 },
      { name: "SQL / Bases de données", level: 3 },
    ],
  },
  {
    id: "mobile",
    title: "Développement Mobile",
    description: "Applications mobiles cross-platform",
    color: "accent-green",
    skills: [
      { name: "React Native", level: 2 },
      { name: "Flutter", level: 2 },
    ],
  },
  {
    id: "logiciel",
    title: "Développement Logiciel",
    description: "Programmation système, desktop, algorithmique",
    color: "secondary",
    skills: [
      { name: "Python", level: 4 },
      { name: "C / C++", level: 3 },
      { name: "Java", level: 3 },
      { name: "C#", level: 2 },
    ],
  },
  {
    id: "data",
    title: "Data / ML / IA",
    description: "Analyse de données, Machine Learning, IA",
    color: "accent-yellow",
    skills: [
      { name: "Python (pandas, numpy)", level: 3 },
      { name: "scikit-learn", level: 2 },
      { name: "Visualisation (matplotlib, seaborn)", level: 2 },
      { name: "SQL pour l'analyse", level: 3 },
    ],
  },
  {
    id: "iot",
    title: "IoT & Systèmes Embarqués",
    description: "Objets connectés, microcontrôleurs, protocoles",
    color: "accent-orange",
    skills: [
      { name: "ESP32 / ESP8266", level: 4 },
      { name: "Arduino", level: 4 },
      { name: "MQTT / Protocoles IoT", level: 3 },
      { name: "PlatformIO", level: 3 },
      { name: "Capteurs / Actionneurs", level: 4 },
    ],
  },
  {
    id: "electronique",
    title: "Électronique",
    description: "Conception, dépannage, PCB, instrumentation",
    color: "#ec4899",
    skills: [
      { name: "Conception PCB", level: 3 },
      { name: "Arduino / STM32", level: 4 },
      { name: "Instrumentation", level: 3 },
      { name: "Dépannage électronique", level: 4 },
    ],
  },
  {
    id: "sysadmin",
    title: "SysAdmin & DevOps",
    description: "Administration système, réseaux, cloud",
    color: "#06b6d4",
    skills: [
      { name: "Linux (Ubuntu, Debian)", level: 3 },
      { name: "Git / GitHub", level: 3 },
      { name: "Docker", level: 2 },
      { name: "Administration réseau", level: 3 },
      { name: "Virtualisation", level: 2 },
    ],
  },
];
```

- [ ] **Step 2: Fichier de données des projets (template à remplir)**

```ts
// data/projects.ts
export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image?: string;
  links: {
    github?: string;
    demo?: string;
  };
  year: number;
  featured?: boolean;
}

export const projects: Project[] = [
  // Exemple — à remplacer par tes vrais projets
  {
    slug: "projet-1",
    title: "Projet 1",
    category: "iot",
    description: "Description courte du projet",
    longDescription: "Description détaillée du projet...",
    technologies: ["ESP32", "MQTT", "Python"],
    links: {},
    year: 2025,
    featured: true,
  },
];

export const categories = [
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "logiciel", label: "Logiciel" },
  { id: "data", label: "Data / IA" },
  { id: "iot", label: "IoT" },
  { id: "electronique", label: "Électronique" },
  { id: "embarque", label: "Systèmes Embarqués" },
] as const;
```

---

### Task 6: Page d'Accueil (Hero)

**Files:**
- Create: `components/HeroSection.tsx`
- Create: `components/AnimatedSection.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Composant d'animation au scroll**

```tsx
// components/AnimatedSection.tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: AnimatedSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Section Hero**

```tsx
// components/HeroSection.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowDown } from "react-icons/hi";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-secondary/5 dark:from-accent/10 dark:to-secondary/10" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-mono text-sm mb-4 tracking-widest uppercase">
            Portfolio Multidisciplinaire
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="block">Alec K.</span>
            <span className="block text-2xl md:text-3xl lg:text-4xl text-light-muted dark:text-dark-muted mt-2">
              Fullstack · Data/ML · Électronique · IoT
            </span>
          </h1>
          <p className="text-lg md:text-xl text-light-muted dark:text-dark-muted max-w-2xl mx-auto mb-8">
            Développeur fullstack, data scientist, electronicien et architecte IoT.
            <span className="block mt-1">Master 2 en Électronique Informatique Industriel.</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/projets"
              className="px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors"
            >
              Voir mes projets
            </Link>
            <Link
              href="/cv"
              className="px-6 py-3 border border-light-border dark:border-dark-border rounded-lg font-medium hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            >
              Télécharger mon CV
            </Link>
          </div>
        </motion.div>

        {/* Domain badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {[
            { label: "Web", color: "border-accent text-accent" },
            { label: "Mobile", color: "border-accent-green text-accent-green" },
            { label: "Logiciel", color: "border-secondary text-secondary" },
            { label: "Data / IA", color: "border-accent-yellow text-accent-yellow" },
            { label: "IoT", color: "border-accent-orange text-accent-orange" },
            { label: "Électronique", color: "border-[#ec4899] text-[#ec4899]" },
            { label: "SysAdmin", color: "border-[#06b6d4] text-[#06b6d4]" },
          ].map((badge) => (
            <span
              key={badge.label}
              className={`px-3 py-1.5 text-sm border rounded-full font-medium ${badge.color} bg-opacity-10`}
            >
              {badge.label}
            </span>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <HiArrowDown className="w-6 h-6 text-light-muted dark:text-dark-muted animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Page d'accueil complète**

```tsx
// app/page.tsx
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";
import { skillCategories } from "@/data/skills";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Aperçu des domaines */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionTitle
              title="Mes Domaines d'Expertise"
              subtitle="7 domaines complémentaires pour une vision 360° du projet"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, i) => (
              <AnimatedSection key={cat.id} delay={i * 0.1}>
                <Link
                  href={`/competences#${cat.id}`}
                  className="group block p-6 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-accent/50 transition-all hover:-translate-y-1"
                >
                  <h3 className="text-lg font-semibold mb-2">{cat.title}</h3>
                  <p className="text-sm text-light-muted dark:text-dark-muted">
                    {cat.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cat.skills.slice(0, 3).map((s) => (
                      <span
                        key={s.name}
                        className="text-xs px-2 py-0.5 rounded-full bg-light-border dark:bg-dark-border text-light-muted dark:text-dark-muted"
                      >
                        {s.name}
                      </span>
                    ))}
                    {cat.skills.length > 3 && (
                      <span className="text-xs px-2 py-0.5 rounded-full text-accent">
                        +{cat.skills.length - 3}
                      </span>
                    )}
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA finale */}
      <section className="py-20 px-4">
        <AnimatedSection>
          <div className="max-w-2xl mx-auto text-center p-12 rounded-2xl border border-light-border dark:border-dark-border bg-gradient-to-br from-accent/5 to-secondary/5">
            <h2 className="text-3xl font-bold mb-4">Prêt à collaborer ?</h2>
            <p className="text-light-muted dark:text-dark-muted mb-6">
              Que ce soit pour du développement, de l&apos;électronique ou de l&apos;IoT,
              je suis disponible pour discuter de votre projet.
            </p>
            <Link
              href="/contact"
              className="inline-block px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors"
            >
              Me contacter
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
```

---

### Task 7: Page Compétences

**Files:**
- Create: `components/SkillCard.tsx`
- Create: `app/competences/page.tsx`

- [ ] **Step 1: Carte de compétence avec barre de niveau**

```tsx
// components/SkillCard.tsx
"use client";

import { motion } from "framer-motion";

interface SkillCardProps {
  name: string;
  level: number;
  index: number;
}

export default function SkillCard({ name, level, index }: SkillCardProps) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span>
        <span className="text-light-muted dark:text-dark-muted">{level}/5</span>
      </div>
      <div className="h-2 rounded-full bg-light-border dark:bg-dark-border overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${(level / 5) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-secondary"
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Page Compétences**

```tsx
// app/competences/page.tsx
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import SkillCard from "@/components/SkillCard";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Compétences",
  description:
    "Découvrez mes compétences en développement web, mobile, logiciel, data/IA, IoT, électronique et administration système.",
};

export default function CompetencesPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionTitle
            title="Compétences"
            subtitle="7 domaines d'expertise couvrant l'informatique et l'électronique"
          />
        </AnimatedSection>

        <div className="space-y-16">
          {skillCategories.map((category, ci) => (
            <AnimatedSection key={category.id} delay={ci * 0.1}>
              <div id={category.id} className="scroll-mt-24">
                <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                <p className="text-light-muted dark:text-dark-muted mb-6">
                  {category.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
                  {category.skills.map((skill, si) => (
                    <SkillCard
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={si}
                    />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

### Task 8: Page Projets

**Files:**
- Create: `components/ProjectCard.tsx`
- Create: `components/ProjectFilter.tsx`
- Create: `app/projets/page.tsx`
- Create: `app/projets/[slug]/page.tsx`

- [ ] **Step 1: Carte de projet**

```tsx
// components/ProjectCard.tsx
import Link from "next/link";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const catColors: Record<string, string> = {
    web: "border-accent text-accent",
    mobile: "border-accent-green text-accent-green",
    logiciel: "border-secondary text-secondary",
    data: "border-accent-yellow text-accent-yellow",
    iot: "border-accent-orange text-accent-orange",
    electronique: "border-[#ec4899] text-[#ec4899]",
    embarque: "border-[#06b6d4] text-[#06b6d4]",
  };

  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group block p-6 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-accent/50 transition-all hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${catColors[project.category] || "border-accent text-accent"}`}
        >
          {project.category}
        </span>
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {project.year}
        </span>
      </div>

      <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-light-muted dark:text-dark-muted mb-4 line-clamp-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded-full bg-light-border dark:bg-dark-border"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.links.github && (
        <div className="flex items-center gap-1 text-xs text-light-muted dark:text-dark-muted">
          <FiGithub className="w-3.5 h-3.5" /> Voir le code
        </div>
      )}
    </Link>
  );
}
```

- [ ] **Step 2: Filtre de projets**

```tsx
// components/ProjectFilter.tsx
"use client";

import { categories } from "@/data/projects";

interface ProjectFilterProps {
  active: string;
  onFilter: (category: string) => void;
}

export default function ProjectFilter({ active, onFilter }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-10">
      <button
        onClick={() => onFilter("all")}
        className={`px-4 py-2 rounded-lg text-sm transition-colors ${
          active === "all"
            ? "bg-accent text-white"
            : "border border-light-border dark:border-dark-border hover:bg-light-border dark:hover:bg-dark-border"
        }`}
      >
        Tous
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onFilter(cat.id)}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            active === cat.id
              ? "bg-accent text-white"
              : "border border-light-border dark:border-dark-border hover:bg-light-border dark:hover:bg-dark-border"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Page listing des projets**

```tsx
// app/projets/page.tsx
"use client";

import { useState } from "react";
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilter from "@/components/ProjectFilter";
import { projects } from "@/data/projects";

export default function ProjetsPage() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionTitle
            title="Projets"
            subtitle="Découvrez mes réalisations par domaine"
          />
        </AnimatedSection>

        <ProjectFilter active={filter} onFilter={setFilter} />

        {filtered.length === 0 ? (
          <p className="text-center text-light-muted dark:text-dark-muted py-12">
            Aucun projet dans cette catégorie pour le moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <AnimatedSection key={project.slug} delay={i * 0.05}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Page détail d'un projet**

```tsx
// app/projets/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { FiGithub, FiExternalLink, FiArrowLeft } from "react-icons/fi";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/projets"
          className="inline-flex items-center gap-2 text-sm text-light-muted dark:text-dark-muted hover:text-accent transition-colors mb-8"
        >
          <FiArrowLeft /> Retour aux projets
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-xs px-2 py-0.5 rounded-full border text-accent border-accent">
            {project.category}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-light-border dark:bg-dark-border">
            {project.year}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-sm px-3 py-1 rounded-full bg-light-border dark:bg-dark-border"
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="text-light-muted dark:text-dark-muted leading-relaxed mb-8">
          {project.longDescription}
        </p>

        <div className="flex gap-4">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-light-border dark:border-dark-border rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            >
              <FiGithub /> Code source
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors"
            >
              <FiExternalLink /> Démo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

### Task 9: Pages secondaires (À propos, Expérience, CV, Contact)

**Files:**
- Create: `app/propos/page.tsx`
- Create: `components/ExperienceSection.tsx`
- Create: `app/experience/page.tsx`
- Create: `app/cv/page.tsx`
- Create: `components/ContactForm.tsx`
- Create: `app/contact/page.tsx`

- [ ] **Step 1: Page À propos**

```tsx
// app/propos/page.tsx
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez mon parcours et ma vision multidisciplinaire.",
};

export default function ProposPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <SectionTitle
            title="À propos"
            subtitle="Qui je suis et ce qui me motive"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-light-muted dark:text-dark-muted">
            <p>
              Je suis <strong>Alec K.</strong>, étudiant en Master 2 Électronique
              Informatique Industriel (EII) à l&apos;ESP Antsiranana, avec une
              passion pour la technologie dans toutes ses dimensions.
            </p>
            <p>
              Mon parcours unique me permet de comprendre un projet à la fois du
              côté <strong>logiciel</strong> (web, mobile, data/IA) et du côté{" "}
              <strong>matériel</strong> (électronique, IoT, systèmes embarqués).
              Cette double compétence est mon plus grand atout.
            </p>
            <p>
              Basé à Antsiranana (Madagascar), je suis ouvert aux opportunités
              en télétravail comme sur site.
            </p>
          </div>

          {/* Formation timeline */}
          <div className="mt-12">
            <h3 className="text-xl font-bold mb-6">Formation</h3>
            <div className="space-y-6">
              {[
                {
                  date: "2024 - 2026",
                  title: "Master 2 EII (Électronique Informatique Industriel)",
                  school: "ESP Antsiranana",
                },
                {
                  date: "2021 - 2024",
                  title: "Licence en Électronique, Informatique et Technologique",
                  school: "ESP Antsiranana",
                },
                {
                  date: "2019",
                  title: "BAC Série C",
                  school: "Lycée Jacques Rabemananjara, Tamatave",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <div className="w-px flex-1 bg-light-border dark:bg-dark-border" />
                  </div>
                  <div className="pb-6">
                    <span className="text-xs text-accent font-mono">
                      {item.date}
                    </span>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-light-muted dark:text-dark-muted">
                      {item.school}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Page Expérience**

```tsx
// app/experience/page.tsx
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import { FiBriefcase, FiBook } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Expérience",
  description: "Mon parcours professionnel et académique.",
};

const experiences = [
  {
    type: "stage",
    title: "Stage — Administration et sécurité des réseaux",
    company: "ESP Antsiranana",
    date: "2023 (1 mois)",
    description:
      "Administration réseau, sécurité système, maintenance informatique.",
    icon: FiBriefcase,
  },
  {
    type: "job",
    title: "Dépannage informatique & électronique",
    company: "Indépendant",
    date: "2020 - Présent",
    description:
      "Réparation d'ordinateurs, smartphones, appareils électroniques pour particuliers.",
    icon: FiBriefcase,
  },
];

const trainings = [
  {
    title: "Initiation à Linux",
    platform: "OpenClassroom",
    year: "2025",
  },
  {
    title: "Requêter avec SQL",
    platform: "OpenClassroom",
    year: "2025",
  },
  {
    title: "Git & GitHub",
    platform: "OpenClassroom",
    year: "2025",
  },
  {
    title: "Framework Django (débutant + avancé)",
    platform: "OpenClassroom",
    year: "2024",
  },
  {
    title: "Formation en énergie solaire",
    platform: "Lycée Technique Antsiranana",
    year: "2022",
  },
  {
    title: "Formation en électrotechnique (rembobinage)",
    platform: "Lycée Technique Antsiranana",
    year: "2020",
  },
];

export default function ExperiencePage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <SectionTitle
            title="Expérience"
            subtitle="Mon parcours professionnel et formations"
          />
        </AnimatedSection>

        {/* Expériences */}
        <AnimatedSection delay={0.1}>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <FiBriefcase className="w-5 h-5 text-accent" />
            Expériences professionnelles
          </h3>
          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card"
              >
                <div className="flex items-start gap-3">
                  <exp.icon className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">{exp.title}</h4>
                    <p className="text-sm text-accent">{exp.company}</p>
                    <span className="text-xs text-light-muted dark:text-dark-muted">
                      {exp.date}
                    </span>
                    <p className="text-sm text-light-muted dark:text-dark-muted mt-2">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Formations */}
        <AnimatedSection delay={0.2}>
          <div className="mt-12">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FiBook className="w-5 h-5 text-accent" />
              Formations complémentaires
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trainings.map((t, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card"
                >
                  <h4 className="font-medium text-sm">{t.title}</h4>
                  <p className="text-xs text-light-muted dark:text-dark-muted">
                    {t.platform} · {t.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Page CV**

```tsx
// app/cv/page.tsx
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import { FiDownload } from "react-icons/fi";

export const metadata: Metadata = {
  title: "CV",
  description: "Téléchargez mon CV ou consultez-le en ligne.",
};

const skillList = [
  {
    category: "Développement Web",
    items: "HTML/CSS, JavaScript, TypeScript, React, Next.js, Django, Node.js, SQL",
  },
  {
    category: "Développement Logiciel",
    items: "Python, C/C++, Java, C#",
  },
  {
    category: "Data / ML",
    items: "pandas, numpy, scikit-learn, matplotlib, seaborn",
  },
  {
    category: "IoT & Embarqué",
    items: "ESP32, Arduino, MQTT, PlatformIO, capteurs",
  },
  {
    category: "Électronique",
    items: "Conception PCB, instrumentation, dépannage, STM32",
  },
  {
    category: "SysAdmin & DevOps",
    items: "Linux, Git, Docker, administration réseau, virtualisation",
  },
];

export default function CVPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <div className="flex flex-col items-center mb-12">
            <SectionTitle title="Curriculum Vitae" subtitle="Mon parcours en bref" />
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors">
              <FiDownload className="w-4 h-4" /> Télécharger le PDF
            </button>
          </div>
        </AnimatedSection>

        {/* Aperçu du CV */}
        <AnimatedSection delay={0.1}>
          <div className="p-8 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            {/* Header */}
            <div className="text-center mb-8 pb-8 border-b border-light-border dark:border-dark-border">
              <h1 className="text-2xl font-bold">Alec K.</h1>
              <p className="text-accent">Fullstack · Data/ML · Électronique · IoT</p>
              <p className="text-sm text-light-muted dark:text-dark-muted mt-1">
                Antsiranana, Madagascar | alecken50@gmail.com
              </p>
            </div>

            {/* Profil */}
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-3">Profil</h2>
              <p className="text-sm text-light-muted dark:text-dark-muted">
                Étudiant en Master 2 EII avec une double compétence en
                développement logiciel/data et en électronique/IoT. Capacité à
                comprendre et intervenir sur toute la chaîne d&apos;un projet
                technologique.
              </p>
            </div>

            {/* Compétences */}
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-3">Compétences</h2>
              <div className="space-y-3">
                {skillList.map((s) => (
                  <div key={s.category}>
                    <h3 className="text-sm font-semibold text-accent">
                      {s.category}
                    </h3>
                    <p className="text-sm text-light-muted dark:text-dark-muted">
                      {s.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Formation */}
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-3">Formation</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold">
                    Master 2 EII — ESP Antsiranana (2024-2026)
                  </p>
                  <p className="text-sm text-light-muted dark:text-dark-muted">
                    Électronique Informatique Industriel
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    Licence EIT — ESP Antsiranana (2021-2024)
                  </p>
                  <p className="text-sm text-light-muted dark:text-dark-muted">
                    Électronique, Informatique et Technologique
                  </p>
                </div>
              </div>
            </div>

            {/* Langues */}
            <div>
              <h2 className="text-lg font-bold mb-3">Langues</h2>
              <div className="flex gap-6 text-sm">
                <span>
                  <strong>Français</strong> — Courant
                </span>
                <span>
                  <strong>Malgache</strong> — Langue maternelle
                </span>
                <span>
                  <strong>Anglais</strong> — Technique
                </span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Formulaire de contact**

```tsx
// components/ContactForm.tsx
"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/ton-id", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Nom *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium mb-2">
          Sujet
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card focus:outline-none focus:ring-2 focus:ring-accent transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto px-8 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors disabled:opacity-50"
      >
        {status === "sending" ? "Envoi..." : "Envoyer"}
      </button>

      {status === "success" && (
        <p className="text-accent-green text-sm">Message envoyé avec succès !</p>
      )}
      {status === "error" && (
        <p className="text-red-500 text-sm">
          Erreur lors de l&apos;envoi. Veuillez réessayer.
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 5: Page Contact**

```tsx
// app/contact/page.tsx
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import { HiMail } from "react-icons/hi";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez-moi pour vos projets.",
};

export default function ContactPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionTitle
            title="Contact"
            subtitle="Discutons de votre projet"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <AnimatedSection delay={0.1}>
            <ContactForm />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Autres moyens de me joindre
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:alecken50@gmail.com"
                    className="flex items-center gap-3 text-light-muted dark:text-dark-muted hover:text-accent transition-colors"
                  >
                    <HiMail className="w-5 h-5" /> alecken50@gmail.com
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ken-alec-bb589233a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-light-muted dark:text-dark-muted hover:text-accent transition-colors"
                  >
                    <FiLinkedin className="w-5 h-5" /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-light-muted dark:text-dark-muted hover:text-accent transition-colors"
                  >
                    <FiGithub className="w-5 h-5" /> GitHub
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Disponibilité</h3>
                <p className="text-sm text-light-muted dark:text-dark-muted">
                  Actuellement en Master 2, disponible pour des missions en
                  temps partiel, stages ou projets freelance à partir de
                  décembre 2026.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
```

---

### Task 10: Build & Test

- [ ] **Step 1: Vérifier que le build passe**

```bash
cd "F:/Site developeur"
npm run build
```

Expected: Successful build with no errors

- [ ] **Step 2: Vérifier le dev server**

```bash
cd "F:/Site developeur"
npm run dev
```

Expected: Server starts on localhost:3000

- [ ] **Step 3: Ajouter .gitignore (déjà fait)**

```
.superpowers/
node_modules/
.next/
.env
.env.local
```

---

## Remaining after build

1. Remplir `data/projects.ts` avec tes vrais projets
2. Ajouter ton vrai CV en PDF dans `public/`
3. Configurer Formspree (ou Resend) pour le formulaire de contact
4. Déployer sur Vercel
5. Mettre à jour ton profil LinkedIn avec les compétences du site
