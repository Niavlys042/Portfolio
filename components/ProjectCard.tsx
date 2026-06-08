import Link from "next/link";
import { FiGithub } from "react-icons/fi";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

const catColors: Record<string, string> = {
  web: "border-accent text-accent",
  mobile: "border-accent-green text-accent-green",
  logiciel: "border-secondary text-secondary",
  data: "border-accent-yellow text-accent-yellow",
  iot: "border-accent-orange text-accent-orange",
  electronique: "border-[#ec4899] text-[#ec4899]",
  embarque: "border-[#06b6d4] text-[#06b6d4]",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group block p-6 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-accent/50 transition-all hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${catColors[project.category] || "border-accent text-accent"}`}
        >
          {project.category}
        </span>
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {project.year}
        </span>
      </div>

      <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-light-muted dark:text-dark-muted mb-4 line-clamp-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded-full bg-light-border dark:bg-dark-border"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.links.github && (
        <div className="flex items-center gap-1 text-xs text-light-muted dark:text-dark-muted">
          <FiGithub className="w-3.5 h-3.5" /> Voir le code
        </div>
      )}
    </Link>
  );
}
