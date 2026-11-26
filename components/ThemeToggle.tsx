"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !(isDark ?? false);
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("velvex-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={Boolean(isDark)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex items-center gap-2 font-mono text-caption uppercase tracking-[0.14em] text-ink-muted transition-colors duration-200 hover:text-walnut active:scale-[0.97]"
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full border border-walnut transition-colors ${
          isDark ? "bg-walnut" : "bg-transparent"
        }`}
      />
      <span>{isDark === null ? "Theme" : isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
