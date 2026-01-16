import { createContext, useEffect, useMemo, useState } from "react";

export const SettingsContext = createContext(null);

const DEFAULTS = {
  theme: "light",
  language: "en",
};

const STORAGE_KEY = "app-settings";

export function SettingsProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULTS.theme);
  const [language, setLanguageState] = useState(DEFAULTS.language);

  // 2) Load from localStorage when app starts
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const saved = JSON.parse(raw);
      if (saved?.theme === "light" || saved?.theme === "dark") {
        setThemeState(saved.theme);
      }
      if (saved?.language === "en" || saved?.language === "th") {
        setLanguageState(saved.language);
      }
    } catch (e) {
      // if broken JSON, ignore and use defaults
    }
  }, []);

  // 3) Save to localStorage whenever theme or language changes
  useEffect(() => {
    const settings = { theme, language };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [theme, language]);

  // Apply theme to whole app instantly (simple way)
  useEffect(() => {
    document.body.dataset.theme = theme; // "light" or "dark"
  }, [theme]);

  const setTheme = (t) => setThemeState(t);
  const setLanguage = (l) => setLanguageState(l);

  const resetSettings = () => {
    setThemeState(DEFAULTS.theme);
    setLanguageState(DEFAULTS.language);
  };

  const value = useMemo(
    () => ({ theme, language, setTheme, setLanguage, resetSettings }),
    [theme, language]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}
