import React, { createContext, useContext, useState } from "react";

const ScreenReaderContext = createContext();
export function useScreenReader() { return useContext(ScreenReaderContext); }

export function ScreenReaderProvider({ children }) {
  const [enabled, setEnabled] = useState(false);

  const speak = (text) => {
    if (!enabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  return (
    <ScreenReaderContext.Provider value={{ enabled, setEnabled, speak }}>
      {children}
    </ScreenReaderContext.Provider>
  );
}
