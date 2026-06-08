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
