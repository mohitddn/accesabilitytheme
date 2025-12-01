import React, { createContext, useContext } from "react";
import { useTheme } from "./ThemeContext";

const ColorThemeContext = createContext();
export function useColorTheme() { return useContext(ColorThemeContext); }

export function ColorThemeProvider({ children }) {
  const { color, changeColor } = useTheme();
  return (
    <ColorThemeContext.Provider value={{ color, changeColor }}>
      {children}
    </ColorThemeContext.Provider>
  );
}
