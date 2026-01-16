import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } =
    useContext(SettingsContext);

  return (
    <section className="card">
      <h2>Settings</h2>

      <div className="row">
        <p><b>Theme:</b></p>
        <button
          className={theme === "light" ? "active" : ""}
          onClick={() => setTheme("light")}
        >
          Light
        </button>
        <button
          className={theme === "dark" ? "active" : ""}
          onClick={() => setTheme("dark")}
        >
          Dark
        </button>
      </div>

      <div className="row">
        <p><b>Language:</b></p>
        <button
          className={language === "en" ? "active" : ""}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>
        <button
          className={language === "th" ? "active" : ""}
          onClick={() => setLanguage("th")}
        >
          TH
        </button>
      </div>

      <div className="row">
        <button className="danger" onClick={resetSettings}>
          Reset
        </button>
      </div>
    </section>
  );
}
