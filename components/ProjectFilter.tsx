"use client";

import { categories } from "@/data/projects";

interface ProjectFilterProps {
  active: string;
  onFilter: (category: string) => void;
}

export default function ProjectFilter({ active, onFilter }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-10">
      <button
        onClick={() => onFilter("all")}
        className={`px-4 py-2 rounded-lg text-sm transition-colors ${
          active === "all"
            ? "bg-accent text-white"
            : "border border-light-border dark:border-dark-border hover:bg-light-border dark:hover:bg-dark-border"
        }`}
      >
        Tous
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onFilter(cat.id)}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            active === cat.id
              ? "bg-accent text-white"
              : "border border-light-border dark:border-dark-border hover:bg-light-border dark:hover:bg-dark-border"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
