export interface Skill {
  name: string;
  level: number;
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
