import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";
import { skillCategories } from "@/data/skills";

export default function Home() {
  return (
    <>
      <HeroSection />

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

      <section className="py-20 px-4">
        <AnimatedSection>
          <div className="max-w-2xl mx-auto text-center p-12 rounded-2xl border border-light-border dark:border-dark-border bg-gradient-to-br from-accent/5 to-secondary/5">
            <h2 className="text-3xl font-bold mb-4">Prêt à collaborer ?</h2>
            <p className="text-light-muted dark:text-dark-muted mb-6">
              Que ce soit pour du développement, de l&apos;électronique ou de
              l&apos;IoT, je suis disponible pour discuter de votre projet.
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
