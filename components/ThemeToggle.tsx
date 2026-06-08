"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HiSun, HiMoon } from "react-icons/hi";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
      aria-label="Basculer le thème"
    >
      {theme === "dark" ? (
        <HiSun className="w-5 h-5 text-accent-yellow" />
      ) : (
        <HiMoon className="w-5 h-5 text-secondary" />
      )}
    </button>
  );
}
