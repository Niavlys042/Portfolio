"use client";

import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilter from "@/components/ProjectFilter";
import { projects } from "@/data/projects";

export default function ProjetsPage() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionTitle
            title="Projets"
            subtitle="Découvrez mes réalisations par domaine"
          />
        </AnimatedSection>

        <ProjectFilter active={filter} onFilter={setFilter} />

        {filtered.length === 0 ? (
          <p className="text-center text-light-muted dark:text-dark-muted py-12">
            Aucun projet dans cette catégorie pour le moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <AnimatedSection key={project.slug} delay={i * 0.05}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
