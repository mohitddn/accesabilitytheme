import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Sidebar() {
  const { t } = useLanguage();

  const menuItems = [
    { name: t("dashboard"), path: "/" },
    { name: t("settings"), path: "/settings" },
    { name: t("users"), path: "/users" },
  ];

  return (
    <aside
      className="w-64 h-screen p-6 transition-all duration-300"
      style={{
        backgroundColor: "var(--sidebar-bg)",
        color: "var(--sidebar-text)",
      }}
    >
      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className="block px-4 py-2 rounded-lg font-medium transition-all duration-200"
          style={({ isActive }) =>
            isActive
              ? {
                  backgroundColor: "var(--menu-active-bg)",
                  color: "var(--menu-active-text)",
                }
              : {}
          }
        >
          {item.name}
        </NavLink>
      ))}
    </aside>
  );
}
