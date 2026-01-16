import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function PreviewCard() {
  const { theme, language } = useContext(SettingsContext);

  const message =
    language === "en"
      ? "This is your preference preview."
      : "นี่คือหน้าตัวอย่างการตั้งค่า";

  return (
    <section className="card">
      <h2>Preview</h2>
      <p>
        <b>Current Theme:</b> {theme}
      </p>
      <p>
        <b>Current Language:</b> {language}
      </p>
      <p>{message}</p>
    </section>
  );
}
