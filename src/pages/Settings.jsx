import { useLanguage } from "../context/LanguageContext";

export default function Settings() {
  const { t } = useLanguage();

  return (
    <div className="p-6 text-xl font-bold">
        <h1 style={{
        backgroundColor: "var(--sidebar-bg)",
        color: "var(--sidebar-text)",
      }} className="text-xl font-bold p-3 mb-3 rounded-md">{t("welcome")}</h1>
        
      {t("settings_title")}
    </div>
  );
}
