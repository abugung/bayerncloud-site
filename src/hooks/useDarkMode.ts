import { useState, useEffect } from "react";

export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const getThemePreference = () => {
      const htmlElement = document.documentElement;
      return htmlElement.classList.contains("dark") ? "dark" : "light";
    };

    const updateTheme = () => {
      const isDarkMode = getThemePreference() === "dark";
      setIsDark(isDarkMode);
    };

    // Initial check
    updateTheme();

    // Watch for HTML class changes
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return isDark;
};
