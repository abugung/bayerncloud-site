"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check actual DOM state from localStorage/current class
    const savedTheme = localStorage.getItem("theme");
    const isDarkMode = savedTheme === "dark" || document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleThemeChange = () => {
    const newTheme = isDark ? "light" : "dark";
    setIsDark(!isDark);

    // Update localStorage
    localStorage.setItem("theme", newTheme);

    // Update DOM
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(newTheme);
  };

  return (
    <button
      onClick={handleThemeChange}
      className="rounded-lg bg-outline px-4 py-2 text-sm font-medium text-foreground hover:opacity-90 space-x-3"
      aria-label="Toggle theme"
    >
      <span>{isDark ? "☀️" : "🌙"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
      {/* {isDark ? "☀️ Light" : "🌙 Dark"} */}
    </button>
  );
}
