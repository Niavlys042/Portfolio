import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { FiGithub, FiExternalLink, FiArrowLeft, FiUsers } from "react-icons/fi";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/projets"
          className="inline-flex items-center gap-2 text-sm text-light-muted dark:text-dark-muted hover:text-accent transition-colors mb-8"
        >
          <FiArrowLeft /> Retour aux projets
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {project.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-xs px-2 py-0.5 rounded-full border text-accent border-accent">
            {project.category}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-light-border dark:bg-dark-border">
            {project.year}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-sm px-3 py-1 rounded-full bg-light-border dark:bg-dark-border"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Collaborateurs */}
        {project.collaborators && project.collaborators.length > 0 && (
          <div className="mb-8 p-4 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <h3 className="flex items-center gap-2 font-semibold mb-2">
              <FiUsers className="w-4 h-4 text-accent" />
              Collaborateurs
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.collaborators.map((name) => (
                <span
                  key={name}
                  className="text-sm px-3 py-1 rounded-full bg-accent/10 text-accent"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Galerie d'images */}
        {project.images && project.images.length > 0 && (
          <div className="mb-8">
            <h3 className="font-semibold mb-4">Galerie</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.images.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-video rounded-xl overflow-hidden border border-light-border dark:border-dark-border"
                >
                  <Image
                    src={img}
                    alt={`${project.title} - Image ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vidéos */}
        {project.videos && project.videos.length > 0 && (
          <div className="mb-8">
            <h3 className="font-semibold mb-4">Vidéos</h3>
            <div className="space-y-4">
              {project.videos.map((video, i) => (
                <div
                  key={i}
                  className="aspect-video rounded-xl overflow-hidden border border-light-border dark:border-dark-border"
                >
                  <video
                    src={video}
                    controls
                    className="w-full h-full object-cover"
                  >
                    Votre navigateur ne supporte pas la lecture vidéo.
                  </video>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="text-light-muted dark:text-dark-muted leading-relaxed mb-8 whitespace-pre-line">
          {project.longDescription}
        </p>

        <div className="flex gap-4">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-light-border dark:border-dark-border rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            >
              <FiGithub /> Code source
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors"
            >
              <FiExternalLink /> Démo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
