import React, { createContext, useContext, useEffect, useState } from "react";

const TextSizeContext = createContext();
export function useTextSize() { return useContext(TextSizeContext); }

const LS_KEY = "app:textsize";

export function TextSizeProvider({ children }) {
  const [size, setSize] = useState(() => {
    try {
      return localStorage.getItem(LS_KEY) || "text-base";
    } catch { return "text-base"; }
  });

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, size); } catch {}
  }, [size]);

  const increase = () => setSize((s) => (s === "text-base" ? "text-lg" : "text-xl"));
  const decrease = () => setSize((s) => (s === "text-xl" ? "text-lg" : "text-base"));

  return (
    <TextSizeContext.Provider value={{ size, increase, decrease }}>
      {children}
    </TextSizeContext.Provider>
  );
}
