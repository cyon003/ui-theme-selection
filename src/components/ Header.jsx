import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function Header() {
  const { language } = useContext(SettingsContext);

  const title = language === "en" ? "Welcome" : "ยินดีต้อนรับ";

  return (
    <header className="card">
      <h1>{title}</h1>
    </header>
  );
}
