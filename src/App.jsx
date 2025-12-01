import React from "react";
import AppRouter from "./AppRouter";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { TextSizeProvider } from "./context/TextSizeContext";
import { ColorThemeProvider } from "./context/ColorThemeContext";
import { ScreenReaderProvider } from "./context/ScreenReaderContext";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
      <TextSizeProvider>
        <ColorThemeProvider>
          <ScreenReaderProvider>
            <AppRouter />
          </ScreenReaderProvider>
        </ColorThemeProvider>
      </TextSizeProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
