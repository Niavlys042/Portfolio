export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  collaborators?: string[];
  images?: string[];
  videos?: string[];
  links: {
    github?: string;
    demo?: string;
  };
  year: number;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "robot-mobile-autonome",
    title: "Robot Mobile Autonome — Évitement d'Obstacles par ML",
    category: "embarque",
    description:
      "Robot mobile autonome utilisant l'apprentissage supervisé pour éviter les obstacles.",
    longDescription:
      "Projet de robotique mobile autonome réalisé en binôme avec RASETA Boris Eliot Gracie. Le robot utilise un ESP32, Arduino, des moteurs DC 12V avec driver L298N, un MPU5060, servomoteurs et capteurs HC-SR04. L'évitement d'obstacles est basé sur un modèle d'apprentissage supervisé. Mon rôle a couvert à la fois la partie électronique (câblage, capteurs, motorisation) et l'IA (modèle de décision).",
    technologies: ["ESP32", "Arduino", "L298N", "MPU5060", "HC-SR04", "Python"],
    collaborators: ["RASETA Boris Eliot Gracie"],
    images: ["/images/robot-1.jpg", "/images/robot-2.jpg", "/images/robot-3.jpg"],
    links: {},
    year: 2025,
    featured: true,
  },
  {
    slug: "coffre-fort-intelligent",
    title: "Coffre Fort Intelligent",
    category: "iot",
    description:
      "Système de coffre-fort connecté avec contrôle d'accès sécurisé.",
    longDescription:
      "Projet de coffre-fort intelligent combinant électronique embarquée et IoT, réalisé en binôme avec TOTOZANDRY Britho Marcel. Le système intègre un contrôle d'accès par code/clé, des capteurs d'état, et une notification en cas d'intrusion. Projet illustrant la maîtrise de la sécurité physique et logicielle, du capteur à l'interface de contrôle.",
    technologies: ["ESP32", "Arduino", "Capteurs", "Actionneurs"],
    collaborators: ["TOTOZANDRY Britho Marcel"],
    images: ["/images/coffre-1.jpg", "/images/coffre-2.jpg", "/images/coffre-3.jpg"],
    links: {},
    year: 2025,
    featured: true,
  },
  {
    slug: "contenna-guide-onde",
    title: "Contenna — Guide d'Onde pour Signal WiFi",
    category: "electronique",
    description:
      "Conception d'un guide d'onde pour améliorer la qualité du signal WiFi.",
    longDescription:
      "Mini-projet de 5ème année visant à améliorer la qualité du signal WiFi par la conception d'un guide d'onde antennaire (Contenna). Projet en monôme utilisant ESP32 et Arduino pour les mesures et tests de performance. Application pratique d'électromagnétisme et d'optimisation de transmission.",
    technologies: ["ESP32", "Arduino", "RF", "Antennes"],
    links: {},
    year: 2026,
    featured: false,
  },
  {
    slug: "site-web-stage",
    title: "Site Web — Stage Administration Réseaux",
    category: "web",
    description:
      "Développement d'un site web lors du stage en administration et sécurité des réseaux.",
    longDescription:
      "Lors de mon stage d'un mois à l'ESP Antsiranana en Administration et sécurité des réseaux, j'ai participé au développement d'un site web, à la saisie de données et à l'installation de systèmes en dualboot. Mission complète couvrant le développement web et l'administration système.",
    technologies: ["HTML/CSS", "JavaScript", "Linux", "Dualboot"],
    links: {},
    year: 2023,
    featured: false,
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
