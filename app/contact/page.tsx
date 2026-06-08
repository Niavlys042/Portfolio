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
