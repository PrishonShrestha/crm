"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    console.log("Mounted");
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const current = theme === "system" ? systemTheme : theme;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setTheme("light")}
        className={`px-3 py-1 rounded border
          ${current === "light" ? "bg-gray-200 dark:bg-gray-700" : ""}`}
      >
        Light
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={`px-3 py-1 rounded border
          ${current === "dark" ? "bg-gray-200 dark:bg-gray-700" : ""}`}
      >
        Dark
      </button>

      <button
        onClick={() => setTheme("system")}
        className="px-3 py-1 rounded border"
      >
        System
      </button>
    </div>
  );
}
