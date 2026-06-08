"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowDown } from "react-icons/hi";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-secondary/5 dark:from-accent/10 dark:to-secondary/10" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <img
              src="/images/Profil1.jpg"
              alt="Alec K."
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow-lg"
            />
          </div>

          <p className="text-accent font-mono text-sm mb-4 tracking-widest uppercase">
            Portfolio Multidisciplinaire
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="block">ALEC</span>
            <span className="block text-2xl md:text-3xl lg:text-4xl text-light-muted dark:text-dark-muted mt-2">
              Fullstack · Data/ML · Électronique · IoT
            </span>
          </h1>
          <p className="text-lg md:text-xl text-light-muted dark:text-dark-muted max-w-2xl mx-auto mb-8">
            Développeur fullstack, data scientist, electronicien et architecte
            IoT.
            <span className="block mt-1">
              Master 2 en Électronique Informatique Industriel.
            </span>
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
            {
              label: "Data / IA",
              color: "border-accent-yellow text-accent-yellow",
            },
            { label: "IoT", color: "border-accent-orange text-accent-orange" },
            { label: "Électronique", color: "border-[#ec4899] text-[#ec4899]" },
            { label: "SysAdmin", color: "border-[#06b6d4] text-[#06b6d4]" },
          ].map((badge) => (
            <span
              key={badge.label}
              className={`px-3 py-1.5 text-sm border rounded-full font-medium ${badge.color}`}
            >
              {badge.label}
            </span>
          ))}
        </motion.div>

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
