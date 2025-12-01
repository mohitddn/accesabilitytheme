import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

const LS_KEY = "app:theme"; // stores mode + color

export function ThemeProvider({ children }) {
  // load persisted theme state
  const [mode, setMode] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.mode || "light";
      }
    } catch {}
    return "light";
  });

  const [color, setColor] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.color || "theme-purple";
      }
    } catch {}
    return "theme-purple";
  });

  useEffect(() => {
    // apply mode
    if (mode === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");

    // apply color theme class (remove others then add)
    const themeClasses = ["theme-purple","theme-red","theme-blue","theme-green","theme-gray"];
    document.documentElement.classList.remove(...themeClasses);
    document.documentElement.classList.add(color);

    // persist
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ mode, color }));
    } catch {}
  }, [mode, color]);

  const toggleMode = () => setMode((m) => (m === "dark" ? "light" : "dark"));
  const changeColor = (themeClass) => setColor(themeClass);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode, color, changeColor }}>
      {children}
    </ThemeContext.Provider>
  );
}
