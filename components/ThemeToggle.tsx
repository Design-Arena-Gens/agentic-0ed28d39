"use client";
import { useTheme } from "next-themes";
import React from "react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isDark = (theme ?? resolvedTheme) === "dark";
  return (
    <button
      className="btn btn-ghost border border-slate-200/60 dark:border-slate-800/60"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="????? ?????"
      title="????? ?????"
    >
      <span className="text-xl">{isDark ? "??" : "??"}</span>
      <span className="hidden sm:inline">{isDark ? "????" : "?????"}</span>
    </button>
  );
}

