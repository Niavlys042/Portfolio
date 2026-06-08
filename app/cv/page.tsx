import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import {
  FiDownload,
  FiMail,
  FiMapPin,
  FiPhone,
  FiLinkedin,
  FiCalendar,
} from "react-icons/fi";
import {
  HiCode,
  HiChip,
  HiServer,
  HiTerminal,
  HiDatabase,
  HiLightningBolt,
  HiCube,
  HiBriefcase,
  HiAcademicCap,
  HiBadgeCheck,
  HiHeart,
} from "react-icons/hi";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum Vitae de ALEC K. — Développeur Fullstack, Data/ML, IoT & Électronique",
};

const contactInfo = [
  { icon: FiMail, text: "alecken50@gmail.com", href: "mailto:alecken50@gmail.com" },
  { icon: FiPhone, text: "+261 32 98 552 57", href: "tel:+261329855257" },
  { icon: FiMapPin, text: "Antsiranana, Madagascar" },
  {
    icon: FiLinkedin,
    text: "ken-alec",
    href: "https://www.linkedin.com/in/ken-alec-bb589233a",
  },
];

const skillCategories = [
  {
    icon: HiCode,
    title: "Développement Web",
    items: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Django", "SQL"],
  },
  {
    icon: HiTerminal,
    title: "Développement Logiciel",
    items: ["Python", "C/C++", "Java", "C#"],
  },
  {
    icon: HiDatabase,
    title: "Data / ML",
    items: ["pandas", "numpy", "scikit-learn", "matplotlib", "seaborn"],
  },
  {
    icon: HiCube,
    title: "IoT & Embarqué",
    items: ["ESP32", "Arduino", "MQTT", "PlatformIO", "STM32"],
  },
  {
    icon: HiChip,
    title: "Électronique",
    items: ["Conception PCB", "Instrumentation", "Dépannage"],
  },
  {
    icon: HiServer,
    title: "SysAdmin & DevOps",
    items: ["Linux", "Git", "Docker", "Réseau", "Virtualisation"],
  },
  {
    icon: HiLightningBolt,
    title: "Outils & Création",
    items: ["Blender", "Photoshop", "SolidWorks ?", "Microsoft Office"],
  },
];

const experiences = [
  {
    period: "2024",
    title: "Stage développeur",
    company: "AMI Informatique",
    description:
      "Stage de 3 mois en développement logiciel et maintenance de solutions informatiques.",
  },
  {
    period: "2023",
    title: "Stage administration réseau & sécurité",
    company: "ESP Antsiranana",
    description:
      "Stage d'un mois à l'Administration et sécurité des réseaux et des systèmes informatiques de l'ESP Antsiranana.",
  },
];

const formations = [
  {
    period: "2024 – 2026",
    title: "Master 2 — EII",
    school: "ESP Antsiranana",
    desc: "Électronique Informatique Industriel",
  },
  {
    period: "2021 – 2024",
    title: "Licence — EIT",
    school: "ESP Antsiranana",
    desc: "Électronique, Informatique et Technologique (Mention STIC)",
  },
  {
    period: "2019",
    title: "BAC Série C",
    school: "",
    desc: "",
  },
  {
    period: "2015",
    title: "BEPC",
    school: "",
    desc: "",
  },
];

const certifications = [
  "2024 — Stage AMI Informatique (3 mois)",
  "2023 — Administration & sécurité des réseaux, ESP Antsiranana (1 mois)",
  "2022 — Formation en énergie solaire",
  "2020 — Formation en électrotechnique (rembobinage)",
  "2020 — Formation en dactylographie",
];

const interests = [
  "Échecs",
  "Lecture",
  "Danse de salon",
  "Football",
  "Kung-fu",
];

const languages = [
  { name: "Français", level: "Courant", stars: 5 },
  { name: "Anglais", level: "Technique", stars: 3 },
  { name: "Malgache", level: "Maternelle", stars: 5 },
];

export default function CVPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-5xl mx-auto">
        <AnimatedSection>
          <div className="flex flex-col items-center mb-12">
            <SectionTitle
              title="Curriculum Vitae"
              subtitle="Mon parcours en bref"
            />
            <a
              href="/cv/CV_ALEC.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors"
            >
              <FiDownload className="w-4 h-4" /> Télécharger le PDF
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="grid md:grid-cols-[280px_1fr] gap-0 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card overflow-hidden">
            {/* ===== SIDEBAR ===== */}
            <div className="bg-light-bg/50 dark:bg-dark-bg/50 p-6 md:p-8 border-b md:border-b-0 md:border-r border-light-border dark:border-dark-border">
              {/* En-tête compact */}
              <div className="text-center mb-6 pb-6 border-b border-light-border dark:border-dark-border">
                <h1 className="text-xl font-bold">ALEC K.</h1>
                <p className="text-xs text-accent font-mono mt-1">
                  Fullstack · Data/ML · IoT · Électronique
                </p>
              </div>

              {/* Contact */}
              <div className="mb-6">
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <FiMail className="w-3.5 h-3.5 text-accent" /> Contact
                </h3>
                <ul className="space-y-2.5">
                  {contactInfo.map((item) => (
                    <li key={item.text}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start gap-2.5 text-xs text-light-muted dark:text-dark-muted hover:text-accent transition-colors"
                        >
                          <item.icon className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span>{item.text}</span>
                        </a>
                      ) : (
                        <span className="flex items-start gap-2.5 text-xs text-light-muted dark:text-dark-muted">
                          <item.icon className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span>{item.text}</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Langues */}
              <div className="mb-6">
                <h3 className="text-sm font-bold mb-3">Langues</h3>
                <div className="space-y-2.5">
                  {languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium">{lang.name}</span>
                        <span className="text-light-muted dark:text-dark-muted">
                          {lang.level}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-1.5 flex-1 rounded-full ${
                              i < lang.stars
                                ? "bg-accent"
                                : "bg-light-border dark:bg-dark-border"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Centres d'intérêt */}
              <div>
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <HiHeart className="w-3.5 h-3.5 text-accent" /> Centres d&apos;intérêt
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {interests.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs border border-light-border dark:border-dark-border rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ===== CONTENU PRINCIPAL ===== */}
            <div className="p-6 md:p-8 space-y-6">
              {/* Profil */}
              <div>
                <h2 className="text-base font-bold flex items-center gap-2 mb-3">
                  <HiBadgeCheck className="w-4 h-4 text-accent" /> Profil
                </h2>
                <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                  Développeur multidisciplinaire passionné par l&apos;innovation et la résolution
                  de problèmes complexes. Titulaire d&apos;une Licence en Électronique, Informatique
                  et Technologique, je possède une double compétence en développement logiciel/data
                  et en électronique/IoT, me permettant d&apos;intervenir sur toute la chaîne d&apos;un
                  projet technologique. Mon projet professionnel est de devenir expert en
                  développement logiciel et technologies informatiques, en concevant des
                  applications web et mobiles innovantes, avec l&apos;ambition de fonder une
                  société de services
                  informatiques.
                </p>
              </div>

              {/* Compétences techniques */}
              <div>
                <h2 className="text-base font-bold flex items-center gap-2 mb-3">
                  <HiCode className="w-4 h-4 text-accent" /> Compétences techniques
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.title}
                      className="p-3 rounded-lg border border-light-border dark:border-dark-border"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <cat.icon className="w-3.5 h-3.5 text-accent" />
                        <h3 className="text-xs font-semibold">{cat.title}</h3>
                      </div>
                      <p className="text-xs text-light-muted dark:text-dark-muted">
                        {cat.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expérience */}
              <div>
                <h2 className="text-base font-bold flex items-center gap-2 mb-3">
                  <HiBriefcase className="w-4 h-4 text-accent" /> Expérience professionnelle
                </h2>
                <div className="space-y-3">
                  {experiences.map((exp) => (
                    <div
                      key={exp.title}
                      className="relative pl-5 border-l-2 border-accent/30"
                    >
                      <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent" />
                      <p className="text-xs text-accent font-mono">{exp.period}</p>
                      <p className="text-sm font-semibold">{exp.title}</p>
                      <p className="text-xs text-light-muted dark:text-dark-muted">
                        {exp.company}
                      </p>
                      <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formation */}
              <div>
                <h2 className="text-base font-bold flex items-center gap-2 mb-3">
                  <HiAcademicCap className="w-4 h-4 text-accent" /> Formation
                </h2>
                <div className="space-y-3">
                  {formations.map((f) => (
                    <div
                      key={f.title}
                      className="relative pl-5 border-l-2 border-secondary/30"
                    >
                      <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-secondary" />
                      <p className="text-xs text-secondary font-mono">{f.period}</p>
                      <p className="text-sm font-semibold">{f.title}</p>
                      {f.school && (
                        <p className="text-xs text-light-muted dark:text-dark-muted">
                          {f.school}
                        </p>
                      )}
                      {f.desc && (
                        <p className="text-xs text-light-muted dark:text-dark-muted">
                          {f.desc}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Formations */}
              <div>
                <h2 className="text-base font-bold flex items-center gap-2 mb-3">
                  <HiBadgeCheck className="w-4 h-4 text-accent" /> Certifications & Formations
                  complémentaires
                </h2>
                <ul className="space-y-1.5">
                  {certifications.map((cert) => (
                    <li
                      key={cert}
                      className="text-sm text-light-muted dark:text-dark-muted flex items-start gap-2"
                    >
                      <span className="text-accent mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
