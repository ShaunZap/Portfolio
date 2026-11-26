import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "dark" | "light";

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") return "dark";

  const stored = window.localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;

  const media = window.matchMedia?.("(prefers-color-scheme: light)");
  return media?.matches ? "light" : "dark";
};

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: light)");

    const applySystemTheme = () => {
      if (localStorage.getItem("theme")) return;
      setTheme(media?.matches ? "light" : "dark");
    };

    const syncTheme = () => {
      const next = document.documentElement.getAttribute("data-theme");
      if (next === "light" || next === "dark") setTheme(next);
    };

    media?.addEventListener?.("change", applySystemTheme);
    window.addEventListener("portfolio:theme-change", syncTheme);

    return () => {
      media?.removeEventListener?.("change", applySystemTheme);
      window.removeEventListener("portfolio:theme-change", syncTheme);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <button
      type="button"
      className="header-icon-button theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      aria-pressed={theme === "light"}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      {theme === "dark" ? (
        <Moon size={20} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Sun size={20} strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
