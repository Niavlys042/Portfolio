"use client";

import { motion } from "framer-motion";

interface SkillCardProps {
  name: string;
  level: number;
  index: number;
}

export default function SkillCard({ name, level, index }: SkillCardProps) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span>
        <span className="text-light-muted dark:text-dark-muted">{level}/5</span>
      </div>
      <div className="h-2 rounded-full bg-light-border dark:bg-dark-border overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${(level / 5) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-secondary"
        />
      </div>
    </div>
  );
}
