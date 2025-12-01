



import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useTextSize } from "../context/TextSizeContext";
import { useScreenReader } from "../context/ScreenReaderContext";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { mode, toggleMode, color, changeColor } = useTheme();
  const { increase, decrease } = useTextSize();
  const { enabled, setEnabled, speak } = useScreenReader();
  const { language, setLanguage, t } = useLanguage();

  const colors = [
    { label: "Purple (Default)", value: "theme-purple" },
    { label: "Red", value: "theme-red" },
    { label: "Blue", value: "theme-blue" },
    { label: "Green", value: "theme-green" },
    { label: "Gray", value: "theme-gray" }
  ];

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-[var(--card)] border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMode}
          className="px-3 py-1 rounded border"
          aria-pressed={mode === "dark"}
        >
          {mode === "dark" ? "Light" : "Dark"}
        </button>

        <button onClick={decrease} className="px-3 py-1 rounded border">A-</button>
        <button onClick={increase} className="px-3 py-1 rounded border">A+</button>

            {/* Language Dropdown */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="p-2 border rounded dark:bg-gray-800"
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="pa">Punjabi</option>
        </select>
      


        <select
          value={color}
          onChange={(e) => changeColor(e.target.value)}
          className="px-2 py-1 rounded border"
        >
          {colors.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => { setEnabled((v) => !v); speak("Screen reader toggled"); }}
          className={`px-3 py-1 rounded ${enabled ? "bg-[var(--accent)] text-white" : "border"}`}
        >
          {enabled ? "Reader On" : "Reader Off"}
        </button>
        
        <div className="text-sm text-[var(--muted)]">Theme: <span className="font-semibold">{color.replace("theme-","")}</span></div>
      </div>
    
    </header>
  );
}
