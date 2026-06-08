import Link from "next/link";
import { HiMail } from "react-icons/hi";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold font-mono mb-3">Alec K.</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">
              Fullstack · Data/ML · Électronique · IoT
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Navigation</h4>
            <div className="flex flex-col gap-2 text-sm text-light-muted dark:text-dark-muted">
              <Link href="/competences" className="hover:text-accent transition-colors">
                Compétences
              </Link>
              <Link href="/projets" className="hover:text-accent transition-colors">
                Projets
              </Link>
              <Link href="/cv" className="hover:text-accent transition-colors">
                CV
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact
              </Link>
            </div>
          </div>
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
