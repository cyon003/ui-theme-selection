import Header from "./components/ Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";

export default function App() {
  return (
    <div className="container">
      <Header />
      <SettingsPanel />
      <PreviewCard />
    </div>
  );
}
