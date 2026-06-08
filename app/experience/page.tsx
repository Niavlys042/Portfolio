import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import { FiBriefcase, FiBook } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Expérience",
  description: "Mon parcours professionnel et académique.",
};

const experiences: ({
  type: string;
  title: string;
  company: string;
  date: string;
  description: string;
  images?: string[];
  icon: React.ComponentType<{ className?: string }>;
})[] = [
  {
    type: "job",
    title: "Dépannage informatique & électronique",
    company: "Indépendant",
    date: "2021 - Présent",
    description:
      "Réparation d'ordinateurs (matériel et logiciel), enceintes, subwoofers et appareils électroniques pour particuliers. Diagnostics, remplacement de composants, optimisation système.",
    images: [
      "/images/depanage-1.jpg",
      "/images/depanage-2.jpg",
      "/images/depanage-3.jpg",
    ],
    icon: FiBriefcase,
  },
  {
    type: "stage",
    title: "Stage — Administration et sécurité des réseaux",
    company: "ESP Antsiranana",
    date: "2023 (1 mois)",
    description:
      "Développement d'un site web, saisie de données, installation de systèmes en dualboot (Linux/Windows), administration réseau et sécurité système.",
    icon: FiBriefcase,
  },
  {
    type: "freelance",
    title: "Freelance — Missions diverses",
    company: "SproutGigs",
    date: "2023 - Présent",
    description:
      "Missions freelance en ligne : développement web, saisie de données, support technique.",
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
                  <exp.icon className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold">{exp.title}</h4>
                    <p className="text-sm text-accent">{exp.company}</p>
                    <span className="text-xs text-light-muted dark:text-dark-muted">
                      {exp.date}
                    </span>
                    <p className="text-sm text-light-muted dark:text-dark-muted mt-2">
                      {exp.description}
                    </p>
                    {exp.images && exp.images.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mt-4">
                        {exp.images.map((img, j) => (
                          <div
                            key={j}
                            className="relative aspect-video rounded-lg overflow-hidden border border-light-border dark:border-dark-border"
                          >
                            <Image
                              src={img}
                              alt={`Dépannage - ${j + 1}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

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
