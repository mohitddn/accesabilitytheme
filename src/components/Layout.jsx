import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useTextSize } from "../context/TextSizeContext";

export default function Layout({ children }) {
  const { size } = useTextSize();

  return (
    <div className={`${size} flex bg-[var(--bg)] text-[var(--text)] min-h-screen`}>
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
