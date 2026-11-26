import { useEffect, useState } from "react";
import { Outlet, useOutletContext, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export type SiteLanguage = "fr" | "en";
export type SiteTheme = "dark" | "light";

type LayoutCtx = { language: SiteLanguage; theme: SiteTheme };

const Layout = () => {
  const [language, setLanguage] = useState<SiteLanguage>("fr");
  const [theme, setTheme] = useState<SiteTheme>(() => {
    if (typeof window !== "undefined") {
      // Le thème est déjà appliqué avant le rendu par le script inline d'index.html
      // (migration unique vers le mode clair incluse) ; on se contente de le lire ici.
      return (localStorage.getItem("theme") as SiteTheme) || "light";
    }
    return "light";
  });

  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div className="page-shell">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <main className="flex-1">
        <Outlet context={{ language, theme } satisfies LayoutCtx} />
      </main>
      <Footer />
    </div>
  );
};

export const useLanguage = () => useOutletContext<LayoutCtx>().language;
export const useTheme = () => useOutletContext<LayoutCtx>().theme;

export default Layout;
