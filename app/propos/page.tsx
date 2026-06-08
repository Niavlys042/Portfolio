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
          <div className="space-y-4 text-light-muted dark:text-dark-muted leading-relaxed">
            <p>
              Je suis <strong>Alec K.</strong>, étudiant en Master 2
              Électronique Informatique Industriel (EII) à l&apos;ESP
              Antsiranana, avec une passion pour la technologie dans toutes ses
              dimensions.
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
                  title:
                    "Licence en Électronique, Informatique et Technologique",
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
