import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && theme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-toggle" aria-label="Dark mode" title={label}
      aria-pressed={dark} onClick={() => setTheme(dark ? "light" : "dark")}>
      <span className="theme-symbol" aria-hidden="true">{dark ? "☀" : "☾"}</span>
    </button>
  );
}
