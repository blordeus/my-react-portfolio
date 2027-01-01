import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import StudioIcon from "./StudioIcon";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && theme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-toggle" aria-label="Dark mode" title={label}
      aria-pressed={dark} onClick={() => setTheme(dark ? "light" : "dark")}>
      <StudioIcon name={dark ? "sun" : "moon"} className="theme-symbol" />
    </button>
  );
}
